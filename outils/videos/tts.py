# Lit textes.json {slug: [phrases]} (dossier courant) et écrit cache/<hash>.wav + durees.json (avec cache)
# Voix : Piper fr_FR-siwis-medium via sherpa-onnx (téléchargée par generer.sh dans voix/)
import os, json, hashlib, soundfile as sf, sherpa_onnx
D = "voix/vits-piper-fr_FR-siwis-medium"
textes = json.load(open("textes.json"))
durees = json.load(open("durees.json")) if os.path.exists("durees.json") else {}
os.makedirs("cache", exist_ok=True)
tts = None
for slug, liste in textes.items():
    for t in liste:
        f = "cache/" + hashlib.sha1(t.encode()).hexdigest()[:16] + ".wav"
        if not os.path.exists(f):
            if tts is None:
                onnx = [x for x in os.listdir(D) if x.endswith(".onnx")][0]
                tts = sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
                    vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=f"{D}/{onnx}", tokens=f"{D}/tokens.txt", data_dir=os.path.abspath(f"{D}/espeak-ng-data")),
                    num_threads=4)))
            a = tts.generate(t, sid=0, speed=1.05)
            sf.write(f, a.samples, a.sample_rate)
        durees[t] = {"f": f, "d": round(sf.info(f).duration, 3)}
json.dump(durees, open("durees.json", "w"), ensure_ascii=False, indent=0)
print(len(durees), "phrases")
