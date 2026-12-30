#!/usr/bin/env bash
# Construit les deux versions 1080x1920 60 i/s : avec musique / sans musique (pour ajouter un son tendance)
set -e; cd "$(dirname "$0")"; mkdir -p out/tmp; n=$(nproc); pids=()
for i in $(seq 0 $((n-1))); do node src/render.mjs seg $i $n out/tmp/s$i.mp4 & pids+=($!); done
python3 src/audio.py out/tmp & pids+=($!); for p in "${pids[@]}"; do wait $p; done
for i in $(seq 0 $((n-1))); do echo "file s$i.mp4"; done > out/tmp/l.txt
for v in complet sans_musique; do ffmpeg -v error -y -f concat -i out/tmp/l.txt -i out/tmp/son_$v.wav -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -ar 44100 -c:a aac -b:a 192k -movflags +faststart -shortest out/ep01_$v.mp4; done; ls -la out/*.mp4
