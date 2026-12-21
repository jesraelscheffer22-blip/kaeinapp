import json, wave, sys, os
import numpy as np
D = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(D, os.environ.get('TLFILE', 'timeline.json'))))
SR = 44100
SY = TL.get('sync')
A = SY['anchors'] if SY else [[0, 0], [TL['duration'], TL['duration']]]
DUR = SY['duration'] if SY else TL['duration']
def M(t):
    for (o0, n0), (o1, n1) in zip(A, A[1:]):
        if t <= o1: return n0 + (n1 - n0) * (t - o0) / (o1 - o0) if o1 > o0 else n0
    return A[-1][1]
N = int(DUR * SR)
rng = np.random.default_rng(7)
L = np.zeros(N); R = np.zeros(N)

def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = ((f >= lo) & (f <= hi)).astype(float)
    return np.fft.irfft(X * m, len(x))
def env(n, a=0.005, d=None, curve=4):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4))
    if d: e *= np.exp(-curve * t / d)
    return e
def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if i >= N: return
    s = sig[:j - i] * gain
    L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))
def tt(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))

def whoosh():
    d = .45; n = noise(d); t = tt(d)
    out = np.zeros_like(n); seg = 8
    for k in range(seg):
        a, b = k * len(n) // seg, (k + 1) * len(n) // seg
        c = 400 + 3500 * np.sin(np.pi * k / seg)
        out[a:b] = band(n, c * .6, c * 1.4)[a:b]
    return out * np.sin(np.pi * t / d) ** 2 * .9
def boom():
    t = tt(2.2); f = 55 * np.exp(-t * .6) + 25
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.8) * 1.2 + band(noise(2.2), 20, 200) * np.exp(-t * 4) * .8)
def impact():
    t = tt(1.0); f = 110 * np.exp(-t * 4) + 40
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4) + band(noise(1.0), 60, 3000) * np.exp(-t * 14) * .7
def slam():
    t = tt(.7); return band(noise(.7), 50, 1500) * np.exp(-t * 12) * 1.2 + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 7) * .8
def tick():
    t = tt(.06); return band(noise(.06), 2000, 8000) * np.exp(-t * 120) * .8
def glitch():
    d = .35; t = tt(d); out = np.zeros_like(t); k = 0
    while k < len(t):
        l = int(rng.integers(600, 3000)); f = rng.integers(80, 2000)
        seg = np.sign(np.sin(2 * np.pi * f * t[:l])) * rng.uniform(.2, .6)
        if rng.random() < .4: seg = rng.standard_normal(l) * .4
        out[k:k + l] = seg[:len(out[k:k + l])]; k += l + int(rng.integers(0, 800))
    return band(out, 100, 6000) * .7
def pop():
    t = tt(.1); f = 400 + 900 * t / .1
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 35) * .7
def ding():
    t = tt(1.2); return (np.sin(2 * np.pi * 1318 * t) + .5 * np.sin(2 * np.pi * 1976 * t) + .3 * np.sin(2 * np.pi * 2637 * t)) * np.exp(-t * 4) * .4
def buzz():
    t = tt(.5); return band(np.sign(np.sin(2 * np.pi * 98 * t)), 50, 1800) * env(len(t), .01) * (t < .45) * .45
def shimmer():
    t = tt(1.4); o = np.zeros_like(t)
    for k in range(10):
        st = k * .08; f = rng.uniform(2200, 4200)
        o += np.sin(2 * np.pi * f * t) * np.exp(-np.maximum(0, t - st) * 5) * (t > st)
    return o * .08
def drone():
    t = tt(3.0); s = sum(np.sin(2 * np.pi * f * t) for f in (55, 55.4, 82.4))
    return s * np.sin(np.pi * t / 3.0) * .25
def beep():
    t = tt(.18); return np.sin(2 * np.pi * 1046 * t) * (t < .15) * .35
def freeze():
    t = tt(.5); return band(noise(.5), 800, 6000) * np.exp(-t * 18) * .8 + np.sin(2 * np.pi * 2000 * t) * np.exp(-t * 40) * .3
def cheer():
    d = 2.2; t = tt(d); n = band(noise(d), 300, 3000) * (.6 + .4 * np.sin(2 * np.pi * 3 * t)) * np.sin(np.pi * t / d) * .35
    for k in range(40):
        st = rng.uniform(0, d - .1); i = int(st * SR); l = int(.04 * SR)
        n[i:i + l] += band(rng.standard_normal(l), 800, 5000) * np.exp(-np.arange(l) / SR * 90) * .5
    return n
def thunder():
    d = 3.0; t = tt(d); return band(noise(d), 20, 400) * (np.exp(-t * 1.2) * (1 + .5 * np.sin(2 * np.pi * 2.3 * t))) * 1.2 + band(noise(d), 1000, 6000) * np.exp(-t * 18) * .5
def heart():
    t = tt(.6)
    th = lambda st: np.sin(2 * np.pi * 52 * (t - st)) * np.exp(-np.maximum(0, t - st) * 18) * (t > st)
    return (th(0) + .7 * th(.2)) * 1.1
def riser():
    d = 1.5; t = tt(d); f = 200 + 1400 * (t / d) ** 2
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .25 + band(noise(d), 1500, 7000) * .3) * (t / d) ** 2
def alarm():
    t = tt(1.0); g = ((t % .25) < .08).astype(float); return np.sin(2 * np.pi * 2093 * t) * g * .25
SFX = dict(whoosh=whoosh, boom=boom, impact=impact, slam=slam, tick=tick, glitch=glitch, pop=pop, ding=ding, buzz=buzz,
           shimmer=shimmer, drone=drone, beep=beep, freeze=freeze, cheer=cheer, thunder=thunder, heart=heart, riser=riser, alarm=alarm)

# ---------- music ----------
t = np.arange(N) / SR
def note(m): return 440 * 2 ** ((m - 69) / 12)
chords = [[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]]  # Am F Dm E
MU = TL.get('music')
ARP = MU['arp'] if MU else [5, 44.5]
PUL = MU['pulse'] if MU else [45, 57.8]
mus = np.zeros(N)
beat = 60 / 84
for k in range(int(DUR / (beat * 4)) + 1):
    st = k * beat * 4; ch = chords[k % 4]; i0 = int(st * SR); i1 = min(N, int((st + beat * 4) * SR))
    if i0 >= N: break
    tl_ = np.arange(i1 - i0) / SR; seg = np.zeros(i1 - i0)
    for m in ch:
        for det in (-.15, .15):
            seg += np.sin(2 * np.pi * (note(m - 12) + det) * tl_)
    seg *= np.minimum(1, tl_ / .4) * np.minimum(1, (tl_[::-1]) / .4) * .05
    seg += np.sin(2 * np.pi * note(ch[0] - 24) * tl_) * .09
    mus[i0:i1] += seg
    # pluck arpeggio (lighter section)
    for s in range(8):
        ts = st + s * beat / 2
        if M(ARP[0]) < ts < M(ARP[1]):
            mm = ch[[0, 1, 2, 1, 0, 2, 1, 2][s]] + 12
            pt = np.arange(int(.5 * SR)) / SR
            p = np.sin(2 * np.pi * note(mm) * pt) * np.exp(-pt * 7) * .07
            ii = int(ts * SR); jj = min(N, ii + len(p)); mus[ii:jj] += p[:jj - ii]
# low pulse in dark section
for ts in np.arange(M(PUL[0]), M(PUL[1]), beat):
    pt = np.arange(int(.4 * SR)) / SR; p = np.sin(2 * np.pi * 45 * pt) * np.exp(-pt * 9) * .35
    ii = int(ts * SR); mus[ii:ii + len(p)] += p[:max(0, min(len(p), N - ii))]
gain = np.ones(N)
def ramp(a, b, v0, v1):
    i, j = int(M(a) * SR), int(M(b) * SR); gain[i:j] = np.linspace(v0, v1, j - i)
gain[:] = .9
if MU:
    ramp(0, MU['intro'], .5, .9)
    for a_, b_ in MU['silence']:
        ramp(a_ - .3, a_, .9, 0); gain[int(M(a_) * SR):int(M(b_) * SR)] = 0; ramp(b_, b_ + 1, 0, .6)
else:
    ramp(0, 3.6, .5, .9)
    ramp(57.6, 57.8, .9, 0); gain[int(M(57.8) * SR):int(M(58.3) * SR)] = 0; ramp(58.3, 59.5, 0, .7)
    ramp(69.6, 70.0, .7, 0); gain[int(M(70) * SR):int(M(71) * SR)] = 0; ramp(71, 72, 0, .6)
mus *= gain
L += mus; R += mus
# rain ambience
if not MU:
  ra = band(noise(M(57.8) - M(45)), 2000, 9000) * .05
  add(ra * np.minimum(1, np.arange(len(ra)) / SR / .5), M(45.0))

for name, ts in TL['sfx']:
    if name in SFX:
        g = {'whoosh': .55, 'cheer': .8, 'thunder': .9, 'boom': 1.0}.get(name, .8)
        add(SFX[name](), M(ts), g, pan=float(rng.uniform(-.2, .2)))

# narration
L *= .42; R *= .42
vp = sys.argv[1] if len(sys.argv) > 1 else None
if vp and SY:
    with wave.open(vp) as w:
        v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
    v = v / np.abs(v).max() * .95
    for s0, f0, n0 in SY['voice']:
        a0, b0 = int(max(0, s0 - .05) * SR), int((f0 + .2) * SR)
        seg = v[a0:b0].copy(); fl = int(.03 * SR); seg[:fl] *= np.linspace(0, 1, fl); seg[-fl:] *= np.linspace(1, 0, fl)
        add(seg, max(0, n0 - .05), 1.0)
L = np.tanh(L * 1.1); R = np.tanh(R * 1.1)
mx = max(np.abs(L).max(), np.abs(R).max()); L /= mx / .9; R /= mx / .9
st = (np.stack([L, R], 1) * 32767).astype(np.int16)
with wave.open(os.environ.get('AUDIO_OUT', os.path.join(D, 'audio.wav')), 'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
print('ok', N / SR)
