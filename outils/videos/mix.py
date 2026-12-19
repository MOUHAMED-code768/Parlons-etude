# Bande-son : voix + nappe musicale douce (baissée sous la voix) + petits « pops » — libre de droits
import sys, json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
SR = 44100
slug = sys.argv[1]; j = json.load(open(slug + ".json"))
N = int(j["duree"] * SR); t_ = lambda d: np.arange(int(d * SR)) / SR
def place(p, s, t, g=1.0):
    i = int(t * SR); n = min(len(s), len(p) - i)
    if n > 0: p[i:i + n] += s[:n] * g
# Voix
voix = np.zeros(N)
for v in j["voix"]:
    s, sr = sf.read(v["f"]); s = resample_poly(s, SR, sr) if sr != SR else s
    place(voix, s / (np.max(np.abs(s)) + 1e-9) * 0.9, v["t"])
if j.get("ambiance") == "sombre":
    # Ambiance « histoire » : accords mineurs lents (la m – fa – do – sol), nappe sourde + notes isolées
    acc = [[220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [130.81, 164.81, 196.0], [196.0, 246.94, 293.66]]
    mus = np.zeros(N); mesure = 60 / 66 * 4
    for k in range(int(j["duree"] / mesure) + 1):
        t0 = k * mesure; ch = acc[k % 4]; tt = t_(mesure + 1.2)
        env = np.minimum(1, tt / 1.2) * np.exp(-tt * 0.25)
        place(mus, sum(np.sin(2 * np.pi * f * tt) + 0.2 * np.sin(4 * np.pi * f * tt) for f in ch) * env * 0.09, t0)
        place(mus, np.sin(2 * np.pi * ch[0] / 4 * tt) * env * 0.22, t0)
        for b in (0, 3, 5):
            f = ch[b % 3] * 2; d = t_(1.2)
            place(mus, np.sin(2 * np.pi * f * d) * np.exp(-d * 4) * 0.05, t0 + b * mesure / 8)
else:
    # Musique : accords I–V–vi–IV en do, 84 BPM, nappe + arpège doux
    acc = [[261.63, 329.63, 392.0], [196.0, 246.94, 293.66], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63]]
    mus = np.zeros(N); mesure = 60 / 84 * 4
    for k in range(int(j["duree"] / mesure) + 1):
        t0 = k * mesure; ch = acc[k % 4]; tt = t_(mesure + 0.6)
        env = np.minimum(1, tt / 0.6) * np.exp(-tt * 0.35)
        place(mus, sum(np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(4 * np.pi * f * tt) for f in ch) * env * 0.12, t0)
        place(mus, np.sin(2 * np.pi * ch[0] / 2 * tt) * env * 0.18, t0)
        for b in range(8):
            f = ch[[0, 1, 2, 1][b % 4]] * 2; d = t_(0.5)
            place(mus, np.sin(2 * np.pi * f * d) * np.exp(-d * 9) * 0.07, t0 + b * mesure / 8)
mus = sosfilt(butter(2, 3500, "lowpass", fs=SR, output="sos"), mus)
# Ducking sous la voix
envv = np.convolve(np.abs(voix), np.ones(2205) / 2205, "same")
gain = 1 - 0.65 * np.clip(envv / 0.05, 0, 1)
gain = np.convolve(gain, np.ones(8820) / 8820, "same")
fond = mus * gain * 0.55
fond *= np.clip(np.minimum(np.arange(N) / SR / 1.0, (N - np.arange(N)) / SR / 1.5), 0, 1)
# Pops
pops = np.zeros(N); d = t_(0.09)
pop = np.sin(2 * np.pi * (900 + 600 * np.exp(-d * 60)) * d) * np.exp(-d * 45)
for t in j["pops"]: place(pops, pop, t, 0.07 if j.get("ambiance") == "sombre" else 0.12)
mix = voix + fond + pops
mix = mix / np.max(np.abs(mix)) * 0.89
sf.write(slug + ".wav", np.stack([mix, mix], 1).astype(np.float32), SR)
print(slug, "son ok")
