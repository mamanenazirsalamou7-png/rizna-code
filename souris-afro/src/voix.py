# Voix provisoires (synthèse Piper "upmc" : Pierre et Jessica). Usage : python voix.py <dossier du modèle> voix/
# Pour mettre une vraie voix : remplacer voix/NN-qui.wav par l'enregistrement du même nom.
import sys, subprocess, os, glob, tempfile, wave
from piper_tts import PiperVoice, SynthesisConfig
M, OUT = sys.argv[1], sys.argv[2]
voix = PiperVoice.load(glob.glob(M + '/*.onnx')[0])
# qui : (voix, hauteur, réglage) ; les souris sont dites lentement puis accélérées, comme une bande
QUI = {'homme': (1, .97, 'bass=g=4:f=140'), 'souris': (0, 1.24, 'highpass=f=180'), 'complice': (1, 1.26, 'highpass=f=160')}
LIGNES = [('homme', "Ouvrez ! C'est le propriétaire !", .8), ('souris', "Il n'y a personne !", .78), ('homme', "Mais ! Qui parle, alors ?", .75),
 ('souris', "C'est le répondeur ! Laissez un message, après le bip.", .85), ('homme', "Quatre mois de loyer ! Et où est ma viande ?", .8),
 ('complice', "Ah ! La viande aussi, c'était à lui ?", .8), ('homme', "Est-ce qu'il y a quelqu'un ?", .78), ('souris', "Non !", .7), ('homme', "Trouvé ! Sortez de là !", .8),
 ('souris', "Non ! On ne sort pas !", .78), ('homme', "Et pourquoi ?", .7), ('souris', "Parce que tu vas nous tuer !", .78), ('homme', "Moi ? Mais non ! Je suis gentil !", .78),
 ('complice', "Et la sandale, c'est pour quoi faire ?", .8), ('souris', "Patron ! Tu veux un morceau ?", .78), ('homme', "C'est ma viande !", .72)]
os.makedirs(OUT, exist_ok=True)
for n, (q, texte, vit) in enumerate(LIGNES, 1):
    sid, h, eq = QUI[q]; t = tempfile.mktemp('.wav')
    with wave.open(t, 'wb') as w: voix.synthesize_wav(texte, w, syn_config=SynthesisConfig(speaker_id=sid, length_scale=(h if h > 1 else 1) / vit, noise_scale=.667, noise_w_scale=.8))
    coupe = 'silenceremove=start_periods=1:start_threshold=-42dB,areverse,silenceremove=start_periods=1:start_threshold=-42dB,areverse'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t, '-af', f'{coupe},' + (f'asetrate={int(22050 * h)},aresample=44100' if h > 1 else f'rubberband=pitch={h}:formant=preserved') + f',{eq},acompressor=threshold=-20dB:ratio=5:attack=4:release=80:makeup=3,loudnorm=I=-15:TP=-1.5,aresample=44100', '-ac', '1', f'{OUT}/{n:02d}-{q}.wav'], check=True)
    os.remove(t)
