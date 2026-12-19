#!/usr/bin/env bash
# Génère les vidéos « histoire » d'un fichier : ./generer-histoires.sh histoires/AAAA-MM-JJ.cjs [slug...]
# Résultat : public/videos/<slug>.mp4 (720×1280). Mêmes dépendances que generer.sh.
set -euo pipefail
ICI="$(cd "$(dirname "$0")" && pwd)"
FICHIER="$(realpath "$1")"; shift
cd "$ICI"
[ -d node_modules/katex ] || npm install --silent --no-audit --no-fund
[ -d ../../node_modules/@fontsource-variable/inter ] || (cd ../.. && npm install --silent --no-audit --no-fund)
python3 -c "import sherpa_onnx, soundfile, scipy" 2>/dev/null || pip install -q -r requirements.txt
command -v ffmpeg >/dev/null || (apt-get install -y -qq ffmpeg >/dev/null)
mkdir -p travail/voix ../../public/videos
if [ ! -d travail/voix/vits-piper-fr_FR-siwis-medium ]; then
  curl -sSL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-fr_FR-siwis-medium.tar.bz2 | tar xj -C travail/voix
fi
SLUGS="${*:-$(node -e 'for (const v of require(process.argv[1])) console.log(v.slug)' "$FICHIER")}"
cd travail
node ../histoire.cjs textes "$FICHIER"
python3 ../tts.py
for s in $SLUGS; do
  node ../histoire.cjs "$FICHIER" "$s"
  python3 ../mix.py "$s"
  node ../rendu.cjs "$s"
done
ls -la $(for s in $SLUGS; do echo "../../../public/videos/$s.mp4"; done)
