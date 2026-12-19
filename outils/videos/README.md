# Vidéos éducatives automatiques

Chaque jour, 5 nouvelles vidéos (~1 min, format vertical 720×1280) sont générées puis publiées dans le fil
« Pour toi » depuis le compte **@Met**. Les fichiers sont servis par le site lui-même : `public/videos/<slug>.mp4`.

## Fichiers
- `sujets/AAAA-MM-JJ.cjs` : les 5 vidéos d'un jour (texte lu, formules, cartes, quiz). Un fichier par jour.
- `aides.cjs` : briques pour écrire une vidéo (`regle`, `texte`, `carte`, `tex`, `ligne`…).
- `catalogue.cjs` : liste des vidéos déjà faites (`node catalogue.cjs`).
- `generer.sh` : installe ce qu'il faut puis fabrique les vidéos d'un fichier (`./generer.sh sujets/AAAA-MM-JJ.cjs`).
- `apercu.sh` : planche d'images pour vérifier une vidéo (`./apercu.sh <slug>`).
- `publier.cjs` : SQL qui ajoute les publications dans la base (`node publier.cjs sujets/AAAA-MM-JJ.cjs`).
- Chaîne : `construire.cjs` (page animée + minutage) → `tts.py` (voix Piper fr_FR-siwis via sherpa-onnx)
  → `mix.py` (voix + musique douce générée + petits sons) → `rendu.cjs` (images Playwright → ffmpeg).

## Procédure du jour
1. `git checkout main && git pull`, puis `node outils/videos/catalogue.cjs` : ne jamais refaire un sujet déjà traité.
2. Choisir 5 sujets du programme des lycées du Sénégal (Seconde, Première, Terminale ; séries S et L),
   5 matières différentes, en variant les niveaux : Maths, Physique-Chimie, SVT, Français, Philo, Histoire-Géo, Anglais.
3. Écrire `sujets/AAAA-MM-JJ.cjs` (date du jour, UTC) en s'inspirant de `sujets/2026-12-18.cjs` et en important
   `require("../aides.cjs")`. Règles :
   - contenu **exact** (relire chaque formule, date, définition) — ce sont des élèves qui révisent ;
   - 3 scènes courtes + un quiz « À toi de jouer ! » avec `{ compte: 3 }` puis la réponse ;
   - phrases `dit` écrites comme elles se prononcent (« x au carré », « dix puissance moins cinq ») ;
   - durée visée 55–70 s ; slug unique en minuscules avec tirets (`matiere-sujet`) ;
   - `post: { title, body, matiere }` : titre accrocheur (3–120 caractères), 1–2 phrases, matière de la liste ci-dessus.
4. `./outils/videos/generer.sh outils/videos/sujets/AAAA-MM-JJ.cjs`, puis `./outils/videos/apercu.sh <slug>` pour
   chaque vidéo et regarder les planches (texte qui déborde, formule cassée, écran vide → corriger et regénérer).
5. Commit (`outils/videos/sujets/…` + `public/videos/…`), push sur `main`, attendre que
   `https://www.parlonsetude.com/videos/<slug>.mp4` réponde (code 200 ou 206).
6. Exécuter sur Supabase le SQL donné par `node outils/videos/publier.cjs outils/videos/sujets/AAAA-MM-JJ.cjs`.

## Vidéos « histoire » (méthode, motivation)
Autre format : une idée racontée par une voix, avec des pictogrammes lumineux sur fond nuit (élèves, bureau, projecteur),
des compteurs, des courbes qui se tracent et des sous-titres. Pas de formule : on raconte une histoire courte
(deux élèves, deux méthodes) qui mène à une leçon. Ambiance musicale grave (`ambiance: "sombre"` dans `mix.py`).
- `histoires/AAAA-MM-JJ.cjs` : les histoires (voir `histoires/2026-12-19.cjs`), `pictos.cjs` : les pictogrammes.
- `histoire.cjs` : construit la page animée et le minutage (format décrit en tête du fichier).
- Voix enregistrée ailleurs (ex. Fish Audio) : déposer l'audio dans `voix-externes/<nom>.ogg` et ajouter
  `voix: "voix-externes/<nom>.ogg"` à l'histoire ; ses phrases doivent être exactement le script lu.
  `aligner.py` (Whisper) cale alors chaque phrase sur l'enregistrement. Exemple : `histoires/2026-12-19-cheikh-anta-diop.cjs`.
- `./generer-histoires.sh outils/videos/histoires/AAAA-MM-JJ.cjs [slug…]` puis `apercu.sh` et `publier.cjs` comme pour les fiches.

## Poids
~1,5 Mo par vidéo, soit ~7,5 Mo par jour (~225 Mo par mois) dans le dépôt. Au-delà de quelques mois, il faudra
déplacer les vidéos vers un stockage dédié (Supabase Storage ou autre).
