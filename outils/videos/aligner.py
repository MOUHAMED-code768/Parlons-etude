# Cale les phrases d'un script sur une voix enregistrée (voix externe, ex. Fish Audio).
#   python3 aligner.py <voix.(wav|ogg)> <phrases.json> <sortie.json>
# phrases.json : ["phrase 1", "phrase 2", ...] (texte exact du script)
# sortie.json  : [{"i": début, "o": fin}, ...] en secondes, une entrée par phrase.
# sortie.mots.json : pour chaque phrase, [{"m": mot tel qu'écrit, "i": début}] (sous-titres mot à mot).
# Whisper (modèle small) donne l'heure de chaque mot ; on aligne ses mots sur ceux du script (difflib),
# donc les noms propres mal transcrits ne gênent pas.
import sys, json, re, unicodedata, difflib, whisper

def norm(m):
    m = unicodedata.normalize("NFD", m.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in m if unicodedata.category(c) != "Mn"))

audio, fphrases, fsortie = sys.argv[1:4]
phrases = json.load(open(fphrases))
r = whisper.load_model("small").transcribe(audio, language="fr", word_timestamps=True, fp16=False)
mots_w = [(norm(w["word"]), w["start"], w["end"]) for s in r["segments"] for w in s["words"]]
mots_w = [m for m in mots_w if m[0]]
mots_s = []  # (mot normalisé, n° de phrase)
for k, p in enumerate(phrases):
    for m in re.findall(r"[\w']+", p):
        for x in m.split("'"):
            if norm(x): mots_s.append((norm(x), k))
mw = mots_w  # Whisper écrit les nombres en chiffres, comme le script
sm = difflib.SequenceMatcher(None, [m for m, _ in mots_s], [m for m, _, _ in mw], autojunk=False)
heure = [None] * len(mots_s)
for bloc in sm.get_matching_blocks():
    for j in range(bloc.size): heure[bloc.a + j] = mw[bloc.b + j][1:]
sortie = []
for k in range(len(phrases)):
    h = [heure[i] for i, (_, kk) in enumerate(mots_s) if kk == k and heure[i]]
    if not h:  # phrase non reconnue : placée entre ses voisines
        print(f"phrase {k} non reconnue, interpolée : {phrases[k]}"); sortie.append(None); continue
    idx = [i for i, (_, kk) in enumerate(mots_s) if kk == k]
    avant = next(n for n, i in enumerate(idx) if heure[i])  # mots du début non reconnus (noms propres…)
    sortie.append({"i": round(max(h[0][0] - 0.35 * avant, 0), 2), "o": round(h[-1][1], 2)})
for k, x in enumerate(sortie):
    if x is None:
        av = sortie[k - 1]["o"] if k else 0
        ap = next((y["i"] for y in sortie[k + 1:] if y), av + 3)
        sortie[k] = {"i": round(av + 0.1, 2), "o": round(max(ap - 0.1, av + 0.5), 2)}
for k in range(1, len(sortie)):  # jamais de chevauchement
    sortie[k]["i"] = max(sortie[k]["i"], sortie[k - 1]["o"])
json.dump(sortie, open(fsortie, "w"))
# Heure de chaque mot affiché (mot = morceau entre espaces, ponctuation comprise) ; mots non reconnus : interpolés
pos = 0; mots = []
for k, p in enumerate(phrases):
    liste = []
    for tok in p.split():
        n = [norm(x) for m in re.findall(r"[\w']+", tok) for x in m.split("'") if norm(x)]
        h = next((heure[pos + j] for j in range(len(n)) if heure[pos + j]), None)
        liste.append({"m": tok, "i": round(h[0], 2) if h else None}); pos += len(n)
    a, b = sortie[k]["i"], sortie[k]["o"]
    for j, x in enumerate(liste):  # interpolation linéaire pour les trous
        if x["i"] is None:
            av = next((liste[q]["i"] for q in range(j - 1, -1, -1) if liste[q]["i"] is not None), a)
            ap = next((liste[q]["i"] for q in range(j + 1, len(liste)) if liste[q]["i"] is not None), b)
            x["i"] = round(av + (ap - av) * 0.5, 2)
    liste[0]["i"] = min(liste[0]["i"], a); mots.append(liste)
json.dump(mots, open(fsortie.replace(".json", ".mots.json"), "w"), ensure_ascii=False)
couverts = sum(1 for h in heure if h); print(f"{couverts}/{len(heure)} mots calés, {len(phrases)} phrases")
