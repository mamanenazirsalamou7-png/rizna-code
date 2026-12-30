# Studio : vidéos d'avant-match

Moteur qui fabrique une vidéo verticale (1080x1920) à partir d'un fichier de match : voix, sous-titres, stade 3D, statistiques, musique originale.

1. Copier un fichier de `matches/` et changer équipes, textes (`say` = dit, `cap` = affiché) et chiffres. Vérifier chaque chiffre.
2. Outils : `ffmpeg`, Node avec Playwright, `npm i three` dans le dossier de travail, `pip install kokoro-onnx soundfile scipy`, et les fichiers `kokoro.onnx` / `voices.bin` (versions `model-files-v1.0` de `thewh1teagle/kokoro-onnx`).
3. `./make.sh matches/<match>.json <travail> <modèles> <python>`

Polices : Anton et Barlow Condensed (licence SIL OFL).
