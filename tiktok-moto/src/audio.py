"""Bande-son 100 % originale : moteurs et musique synthétisés, quelques bruitages CC0 (dossier sfx)."""
import numpy as np, sys, os
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
SR = 44100; SPEED = 1.3; END = 38.2; N = int(SR * END / SPEED); T = np.arange(N) / SR  # les temps ci-dessous sont en temps d'action, divisés par SPEED
at = lambda t: int(t / SPEED * SR)
R = np.random.default_rng(7)
HERE = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[1]
def flt(x, f, kind='low', o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x)
def curve(k): return np.interp(T * SPEED, k[::2], k[1::2])
def smoothc(k, w=.06): n = int(w * SR); return np.convolve(curve(k), np.ones(n) / n, 'same')
class Bus:
    def __init__(s): s.b = np.zeros((N, 2))
    def add(s, x, t, g=1, pan=0):
        i = at(t); x = x[:max(0, N - i)] * g; a = (pan + 1) * np.pi / 4; s.b[i:i + len(x), 0] += x * np.cos(a) * 1.41; s.b[i:i + len(x), 1] += x * np.sin(a) * 1.41
eng, sfx, mus = Bus(), Bus(), Bus()
# ---------- moteurs ----------
def engine(rpm, vol, cyl, seed, res=(180, 520, 1400), rough=.35, dirt=2.2, pan=None):
    r = np.random.default_rng(seed); jit = np.convolve(r.standard_normal(N), np.ones(900) / 900, 'same') * 3
    f = rpm / 60 * cyl / 2 * (1 + .01 * jit); ph = 2 * np.pi * np.cumsum(f) / SR; x = np.zeros(N)
    for k in range(1, 26): x += np.sin(k * ph + r.uniform(0, 6)) * k ** -.62 * (f * k < 9000)
    for k in (.25, .5, .75, 1.5, 2.5): x += rough * np.sin(k * ph + r.uniform(0, 6))
    pulse = np.maximum(0, np.sin(ph)) ** 5; n = r.standard_normal(N); x = x * .5 + n * pulse * 1.5
    y = .5 * flt(x, 220); 
    for q, c in enumerate(res): y += flt(x, (c * .72, c * 1.35), 'band') * (1.0, .9, .55)[q]
    y = np.tanh(y * dirt) * smoothc(vol, .05) if not isinstance(vol, np.ndarray) else np.tanh(y * dirt) * vol
    p = np.zeros(N) if pan is None else smoothc(pan, .1); a = (p + 1) * np.pi / 4; eng.b[:, 0] += y * np.cos(a) * 1.41; eng.b[:, 1] += y * np.sin(a) * 1.41
def rev(k): return smoothc(k, .08)
def shifts(t0, t1, lo, hi, n):  # montée de rapports
    k = []; d = (t1 - t0) / n
    for i in range(n): k += [t0 + i * d, lo + (hi - lo) * i * .12, t0 + (i + .93) * d, hi]
    return k
# 1 quatre-cylindres hurlant
engine(rev([0, 6500, .5, 9500, 2, 8600, 4.3, 9400, 4.5, 11000, 6.2, 11200, 6.7, 6000, 7.05, 5200] + shifts(7.1, 9.2, 8200, 13200, 3)), [0, .5, 2.6, .34, 6.8, .3, 7.1, .55, 8.3, .4, 9.4, 0], 4, 1, (240, 760, 2100), .25, pan=[0, -.3, 7, -.1, 8.3, .8, 9.3, 1])
# 2 bicylindre rauque
engine(rev([8.2, 3500, 9.6, 6200, 10.4, 8400, 13.4, 7600, 13.5, 9800, 13.9, 7000, 16.6, 8600] + shifts(16.7, 18.6, 6500, 10200, 3)), [7.5, 0, 8.6, .38, 16.6, .32, 16.8, .55, 17.8, .4, 18.7, 0], 2, 2, (150, 480, 1300), .5, pan=[8.2, -1, 9.6, -.3, 16.6, 0, 18, .9])
# 3 monocylindre cross
engine(rev([17.3, 4500, 18.6, 7800, 21.4, 8400, 21.55, 4200, 24.4, 4400, 24.7, 8200, 26, 7600] + shifts(26.1, 27.6, 6500, 9800, 2)), [16.8, 0, 17.8, .42, 21.4, .36, 21.6, .22, 24.4, .22, 24.6, .45, 26.8, .45, 27.7, .0], 1, 3, (130, 420, 1700), .6, 2.8, pan=[17.3, -1, 18.6, -.2, 26, 0, 27.4, .9])
# trio
engine(rev([26.6, 6000, 27.8, 8600, 28.6, 8000, 28.8, 3800, 30.4, 3000, 33.5, 2500]), [25.9, 0, 27.0, .3, 28.6, .28, 28.85, .1, 30.4, .09, 32, .05, 33.4, 0], 3, 4, (200, 600, 1700), .4)
# mobylette : teuf-teuf... puis fusée
engine(rev([28.6, 1250, 30.1, 1300, 30.38, 900, 30.5, 5000, 31.0, 12500, 31.6, 11800, 32.4, 14200, 34, 13400, 36.4, 13800, 37, 14600]), [28.6, 0, 29, .5, 30.15, .5, 30.4, .1, 30.5, .7, 31.6, .5, 33, .34, 36.6, .34, 37, .3], 1.2, 5, (340, 1100, 2900), .4, 2.6, pan=[28.6, -.9, 30.4, -.4, 31.6, .2, 33, -.1])
# véhicules (graves diesel qui passent)
for a, b, c, d, s_, rp in [(1.9, 3.8, 7, 9.2, 11, 2600), (9.8, 12, 16, 17.7, 12, 2300), (18.4, 21, 24.8, 26, 13, 1700)]:
    engine(rev([0, rp, 37, rp * 1.05]), [a, 0, b, .15, c, .15, d, 0], 4, s_, (90, 260, 700), .7, 1.6, pan=[a, -1, b, .3, c, .3, d, -1])
wind = flt(R.standard_normal(N), (300, 1800), 'band') * .05 * (1 + .5 * np.sin(T * 2.1)); eng.b += wind[:, None]
# ---------- bruitages ----------
t_ = lambda d: np.arange(int(d * SR)) / SR
def load(n):
    r, x = wavfile.read(f'{HERE}/../sfx/{n}.wav'); x = x.astype(float); return x / (abs(x).max() + 1e-9)
def pitch(x, k): return np.interp(np.arange(0, len(x) - 1, k), np.arange(len(x)), x)
def bang(d=.18): t = t_(d); return np.tanh(flt(R.standard_normal(len(t)), 2600) * np.exp(-t * 32) * 4 + np.sin(2 * np.pi * 90 * t * np.exp(-t * 3)) * np.exp(-t * 18))
for t in (0.02, 1.12, 1.2, 6.75, 6.86, 7.12, 16.55, 16.66, 26.0, 26.1, 30.42, 30.5, 30.58, 33.0): sfx.add(bang(), t, .5, -.2)
def click(): t = t_(.05); return R.standard_normal(len(t)) * np.exp(-t * 160)
sfx.add(load('camera-1'), 4.68, .8, .4)
def boing(): t = t_(.8); f = 150 + 130 * t + 55 * np.sin(2 * np.pi * (9 + 9 * t) * t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4.2) + .4 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6)
sfx.add(boing(), 13.42, .75); sfx.add(bang(.3), 13.6, .45, .2); sfx.add(bang(.2), 15.08, .3, .3)
def slide(f0, f1, d): t = t_(d); f = f0 * (f1 / f0) ** (t / d); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** .5
sfx.add(slide(500, 1500, .6), 13.72, .16, .3); sfx.add(slide(1500, 420, .65), 14.35, .16, .3)
def horn(d):
    t = t_(d); x = sum(np.tanh(3 * np.sin(2 * np.pi * f * t + .6 * np.sin(2 * np.pi * 2 * f * t))) for f in (233, 294, 349)); e = np.minimum(1, t * 40) * np.minimum(1, (d - t) * 18); return flt(x, 3200) * e / 3
sfx.add(horn(.28), 21.3, .62, .3); sfx.add(horn(.6), 21.72, .62, .3)
sfx.add(slide(1300, 260, .42), 21.5, .2); 
for i in range(23): t = t_(.05); sfx.add(np.sin(2 * np.pi * (170 + 60 * (i % 2)) * t) * np.exp(-t * 60) + click() * .35, 22.0 + i * .098, .5, -.2 + .15 * (i % 2))
sfx.add(slide(300, 1100, .25), 24.2, .2); sfx.add(bang(.15), 24.55, .3)
sheep = load('sheep-1'); goat = pitch(sheep, 1.22)
sfx.add(pitch(sheep, 1.15), 11.3, .35, .3); sfx.add(goat, 13.95, .85, .3); sfx.add(goat, 30.95, .6, -.3); sfx.add(pitch(sheep, 1.3), 33.0, .5, -.3)
crowd = load('crowd-1'); 
for t, g in ((4.7, .22), (12.0, .2), (25.0, .26), (31.0, .45), (33.3, .25)): c = crowd[:int(2.6 * SR)].copy(); c *= np.minimum(1, np.linspace(0, 8, len(c))) * np.linspace(1, 0, len(c)); sfx.add(c, t, g)
wh = load('whoosh-3')[:int(1.2 * SR)]; wh = wh * np.linspace(1, 0, len(wh))
for t, p in ((2.0, -.5), (2.8, 0), (7.2, .5), (8.4, 0), (16.8, .6), (17.6, 0), (26.3, .6), (30.85, 0), (33.2, 0)): sfx.add(wh, t, .4, p)
for i in range(4): t = t_(.14); sfx.add(np.sin(2 * np.pi * 440 * 2 ** ([0, 3, 7, 12][i] / 12) * 2 * t) * np.exp(-t * 26), 33.55 + i * .16, .35, -.4 + i * .27)
# étincelles
for a, b in ((4.4, 6.3), (32.8, 38.2)): i, j = at(a), min(N, at(b)); n = flt(R.standard_normal(j - i), 5200, 'high') * (.05 + .09 * (np.convolve(R.random(j - i) > .9995, np.exp(-np.arange(2000) / 500), 'same'))); sfx.b[i:j] += n[:, None] * .5
# disque rayé + klaxon mobylette
t = t_(.5); f = 900 * np.abs(np.sin(2 * np.pi * 3.2 * t)) + 80; sfx.add((np.sin(2 * np.pi * np.cumsum(f) / SR) * .5 + flt(R.standard_normal(len(t)), (700, 4000), 'band') * np.abs(np.sin(2 * np.pi * 3.2 * t))) * np.exp(-t * 4), 28.62, .6)
sfx.add(load('bicycle_horn-1')[:int(.9 * SR)], 29.45, .55, -.3); lau = load('laugh-1'); sfx.add(lau[:int(2.4 * SR)], 22.6, .32, .4); sfx.add(lau[:int(2.4 * SR)], 34.6, .28, .2)
t = t_(.42); sfx.add(flt(R.standard_normal(len(t)), (900, 6000), 'band') * (t / .42) ** 3, 30.08, .7)
# ---------- musique : afro-funk 140 BPM, la mineur pentatonique ----------
B = 60 / 140 * SPEED; note = lambda n: 440 * 2 ** ((n - 69) / 12)
def kick(): t = t_(.3); return np.tanh(1.8 * np.sin(2 * np.pi * (48 * t + 9 * (1 - np.exp(-t * 32)))) * np.exp(-t * 10))
def clap(): t = t_(.2); n = flt(R.standard_normal(len(t)), (900, 4500), 'band'); return n * (np.exp(-t * 26) + (t < .012) * 1.2 + ((t > .018) & (t < .03)) * 1.0)
def shk(g): t = t_(.06); return flt(R.standard_normal(len(t)), 6500, 'high') * np.exp(-t * 60) * g
def bala(n, d=.4): t = t_(d); f = note(n); return (np.sin(2 * np.pi * f * t) + .45 * np.sin(2 * np.pi * f * 3.93 * t) * np.exp(-t * 22) + .2 * np.sin(2 * np.pi * f * 9.2 * t) * np.exp(-t * 60)) * np.exp(-t * 9) * np.minimum(1, t * 900)
def log(n, d=.42): t = t_(d); f = note(n) * (1 + .5 * np.exp(-t * 38)); return np.tanh(2.6 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.5)) * np.minimum(1, (d - t) * 60)
def cow(n, d=.3): t = t_(d); f = note(n); s = np.sign(np.sin(2 * np.pi * f * t)) + np.sign(np.sin(2 * np.pi * f * 1.483 * t)); return flt(s, (500, 5200), 'band') * np.exp(-t * 11) * .5
RIFF = [[69, 0, 72, 69, 0, 76, 0, 74, 72, 0, 74, 72, 69, 0, 67, 0], [69, 0, 72, 69, 0, 76, 0, 79, 76, 0, 74, 72, 74, 0, 72, 67]]
BASS = [[33, 0, 0, 33, 0, 0, 36, 0, 0, 38, 0, 36, 0, 33, 31, 0], [29, 0, 0, 29, 0, 0, 36, 0, 31, 0, 0, 31, 0, 35, 31, 0]]
CK, CC, CS, CR, CW, CL = kick(), clap(), shk(1), shk(.5), None, None
duck = np.ones(N)
def play(t0, t1, lev):
    i = 0
    while t0 + i * B / 4 < t1 - .02:
        s = i % 16; b = i // 16; t = t0 + i * B / 4 + (B / 4 * .1 if i % 2 else 0); L = lev(t)
        if s % 4 == 0:
            mus.add(CK, t, .85); k = at(t); e = 1 - .55 * np.exp(-np.arange(int(.25 * SR)) / SR * 14); m = min(len(e), N - k); duck[k:k + m] = np.minimum(duck[k:k + m], e[:m])
        if s in (4, 12): mus.add(CC, t, .55)
        if s in (3, 6, 10, 14) and L > 1: mus.add(CR, t, .5, .5)
        mus.add(CS if s % 4 == 2 else CR, t, .32, .25)
        n = RIFF[b % 2][s]
        if n: mus.add(bala(n), t, .34, -.25); mus.add(bala(n + 12, .25), t + B * .75, .07, .5)
        n = BASS[b % 2][s]
        if n and L > 0: mus.add(log(n + 12), t, .5)
        if L > 2 and RIFF[(b + 1) % 2][s]: mus.add(cow(RIFF[(b + 1) % 2][s] + 0), t, .3, .15)
        i += 1
play(0, 28.62, lambda t: 1 if t < 8.4 else 2); play(30.5, 38.2, lambda t: 3)
i, j = at(28.4), at(28.62); mus.b[i:j] *= np.linspace(1, .2, j - i)[:, None]; mus.b[j:at(30.5)] = 0
cr = load('crickets-1')[:int(1.3 * SR)]; sfx.add(cr * np.minimum(1, np.linspace(0, 6, len(cr))) * np.minimum(1, np.linspace(6, 0, len(cr))), 28.75, .3, .4)
# ---------- mix ----------
ir = R.standard_normal(int(.5 * SR)) * np.exp(-np.arange(int(.5 * SR)) / SR * 11)
def rev_(b, g): return b + g * np.stack([fftconvolve(flt(b[:, c], 300, 'high'), ir)[:N] / 14 for c in (0, 1)], 1)
def master(x, name):
    x = x.copy(); x = np.stack([flt(x[:, c], 32, 'high') for c in (0, 1)], 1); x = x / np.sqrt(np.mean(x ** 2)) * .2; x = np.tanh(x * 1.05) * .93
    f = int(.012 * SR); x[:f] *= np.linspace(0, 1, f)[:, None]; x[-f:] *= np.linspace(1, 0, f)[:, None]; wavfile.write(name, SR, (np.clip(x, -1, 1) * 32767).astype(np.int16)); print(name, 'peak %.2f rms %.3f' % (abs(x).max(), np.sqrt(np.mean(x ** 2))))
print('rms', *('%s %.3f' % (n, np.sqrt(np.mean(b ** 2))) for n, b in (('eng', eng.b), ('sfx', sfx.b), ('mus', mus.b))))
E_ = eng.b / np.sqrt(np.mean(eng.b ** 2)); M_ = mus.b * np.maximum(duck, .4)[:, None] ** .4; M_ = M_ / np.sqrt(np.mean(M_ ** 2)); X_ = rev_(sfx.b, .5) / .1
master(E_ * .68 + M_ * .85 + X_ * .95, f'{out}/son_complet.wav'); master(E_ * .9 + X_ * 1.0, f'{out}/son_sans_musique.wav')
