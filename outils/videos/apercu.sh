#!/usr/bin/env bash
# Planche de contrôle d'une vidéo (1 image toutes les 6 s) : ./apercu.sh <slug>  →  travail/apercu-<slug>.png
set -euo pipefail
ICI="$(cd "$(dirname "$0")" && pwd)"; mkdir -p "$ICI/travail"
ffmpeg -loglevel error -y -i "$ICI/../../public/videos/$1.mp4" -vf "fps=1/6,scale=240:-1,tile=6x2" -frames:v 1 "$ICI/travail/apercu-$1.png"
echo "$ICI/travail/apercu-$1.png"
