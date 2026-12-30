"""Voice-over + timeline. usage: voice.py match.json models_dir out_dir"""
import sys, json, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
m = json.load(open(sys.argv[1])); md, out = sys.argv[2:4]
k = Kokoro(f"{md}/kokoro.onnx", f"{md}/voices.bin"); SR = 24000
t, track, tl = 0.15, [], []
for s in m["scenes"]:
    a, _ = k.create(s["say"], voice=m["voice"], speed=m["speed"], lang=m["lang"])
    nz = np.where(np.abs(a) > .01)[0]; a = a[max(0, nz[0]-600):nz[-1]+1800]
    d = len(a)/SR; tl.append(dict(id=s["id"], start=t-.15 if not tl else tl[-1]["end"], vs=t, ve=t+d, end=t+d+.18, cap=s["cap"], s={k: v for k, v in s.items() if k not in ("say", "cap")}))
    track.append((t, a)); t += d + .30
tl[-1]["end"] = t + 1.3; dur = tl[-1]["end"]
v = np.zeros(int(dur*SR)+SR, "f4")
for s, a in track: i = int(s*SR); v[i:i+len(a)] += a
sf.write(f"{out}/voice.wav", v[:int(dur*SR)], SR)
json.dump(dict(match=m, timeline=tl, duration=dur), open(f"{out}/timeline.json", "w"), ensure_ascii=False)
for x in tl: print(x["id"], round(x["start"],2), round(x["end"],2))
