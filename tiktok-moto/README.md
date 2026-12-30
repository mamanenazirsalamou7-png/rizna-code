# Épisode 1 : « Qui est le roi de la roue arrière ? »
Animation 2D originale, 1080×1920, 60 i/s, 29 s. Tempo réglable avec `SPEED` (même valeur dans `scene.mjs` et `audio.py`). `npm i && bash build.sh` (Node, Python + numpy/scipy, ffmpeg) produit `out/ep01_complet.mp4` et `out/ep01_sans_musique.mp4`.

- `src/actors.mjs` : personnages, motos, véhicules
- `src/world.mjs` : décor, particules
- `src/scene.mjs` : mise en scène (toute la chronologie)
- `src/audio.py` : musique et moteurs synthétisés

Crédits : polices Luckiest Guy (Apache 2.0) et Lilita One (OFL) ; bruitages CC0 issus du paquet npm `game-sound-effects`.
