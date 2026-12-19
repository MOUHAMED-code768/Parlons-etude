#!/usr/bin/env bash
# Fabrique un portrait « récit illustré » : ./generer-illustre.sh histoires/AAAA-MM-JJ-<nom>.cjs <slug>
# Voix : le fichier indiqué par le champ voix de l'histoire (ex. enregistrement Fish Audio) ;
# s'il n'existe pas encore, il est fabriqué avec Piper (voix-piper.py).
# Résultat : public/videos/<slug>.mp4 (720×1280) + travail/apercu-<slug>.png à regarder.
set -euo pipefail
ICI="$(cd "$(dirname "$0")" && pwd)"
FICHIER="$(realpath "$1")"; SLUG="$2"
cd "$ICI"
[ -d node_modules/katex ] && [ -d node_modules/@fontsource/cinzel ] || npm install --silent --no-audit --no-fund
[ -d ../../node_modules/@fontsource-variable/inter ] || (cd ../.. && npm install --silent --no-audit --no-fund)
python3 -c "import sherpa_onnx, soundfile, scipy" 2>/dev/null || pip install -q -r requirements.txt
python3 -c "import whisper" 2>/dev/null || pip install -q openai-whisper
command -v ffmpeg >/dev/null || (apt-get install -y -qq ffmpeg >/dev/null)
mkdir -p travail/voix ../../public/videos voix-externes
if [ ! -d travail/voix/vits-piper-fr_FR-siwis-medium ]; then
  curl -sSL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-fr_FR-siwis-medium.tar.bz2 | tar xj -C travail/voix
fi
V=$(node -e 'const h=require(process.argv[1]).find(x=>x.slug===process.argv[2]);if(!h)process.exit(1);console.log(h.voix)' "$FICHIER" "$SLUG")
cd travail
node ../illustre.cjs phrases "$FICHIER" "$SLUG"
[ -f "../$V" ] || python3 ../voix-piper.py "$SLUG.phrases.json" "../$V"
python3 ../aligner.py "../$V" "$SLUG.phrases.json" "$SLUG.temps.json"
node ../illustre.cjs "$FICHIER" "$SLUG"
python3 ../mix.py "$SLUG"
node ../rendu.cjs "$SLUG"
cd .. && ./apercu.sh "$SLUG"
ls -la "../../public/videos/$SLUG.mp4"
