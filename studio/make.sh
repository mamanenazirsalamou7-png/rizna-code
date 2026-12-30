#!/bin/bash
# usage: make.sh match.json build_dir models_dir python   -> build_dir/<slug>.mp4
set -e; H=$(cd "$(dirname "$0")"; pwd); M=$1 B=$2 MD=$3 PY=${4:-python3}; mkdir -p "$B"
$PY "$H/voice.py" "$M" "$MD" "$B"
$PY "$H/music.py" "$B" & node "$H/render.js" "$B" "$B"; wait
slug=$(basename "$M" .json)
ffmpeg -y -loglevel error -f concat -i "$B/l.txt" -i "$B/mix.wav" -c:v copy -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest "$B/$slug.mp4"
