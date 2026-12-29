# Trilha + efeitos para a série ECO (síntese em numpy/scipy)
import json, wave, sys, os
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
D = os.path.dirname(os.path.abspath(__file__))
TL = json.load(open(os.path.join(D, os.environ.get('TLFILE', 't_eco1.json'))))
SR = 44100
SY = TL.get('sync')
A = SY['anchors'] if SY else [[0, 0], [TL['duration'], TL['duration']]]
DUR = SY['duration'] if SY else TL['duration']
def M(t):
    for (o0, n0), (o1, n1) in zip(A, A[1:]):
        if t <= o1: return n0 + (n1 - n0) * (t - o0) / (o1 - o0) if o1 > o0 else n0
    return A[-1][1]
N = int(DUR * SR) + SR
rng = np.random.default_rng(11)
MUS = np.zeros((2, N)); FX = np.zeros((2, N)); AMB = np.zeros((2, N)); REV = np.zeros((2, N))

def tt(d): return np.arange(int(d * SR)) / SR
def noise(d): return rng.standard_normal(int(d * SR))
def filt(x, kind, f, order=2):
    f = np.clip(f, 20, SR / 2 - 100) if np.ndim(f) == 0 else [min(max(v, 20), SR / 2 - 100) for v in f]
    return sosfilt(butter(order, f, btype=kind, fs=SR, output='sos'), x)
def lp(x, f, o=2): return filt(x, 'lowpass', f, o)
def hp(x, f, o=2): return filt(x, 'highpass', f, o)
def bp(x, lo, hi, o=2): return filt(x, 'bandpass', [lo, hi], o)
def sweep_bp(x, f0, f1, q=.5, seg=24):
    out = np.zeros_like(x); n = len(x)
    for k in range(seg):
        a, b = k * n // seg, (k + 1) * n // seg
        c = f0 * (f1 / f0) ** (k / max(1, seg - 1))
        out[a:b] = bp(x, c * (1 - q), c * (1 + q))[a:b]
    return out
def sweep_lp(x, f0, f1, seg=24):
    out = np.zeros_like(x); n = len(x)
    for k in range(seg):
        a, b = k * n // seg, (k + 1) * n // seg
        out[a:b] = lp(x, f0 * (f1 / f0) ** (k / max(1, seg - 1)))[a:b]
    return out
def adsr(n, a=.005, d=None, k=4, r=.02):
    t = np.arange(n) / SR; e = np.minimum(1, t / max(a, 1e-4))
    if d: e = e * np.exp(-k * t / d)
    rr_ = int(r * SR)
    if rr_ and rr_ < n: e[-rr_:] *= np.linspace(1, 0, rr_)
    return e
def osc(f, d, kind='sin'):
    t = tt(d); f = np.broadcast_to(f, t.shape) if np.ndim(f) else np.full(t.shape, f)
    ph = np.cumsum(f) / SR
    if kind == 'sin': return np.sin(2 * np.pi * ph)
    if kind == 'saw': return 2 * (ph % 1) - 1
    if kind == 'sq': return np.sign(np.sin(2 * np.pi * ph))
    if kind == 'tri': return 2 * np.abs(2 * (ph % 1) - 1) - 1
def put(bus, sig, t, g=1., pan=0., rev=0.):
    if sig.ndim == 1:
        l, r = np.cos((pan + 1) * np.pi / 4), np.sin((pan + 1) * np.pi / 4)
        sig = np.vstack([sig * l * 1.414, sig * r * 1.414])
    i = int(t * SR)
    if i >= N or i + sig.shape[1] <= 0: return
    if i < 0: sig = sig[:, -i:]; i = 0
    j = min(N, i + sig.shape[1]); s = sig[:, :j - i] * g
    bus[:, i:j] += s
    if rev: REV[:, i:j] += s * rev
def note(n): return 440 * 2 ** ((n - 69) / 12)

# ---------- instruments ----------
def kick(deep=1.0):
    t = tt(.55); f = 42 * deep + 120 * np.exp(-t * 38)
    s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    s += hp(noise(.55), 2000) * np.exp(-t * 90) * .25
    return np.tanh(s * 1.8) * .9
def snare():
    t = tt(.35); return bp(noise(.35), 900, 7000) * np.exp(-t * 16) * .8 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 28) * .5
def clap():
    d = .4; t = tt(d); n = bp(noise(d), 900, 3500); e = np.zeros_like(t)
    for o in (0, .011, .022): e += (t >= o) * np.exp(-(t - o).clip(0) * 140)
    e += (t >= .03) * np.exp(-(t - .03).clip(0) * 14) * .5
    return n * e * .9
def hat(op=False):
    d = .35 if op else .07; t = tt(d); return hp(noise(d), 7500) * np.exp(-t * (11 if op else 75)) * .45
def sub(f, d, glide=None):
    t = tt(d); ff = np.full(t.shape, f) if glide is None else f * (glide / f) ** np.clip(t / .12, 0, 1)
    s = np.sin(2 * np.pi * np.cumsum(ff) / SR); return np.tanh(s * 1.6) * adsr(len(t), .004, d * .9, 2.2, .03) * .8
def piano(f, d=2.2, v=1.):
    t = tt(d); s = np.zeros_like(t)
    for k in range(1, 9):
        fk = f * k * (1 + .0004 * k * k); s += np.sin(2 * np.pi * fk * t) / k ** 1.3 * np.exp(-t * (1.1 + k * .55))
    return s * adsr(len(t), .003, None, r=.15) * .5 * v
def pluck(f, d=.6):
    t = tt(d); s = np.zeros_like(t)
    for k in range(1, 12): s += np.sin(2 * np.pi * f * k * t) / k * np.exp(-t * (4 + k * 2.2))
    return s * .45
def pad(fs, d, cut=1400, a=.6):
    s = np.zeros(int(d * SR))
    for f in fs:
        for dt in (-.11, 0, .09): s += osc(f * 2 ** (dt / 12), d, 'saw')
    s = lp(s / (len(fs) * 3), cut, 2); return s * adsr(len(s), a, None, r=min(1., d * .4)) * .55
def braam(f=55, d=2.6):
    t = tt(d); s = np.zeros_like(t)
    for dt in (-.18, -.07, 0, .06, .17): s += osc(f * 2 ** (dt / 12), d, 'saw') + .7 * osc(2 * f * 2 ** (dt / 12), d, 'saw')
    s = sweep_lp(s / 8, 3800, 260, 30); s = np.tanh(s * 3) * .55
    s += np.sin(2 * np.pi * f / 2 * t) * .5
    return s * adsr(len(t), .03, d, 1.6, .2)
def choir(fs, d, vowel='a', a=.8):
    s = np.zeros(int(d * SR)); t = tt(d)
    for f in fs:
        for v in range(3):
            vib = 1 + .006 * np.sin(2 * np.pi * (5 + v * .4) * t + v)
            s += osc(f * (1 + (v - 1) * .004) * vib, d, 'saw')
    s = formant(s, vowel); return s * adsr(len(s), a, None, r=min(1.2, d * .4)) * .5
VOW = {'a': (800, 1200, 2500), 'e': (450, 2000, 2600), 'o': (500, 850, 2400), 'u': (330, 720, 2400), 'i': (300, 2300, 3000)}
def formant(x, v):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); g = np.zeros_like(f)
    for k, F in enumerate(VOW[v]): g += np.exp(-((f - F) / (F * .12)) ** 2) * (1, .7, .35)[k]
    return np.fft.irfft(X * g, len(x)) * 1.6
def taiko():
    t = tt(.9); f = 48 + 40 * np.exp(-t * 20)
    return np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5) * 2) * .8 + lp(noise(.9), 500) * np.exp(-t * 25) * .5

# ---------- sfx ----------
def whoosh(d=.5, f0=300, f1=4000):
    n = noise(d); t = tt(d); up = sweep_bp(n, f0, f1, .45, 16)[: len(t) // 2]; dn = sweep_bp(n, f1, f0, .45, 16)[len(t) // 2:]
    return np.concatenate([up, dn])[:len(t)] * np.sin(np.pi * t / d) ** 2 * 1.3
def impact_big():
    t = tt(3.0); f = 34 + 70 * np.exp(-t * 9)
    b = np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 1.6) * 2.4) * .9
    cr = hp(noise(3.0), 1500) * np.exp(-t * 28) * .7
    mid = bp(noise(3.0), 150, 900) * np.exp(-t * 7) * .6
    return b + cr + mid
def impact():
    t = tt(1.2); f = 55 + 90 * np.exp(-t * 14)
    return np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4) * 1.8) * .8 + bp(noise(1.2), 300, 4000) * np.exp(-t * 18) * .6
def slam():
    t = tt(.8); return bp(noise(.8), 60, 1800) * np.exp(-t * 10) * 1.1 + np.sin(2 * np.pi * 85 * t) * np.exp(-t * 7) * .8
def shockwave():
    t = tt(1.8); f = 300 * np.exp(-t * 3) + 35
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2) * .7 + sweep_lp(noise(1.8), 4000, 120, 20) * np.exp(-t * 2.4) * .8
def sub_drop():
    t = tt(2.0); f = 80 * np.exp(-t * 1.2) + 22; return np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * 1.8) * adsr(len(t), .01, 2, 1.5, .2)
def electric(d=.9):
    t = tt(d); gate = (rng.random(len(t)) < .012).astype(float); gate = lp(gate, 3000) * 30
    cr = hp(noise(d), 2500) * np.clip(gate, 0, 1); buzz = osc(120 + 30 * np.sin(2 * np.pi * 7 * t), d, 'saw') * .25 * (np.sin(2 * np.pi * 9 * t) > .3)
    return (cr * .9 + bp(buzz, 200, 3000)) * adsr(len(t), .01, None, r=.1)
def spark(): return electric(.5) * 1.2
def shatter():
    d = 1.6; t = tt(d); s = hp(noise(d), 3000) * np.exp(-t * 9) * .6
    for k in range(46):
        o = rng.uniform(0, .7); f = rng.uniform(2500, 9000); m = t >= o
        s[m] += np.sin(2 * np.pi * f * (t[m] - o)) * np.exp(-(t[m] - o) * rng.uniform(18, 45)) * rng.uniform(.1, .3)
    return s
def bell(f, d=1.6):
    t = tt(d); s = np.zeros_like(t)
    for r, a, k in ((1, 1, 2.2), (2.76, .5, 3.5), (5.4, .25, 6), (8.9, .12, 9)): s += np.sin(2 * np.pi * f * r * t) * a * np.exp(-t * k)
    return s * adsr(len(t), .002) * .5
def eco_ding():
    b = bell(1318.5, 1.6); b2 = bell(1975.5, 1.6) * .6; s = b + b2
    out = np.zeros((2, len(s) + int(.66 * SR)))
    for k in range(4):
        o = int(k * .2 * SR); g = .55 ** k; pn = (-.6, .6, -.3, .3)[k]
        out[0, o:o + len(s)] += s * g * (1 - max(0, pn)); out[1, o:o + len(s)] += s * g * (1 + min(0, pn))
    return out
def notif():
    a = np.sin(2 * np.pi * 1568 * tt(.08)) * adsr(int(.08 * SR), .002, .08, 3); b = np.sin(2 * np.pi * 2093 * tt(.14)) * adsr(int(.14 * SR), .002, .14, 3)
    return np.concatenate([a, b]) * .45
def notif_burst():
    d = 2.6; s = np.zeros(int(d * SR)); t0 = 0; k = 0
    while t0 < d - .25:
        n = notif() * rng.uniform(.5, 1); i = int(t0 * SR); s[i:i + len(n)] += n[:len(s) - i]; t0 += max(.05, .32 * (.82 ** k)); k += 1
    return s
def camera():
    t = tt(.15); s = hp(noise(.15), 2000) * (np.exp(-t * 300) + (t > .06) * np.exp(-(t - .06).clip(0) * 250) * .7); return s * .8
def pop():
    t = tt(.12); f = 500 + 1400 * t / .12; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30) * .6
def name_fly():
    s = np.zeros(int(1.0 * SR))
    for k, n in enumerate((76, 79, 83, 86, 88)):
        p = pluck(note(n), .4); i = int(k * .1 * SR); s[i:i + len(p)] += p * .7
    return s + hp(sweep_bp(noise(1.0), 1500, 9000, .3), 1000) * adsr(int(SR), .5, None, r=.3) * .15
def lift():
    t = tt(1.2); f = 180 + 420 * (t / 1.2) ** 1.5; return (osc(f, 1.2, 'saw') * .2 + lp(noise(1.2), 200) * .6) * adsr(len(t), .2, None, r=.2)
def heartbeat():
    s = np.zeros(int(.7 * SR))
    for o, g in ((0, 1), (.2, .7)):
        t = tt(.3); h = np.sin(2 * np.pi * (48 + 30 * np.exp(-t * 30)) * t) * np.exp(-t * 14) * g; i = int(o * SR); s[i:i + len(h)] += h
    return np.tanh(s * 2) * .9
def thunder():
    t = tt(4.0); cr = hp(noise(4.0), 800) * np.exp(-t * 6) * .6; rum = lp(noise(4.0), 180, 4) * np.exp(-t * .9) * 3.5
    return (cr + rum) * adsr(len(t), .01)
def riser(d=2.7):
    t = tt(d); n = sweep_bp(noise(d), 300, 7000, .35, 30); sw = osc(150 * (8 ** (t / d)), d, 'saw') * .25
    return (n * .9 + hp(sw, 200)) * (t / d) ** 2.2
def reverse():
    s = (bell(660, 1.0) + hp(noise(1.0), 2000) * np.exp(-tt(1.0) * 4) * .4)[::-1]; return s * .9
def sting_sad():
    s = np.zeros(int(3 * SR))
    for k, n in enumerate((57, 60, 64, 69)): p = piano(note(n), 2.8, .9); i = int(k * .06 * SR); s[i:i + len(p)] += p
    return s
def stinger():
    t = tt(1.2); return np.tanh(osc(note(41), 1.2, 'saw') * 3) * adsr(len(t), .005, .6, 3) * .4
def footsteps():
    s = np.zeros(int(1.8 * SR))
    for k in range(5):
        t = tt(.12); f = lp(noise(.12), 600) * np.exp(-t * 40) * .8; i = int(k * .36 * SR); s[i:i + len(f)] += f
    return s
def bump():
    t = tt(.4); return lp(noise(.4), 400) * np.exp(-t * 18) * 1.2 + np.sin(2 * np.pi * 70 * t) * np.exp(-t * 14)
def lockers():
    d = 1.0; t = tt(d); s = np.zeros_like(t)
    for k in range(7):
        o = rng.uniform(0, .35); m = t >= o
        for f in (310, 470, 830, 1290): s[m] += np.sin(2 * np.pi * f * rng.uniform(.9, 1.1) * (t[m] - o)) * np.exp(-(t[m] - o) * 16) * .1
        s[m] += hp(noise(d), 1500)[m] * np.exp(-(t[m] - o) * 50) * .25
    return s
def beam():
    t = tt(2.2); f = 220 * 2 ** (t / 2.2); s = osc(f, 2.2, 'saw') * .2 + osc(f * 1.5, 2.2, 'saw') * .12; s = lp(s, 3000)
    return (s + bp(noise(2.2), 500, 5000) * .5) * adsr(len(t), .05, None, r=.5)
def power_hum(d=2.4):
    t = tt(d); s = osc(55, d, 'saw') + osc(110.6, d, 'saw') * .6 + osc(82.4, d, 'saw') * .4
    return lp(s, 900) * (1 + .3 * np.sin(2 * np.pi * 6 * t)) * adsr(len(t), .1, None, r=.6) * .3
def drone_dark():
    d = 2.6; return pad([note(33), note(40), note(44)], d, 600, .5) * 1.2
def wind(d=2.5):
    t = tt(d); return sweep_bp(noise(d), 400, 1600, .4, 20) * (.5 + .5 * np.sin(np.pi * t / d)) * .5
def fly_by():
    d = 1.8; t = tt(d); s = sweep_bp(noise(d), 500, 3000, .5, 20) * np.exp(-((t - .8) / .35) ** 2)
    return np.vstack([s * np.clip(1.2 - t / d * 1.4, 0, 1), s * np.clip(t / d * 1.4 - .2, 0, 1)]) * 1.2
def fade_shimmer():
    s = np.zeros(int(2 * SR))
    for k, n in enumerate((93, 91, 88, 84, 81, 79)): b = bell(note(n), 1.2) * .5; i = int(k * .15 * SR); s[i:i + len(b)] += b
    return s
def zoom_out(): return whoosh(1.0, 3000, 200) * 1.1
def glitch_fx(d=.35):
    t = tt(d); out = np.zeros_like(t); k = 0
    while k < len(t):
        l = int(rng.integers(500, 2500)); f = rng.integers(80, 2500)
        seg = np.sign(np.sin(2 * np.pi * f * t[:l])) * rng.uniform(.2, .6)
        if rng.random() < .4: seg = rng.standard_normal(l) * .4
        out[k:k + l] = seg[:len(out[k:k + l])]; k += l + int(rng.integers(0, 700))
    return bp(out, 100, 7000) * .5

# ---------- crowd voices ----------
SYL = {'LEO': [('l', 'e', 0), ('', 'o', .2)], 'ZERO': [('z', 'e', 0), ('r', 'o', .22)], 'BRENO': [('b', 'e', 0), ('n', 'o', .22)], 'AUREA': [('', 'a', 0), ('', 'u', .14), ('r', 'e', .28), ('', 'a', .4)]}
def chant(name, d, period=.5, voices=26):
    out = np.zeros(int(d * SR) + SR)
    for b in np.arange(0, d, period):
        for cons, v, o in SYL[name]:
            sl = .17 if o < .3 else .24; seg = np.zeros(int(sl * SR))
            for k in range(voices):
                f0 = rng.uniform(120, 330); jit = rng.uniform(-.02, .02); t = tt(sl)
                ff = f0 * (1 + .04 * np.sin(2 * np.pi * 6 * t)) * (1.06 if v in 'ea' else 1)
                seg += osc(ff, sl, 'saw') * rng.uniform(.5, 1) * np.roll(np.ones(len(t)), 0)
            seg = formant(seg / voices, v) * adsr(len(seg), .02, None, r=.05)
            if cons in ('z', 's'): seg[:int(.05 * SR)] += hp(noise(.05), 4000) * .4
            if cons in ('b', 'l', 'n', 'r'): seg[:int(.03 * SR)] *= np.linspace(.3, 1, int(.03 * SR))
            i = int((b + o) * SR); out[i:i + len(seg)] += seg
    return out * 1.5
def laugh(d=2.4, voices=18):
    out = np.zeros(int(d * SR))
    for k in range(voices):
        t = tt(d); f0 = rng.uniform(150, 380); rate = rng.uniform(4.2, 6.5); st = rng.uniform(0, .5)
        g = np.clip(np.sin(2 * np.pi * rate * (t - st)), 0, 1) ** 2 * (t > st) * np.exp(-(t - st).clip(0) * rng.uniform(.4, 1.1))
        v = osc(f0 * (1 - .15 * (t / d)), d, 'saw') * .6 + noise(d) * .5
        out += v * g * rng.uniform(.5, 1)
    return formant(out / voices, 'a') * 1.4
def gasp():
    d = .7; t = tt(d); s = bp(noise(d), 600, 3000) * np.sin(np.pi * np.clip(t / .5, 0, 1)) * .8; return formant(s, 'o') * 1.5
def murmur(d):
    out = np.zeros(int(d * SR)); t0 = 0
    while t0 < d:
        sl = rng.uniform(.08, .2); v = rng.choice(list('aeiou')); seg = formant(osc(rng.uniform(110, 300), sl, 'saw'), v) * adsr(int(sl * SR), .02, None, r=.04)
        i = int(t0 * SR); out[i:i + len(seg)] += seg[:len(out) - i] * rng.uniform(.2, .6); t0 += rng.uniform(.01, .05)
    return lp(out, 1800) * .5

# ---------- ambiences ----------
def amb(kind, d):
    t = tt(d)
    if kind == 'rain': s = lp(hp(noise(d), 500), 6000) * .35; s += (rng.random(len(t)) < .0009) * rng.uniform(-1, 1, len(t)) * 3; return lp(s, 7000)
    if kind == 'rain_in': return lp(hp(noise(d), 300), 1500) * .35
    if kind == 'city': return lp(noise(d), 300) * .5 + bp(noise(d), 800, 2500) * .05
    if kind == 'city_night': return lp(noise(d), 250) * .5 + osc(60, d) * .05
    if kind == 'park': s = wind(d) * .6
    if kind == 'park':
        for k in range(int(d * 1.5)):
            o = rng.uniform(0, d - .3); tc = tt(.12); ch = np.sin(2 * np.pi * np.cumsum(3000 + 2000 * np.sin(np.pi * tc / .12)) / SR) * np.sin(np.pi * tc / .12) * .1; i = int(o * SR); s[i:i + len(ch)] += ch
        return s
    if kind == 'hall': return murmur(d) * .7 + lp(noise(d), 200) * .15
    if kind == 'crowd_stadium': return lp(noise(d), 1800) * .6 + chant('LEO', d, .5, 14)[:int(d * SR)] * .25
    return np.zeros(len(t))

# ---------- music sections ----------
def section(kind, d, bpm):
    out = np.zeros((2, int(d * SR) + 3 * SR)); B = 60 / bpm if bpm else .5
    def P(sig, t, g=1., pan=0.):
        if sig.ndim == 1: sig = np.vstack([sig * (1 - max(0, pan)), sig * (1 + min(0, pan))])
        i = int(t * SR); j = min(out.shape[1], i + sig.shape[1]); out[:, i:j] += sig[:, :j - i] * g
    beats = int(d / B) + 1
    if kind == 'hype':
        P(choir([note(57), note(64), note(69)], d, 'a', .1), 0, .5)
        for k in range(beats):
            t0 = k * B; P(kick(), t0, .9)
            if k % 2: P(clap(), t0, .6)
            for h in range(4): P(hat(), t0 + h * B / 4, .5 * (.6 if h % 2 else 1), .3)
            P(pad([note(57), note(60), note(64)], B * .5, 2600, .005) * 1.2, t0 + B / 2, .5)
        P(sub(note(33), d, note(33)), 0, .7)
    elif kind in ('sad', 'sadlp'):
        prog_ = [(57, 60, 64), (53, 57, 60), (48, 52, 55), (55, 59, 62)]
        for k in range(int(d / 2.4) + 1):
            ch = prog_[k % 4]; P(pad([note(n - 12) for n in ch], 2.6, 700, .8), k * 2.4, .55)
            for j, n in enumerate((ch[0], ch[1], ch[2], ch[1] + 12)): P(piano(note(n), 2.0, .8), k * 2.4 + j * .6, .55, (-.3, .3)[j % 2])
        if kind == 'sadlp':
            for c in range(2): out[c] = lp(out[c], 1100)
    elif kind == 'groove':
        mel = [72, 74, 76, 79, 76, 74, 81, 79]
        for k in range(beats):
            t0 = k * B
            if k % 4 in (0, 2) or (k % 8 == 7): P(kick(), t0, .75)
            if k % 4 == 2: P(snare(), t0, .45)
            for h in range(2): P(hat(), t0 + h * B / 2 + (B * .08 if h else 0), .35, .25)
            if k % 2 == 0: P(pluck(note(mel[(k // 2) % 8])), t0 + B * .5, .35, (-.4, .4)[(k // 2) % 2])
            if k % 4 == 0: P(sub(note([36, 38, 40, 38][(k // 4) % 4]), B * 3.5), t0, .55)
        chords = [(60, 64, 67), (62, 66, 69), (64, 67, 71), (62, 66, 69)]
        for k in range(int(d / (4 * B)) + 1): P(pad([note(n) for n in chords[k % 4]], 4 * B, 1600, .3), k * 4 * B, .35)
    elif kind == 'tension':
        for k in range(beats):
            t0 = k * B
            if k % 8 in (0, 3) or k % 16 == 14: P(kick(.9), t0, .8); P(sub(note(29), B * 1.5, note(29)), t0, .55)
            if k % 8 == 4: P(clap(), t0, .55)
            n = 3 if (k % 4 == 3) else 2
            for h in range(n): P(hat(), t0 + h * B / n, .4, .3)
            P(np.sin(2 * np.pi * 2000 * tt(.03)) * np.exp(-tt(.03) * 200) * .3, t0 + B / 2, .5, -.5)
        P(pad([note(41), note(44), note(48)], d, 800, 1.0), 0, .6); P(choir([note(53), note(56)], d, 'o', 2.0), 0, .25)
    elif kind == 'chant':
        for k in range(int(d / .25) + 1):
            t0 = k * .25; ph = k % 4
            if ph in (0, 1): P(kick(.8), t0, .9); P(lp(noise(.2), 300) * np.exp(-tt(.2) * 20), t0, .6)
            if ph == 2: P(clap(), t0, .9)
        P(braam(note(33), min(d, 3.4)), 0, .35)
    elif kind == 'viral':
        arp = [81, 84, 88, 91, 88, 84]
        for k in range(beats):
            t0 = k * B; P(kick(), t0, .75 if k % 2 == 0 else .4)
            if k % 2: P(snare(), t0, .5)
            for h in range(4): P(hat(), t0 + h * B / 4, .3, .3); P(pluck(note(arp[(k * 4 + h) % 6]), .2), t0 + h * B / 4, .18, (-.5, .5)[h % 2])
        P(sub(note(33), d), 0, .45)
    elif kind == 'build':
        t = tt(d); s = np.zeros(len(t))
        for n in (45, 48, 52, 57):
            f = note(n) * 2 ** (1.5 * (t / d) ** 2 / 12); s += osc(f, d, 'saw')
        s = sweep_lp(s / 4, 300, 4000, 30) * (.25 + .75 * (t / d) ** 1.6) * (1 + .5 * np.sin(2 * np.pi * (6 + 10 * t / d) * t)) * .45
        P(s, 0, .8); P(choir([note(57), note(64)], d, 'a', d * .7), 0, .35)
    elif kind == 'epic':
        lead = [69, 72, 76, 74, 72, 76, 79, 81]
        for k in range(beats):
            t0 = k * B
            if k % 2 == 0: P(taiko(), t0, .8); P(kick(), t0, .7)
            if k % 4 == 2: P(clap(), t0, .7); P(snare(), t0, .5)
            for h in range(2): P(hat(), t0 + h * B / 2, .3, .3)
            if k % 8 == 0: P(braam(note(33), 2.6), t0, .55)
            if k % 2 == 0: P(pad([note(lead[(k // 2) % 8])], B * 2, 3200, .02), t0, .35)
        P(choir([note(57), note(64), note(69), note(72)], d, 'a', .4), 0, .45); P(sub(note(33), d), 0, .5)
    elif kind == 'drone':
        P(pad([note(33), note(40), note(45)], d, 500, .4), 0, .9); P(bell(note(88), 2.5) * .15, .5, 1)
    return out

# ---------- NATAL: instrumentos ----------
def mbox(f, d=1.2):
    t = tt(d); s = np.zeros_like(t)
    for r, a, k in ((1, 1, 3.5), (3.0, .35, 7), (5.2, .15, 12), (7.1, .08, 18)): s += np.sin(2 * np.pi * f * r * t) * a * np.exp(-t * k)
    return s * adsr(len(t), .002) * .45
def celesta(f, d=1.4):
    t = tt(d); return (np.sin(2 * np.pi * f * t) + .4 * np.sin(2 * np.pi * f * 4 * t) * np.exp(-t * 6)) * np.exp(-t * 3) * adsr(len(t), .002) * .4
def pizz(f, d=.45):
    t = tt(d); s = np.zeros_like(t)
    for k in range(1, 7): s += np.sin(2 * np.pi * f * k * t) / k ** 1.4 * np.exp(-t * (9 + k * 3))
    return s * .55
def sleighbells(d=.18, g=1.):
    t = tt(d); s = np.zeros_like(t)
    for k in range(6):
        o = rng.uniform(0, .03); m = t >= o
        for f in (5200, 6900, 8800): s[m] += np.sin(2 * np.pi * f * rng.uniform(.97, 1.03) * (t[m] - o)) * np.exp(-(t[m] - o) * 40) * .06
    s += hp(noise(d), 6000) * np.exp(-t * 30) * .15
    return s * g
def harp_gliss(notes, d=1.0, up=True):
    s = np.zeros(int((d + 1.2) * SR)); ns = notes if up else notes[::-1]
    for k, n in enumerate(ns): p = pluck(note(n), 1.0) * .5; i = int(k * d / len(ns) * SR); s[i:i + len(p)] += p
    return s
def timp_roll(d):
    t = tt(d); s = lp(noise(d), 180, 4) * (.3 + .7 * (t / d) ** 2) * 2.0; return s + np.sin(2 * np.pi * 65 * t) * .2 * (t / d) ** 2
CHN = {'C': (60, 64, 67), 'Am': (57, 60, 64), 'F': (53, 57, 60), 'G': (55, 59, 62), 'Em': (52, 55, 59), 'Dm': (50, 53, 57)}
def natal_section(kind, d, bpm):
    if kind == 'n_storm': return n_storm_section(d)
    out = np.zeros((2, int(d * SR) + 3 * SR))
    def P(sig, t, g=1., pan=0.):
        if t * SR >= out.shape[1]: return
        if sig.ndim == 1: sig = np.vstack([sig * (1 - max(0, pan)), sig * (1 + min(0, pan))])
        i = int(t * SR); j = min(out.shape[1], i + sig.shape[1]); out[:, i:j] += sig[:, :j - i] * g
    if kind == 'n_mystery':
        P(timp_roll(d) * .5, 0, .6)
        t = tt(d); trem = sum(osc(note(n), d, 'saw') for n in (45, 52, 57)) * (1 + np.sin(2 * np.pi * 12 * t)) / 6
        P(lp(trem, 900) * (t / d), 0, .4)
        for k, n in enumerate((88, 86, 83, 81, 79, 76, 74, 72)): P(celesta(note(n)), .2 + k * .32, .5, (-.4, .4)[k % 2])
    elif kind == 'n_cozy':
        B = 60 / 84; prog_ = ['C', 'Am', 'F', 'G']; mel = [76, 79, 81, 79, 76, 74, 72, 74, 76, 77, 76, 74]
        for m in range(int(d / (3 * B)) + 1):
            ch = CHN[prog_[m % 4]]; t0 = m * 3 * B
            P(pizz(note(ch[0] - 24)), t0, .7); P(pad([note(n - 12) for n in ch], 3 * B, 900, .3), t0, .35)
            for b in (1, 2): P(pizz(note(ch[1] - 12), .3), t0 + b * B, .3); P(sleighbells(.12, .6), t0 + b * B, .5, .4)
            for b in range(3): P(mbox(note(mel[(m * 3 + b) % 12])), t0 + b * B, .55, (-.3, .3)[b % 2])
    elif kind == 'n_bounce':
        B = 60 / 110; line = [48, 55, 52, 55, 50, 57, 53, 57]
        for k in range(int(d / B) + 1):
            t0 = k * B; P(pizz(note(line[k % 8]), .3), t0, .7); P(np.sin(2 * np.pi * 1800 * tt(.05)) * np.exp(-tt(.05) * 90) * .4, t0 + B / 2, .5, -.4)
            if k % 2: P(mbox(note([79, 81, 83, 84][(k // 2) % 4]), .6), t0, .4, .3)
    elif kind == 'n_wonder':
        prog_ = ['F', 'G', 'Em', 'Am']; L = 2.4
        for m in range(int(d / L) + 1):
            ch = CHN[prog_[m % 4]]; t0 = m * L; P(choir([note(n) for n in ch], L + .6, 'o', .8), t0, .4)
            for j in range(8): P(celesta(note(ch[j % 3] + 12 + 12 * (j // 3 % 2))), t0 + j * L / 8, .4, (-.5, .5)[j % 2])
            if m % 2 == 0: P(harp_gliss([60, 62, 64, 67, 69, 72, 74, 76, 79, 81], .8), t0, .4)
    elif kind == 'n_fly':
        B = 60 / 132; prog_ = ['C', 'G', 'Am', 'F']; mel = [72, 76, 79, 76, 74, 77, 81, 79, 76, 72, 74, 76, 77, 76, 74, 79]
        for k in range(int(d / B) + 1):
            t0 = k * B; ch = CHN[prog_[(k // 4) % 4]]
            P(kick(.9) * .6, t0, .5 if k % 2 == 0 else 0)
            if k % 2: P(snare() * .6, t0, .4)
            for h in range(2): P(sleighbells(.12), t0 + h * B / 2, .8, .4)
            P(pizz(note(ch[0] - 24 + (0 if k % 2 == 0 else 7))), t0, .7)
            if k % 2 == 0: P(mbox(note(mel[(k // 2) % 16]), .8) * 1.2, t0, .5, -.2)
            if k % 4 == 0: P(pad([note(n) for n in ch], 4 * B, 2200, .05), t0, .3)
    elif kind == 'n_tender':
        prog_ = ['Am', 'F', 'C', 'G']; L = 2.6
        for m in range(int(d / L) + 1):
            ch = CHN[prog_[m % 4]]; t0 = m * L; P(pad([note(n - 12) for n in ch], L + .8, 800, .8), t0, .45)
            for j, n in enumerate((ch[0], ch[1], ch[2], ch[1] + 12)): P(piano(note(n), 2.2, .8), t0 + j * .65, .5, (-.3, .3)[j % 2])
    elif kind == 'n_magic':
        prog_ = ['C', 'F', 'G', 'C', 'Am', 'F', 'G', 'C']; L = 1.65
        P(choir([note(60), note(64), note(67), note(72)], d, 'a', .2), 0, .5); P(harp_gliss(list(range(60, 90, 2)), .9), 0, .6)
        for m in range(int(d / L) + 1):
            ch = CHN[prog_[m % 8]]; t0 = m * L; P(pad([note(n) for n in ch] + [note(ch[0] + 12)], L + .3, 2600, .05), t0, .4)
            P(taiko() * .6, t0, .5); P(sleighbells(.3), t0, .7)
            for j in range(4): P(mbox(note(ch[j % 3] + 24)), t0 + j * L / 4, .45, (-.4, .4)[j % 2]); P(sleighbells(.1), t0 + j * L / 4 + L / 8, .5, .3)
    elif kind == 'n_finale':
        P(choir([note(60), note(64), note(67)], d, 'o', 1.0), 0, .45)
        for k, n in enumerate((72, 76, 79, 84, 79, 76, 72, 84)): P(celesta(note(n), 2.0), .3 + k * .45, .5, (-.4, .4)[k % 2])
        P(bell(note(84), 3.0) * .5, 3.2, .6)
    return out

def n_storm_section(d):
    out = np.zeros((2, int(d * SR) + 3 * SR)); t = tt(d); B = 60 / 120
    dr = sum(osc(note(n), d, 'saw') for n in (38, 45, 50)) * (1 + np.sin(2 * np.pi * 10 * t)) / 6
    dr = lp(dr, 700) * .5; out[0, :len(dr)] += dr; out[1, :len(dr)] += dr
    for k in range(int(d / B) + 1):
        i = int(k * B * SR); tk = taiko() * (.5 if k % 2 else .8); j = min(out.shape[1], i + len(tk)); out[:, i:j] += tk[:j - i] * .5
        if k % 2: p = pizz(note([62, 65, 63, 61][(k // 2) % 4]), .3) * .6; j = min(out.shape[1], i + len(p)); out[:, i:j] += p[:j - i]
    return out
def natal_amb(kind, d):
    t = tt(d)
    if kind == 'wind_out':
        s = sweep_bp(noise(d), 300, 900, .5, 16) * (.6 + .4 * np.sin(2 * np.pi * .15 * t)) * .35
        for k in range(int(d / 3)): o = rng.uniform(0, max(.1, d - 1.5)); b = bell(note(rng.choice([84, 88, 91])), 1.5) * .05; i = int(o * SR); s[i:i + len(b)] += b[:len(s) - i]
        return s
    if kind == 'fire':
        s = lp(noise(d), 400) * .25; cr = (rng.random(len(t)) < .0012).astype(float); s += bp(np.convolve(cr, np.exp(-np.arange(200) / 30), 'same') * rng.uniform(-1, 1, len(t)), 1500, 6000) * 2.5
        return s
    if kind == 'storm':
        s = sweep_bp(noise(d), 200, 1400, .4, 12) * (.7 + .3 * np.sin(2 * np.pi * .3 * t)) * .5 + lp(noise(d), 120) * .4
        return s
    if kind == 'room': return lp(noise(d), 300) * .08 + np.sin(2 * np.pi * 60 * t) * .01
    return amb(kind, d)
def jingle(): 
    s = np.zeros(int(1.4 * SR))
    for k in range(10): b = sleighbells(.18); i = int(k * .12 * SR); s[i:i + len(b)] += b * (1 - k / 12)
    return s * 1.4
def falling(d=2.2):
    t = tt(d); f = 1600 * np.exp(-t * 1.0) + 300; return np.sin(2 * np.pi * np.cumsum(f) / SR) * .25 * adsr(len(t), .05, None, r=.1)
def crash_snow():
    t = tt(1.6); th = np.tanh(np.sin(2 * np.pi * np.cumsum(50 + 60 * np.exp(-t * 20)) / SR) * np.exp(-t * 5) * 2)
    return th * .9 + bp(noise(1.6), 1500, 8000) * np.exp(-t * 4) * .5 + lp(noise(1.6), 900) * np.exp(-t * 7) * .6
def boing():
    t = tt(.7); f = 220 * (1 + .5 * np.sin(2 * np.pi * 14 * t) * np.exp(-t * 4)) * (1 + t); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 4) * .5
def twinkle():
    s = np.zeros(int(1.4 * SR))
    for k, n in enumerate((84, 88, 91, 96, 100)): b = celesta(note(n), 1.0) * .6; i = int(k * .06 * SR); s[i:i + len(b)] += b
    return s
def sting_cute():
    s = np.zeros(int(1.0 * SR))
    for k, n in enumerate((60, 64, 67, 72)): p = pizz(note(n)); i = int(k * .05 * SR); s[i:i + len(p)] += p
    return s
def pencil():
    d = 3.6; t = tt(d); g = (np.sin(2 * np.pi * 7 * t) > 0) * (np.sin(2 * np.pi * .9 * t) > -.6); return bp(noise(d), 2500, 7000) * g * .25
def magic_up(): return harp_gliss(list(range(60, 96, 2)), 1.0) * .8 + np.pad(hp(sweep_bp(noise(1.2), 2000, 9000, .3), 1500) * adsr(int(1.2 * SR), .6, None, r=.3) * .15, (0, int(1.0 * SR)))
def snow_steps():
    s = np.zeros(int(2.6 * SR))
    for k in range(7): c = bp(noise(.16), 800, 5000) * np.exp(-tt(.16) * 22) * (rng.random(int(.16 * SR)) > .5) * .7; i = int(k * .34 * SR); s[i:i + len(c)] += c
    return s
def tick_tock():
    s = np.zeros(int(3.8 * SR))
    for k in range(8): f = 2400 if k % 2 == 0 else 1800; c = np.sin(2 * np.pi * f * tt(.04)) * np.exp(-tt(.04) * 120) * .5; i = int(k * .48 * SR); s[i:i + len(c)] += c
    return s
def page_flip():
    t = tt(.25); return bp(noise(.25), 1200, 6000) * np.sin(np.pi * t / .25) ** 2 * .35
def chime_big():
    s = np.zeros(int(3.2 * SR))
    for k, n in enumerate((72, 76, 79, 84)): b = bell(note(n), 3.0) * .5; i = int(k * .04 * SR); s[i:i + len(b)] += b
    return s
def magic_swirl():
    t = tt(1.6); return (hp(sweep_bp(noise(1.6), 600, 8000, .3, 24), 500) * .3 + osc(400 * 4 ** (t / 1.6), 1.6, 'tri') * .08) * (t / 1.6) ** 1.5
def slurp():
    t = tt(.4); return formant(osc(300 + 300 * t / .4, .4, 'saw'), 'u') * np.sin(np.pi * t / .4) * .4 + bp(noise(.4), 2000, 6000) * np.sin(np.pi * t / .4) * .1
def giggle():
    s = np.zeros(int(1.0 * SR))
    for k in range(5): sl = .1; v = formant(osc(520 - k * 20, sl, 'saw'), 'i') * adsr(int(sl * SR), .01, None, r=.04) * .5; i = int(k * .14 * SR); s[i:i + len(v)] += v
    return s
def poof():
    t = tt(.8); return lp(noise(.8), 1200) * np.exp(-t * 5) * .8 + np.sin(2 * np.pi * 90 * t) * np.exp(-t * 10) * .4
def meow():
    d = .6; t = tt(d); f = 600 + 250 * np.sin(np.pi * t / d); s = osc(f, d, 'saw'); out = np.zeros_like(s); seg = 6
    for k, v in enumerate('iiaauu'): a, b = k * len(s) // seg, (k + 1) * len(s) // seg; out[a:b] = formant(s, v)[a:b]
    return out * np.sin(np.pi * t / d) * .35
def sizzle():
    t = tt(1.5); return hp(noise(1.5), 3000) * (.5 + .5 * np.sin(2 * np.pi * 3 * t)) * .15 * adsr(len(t), .2, None, r=.4)
def tiptoe():
    s = np.zeros(int(1.4 * SR))
    for k in range(5): c = pizz(note(84 - k * 2), .15) * .5; i = int(k * .25 * SR); s[i:i + len(c)] += c
    return s
def empty_sack():
    t = tt(1.4); f = 300 * np.exp(-t * .6); s = osc(f, 1.4, 'saw'); s = formant(s, 'o') * (1 + .3 * np.sin(2 * np.pi * 6 * t)) * adsr(len(t), .05, None, r=.3) * .3
    return s + bp(noise(1.4), 400, 2500) * np.exp(-t * 8) * .3
def magic_burst():
    n = int(3.0 * SR); s = np.zeros(n)
    def addm(x, g):
        m = min(n, len(x)); s[:m] += x[:m] * g
    addm(crash_snow(), .4); addm(harp_gliss(list(range(60, 100, 2)), .8), .8); addm(chime_big(), .4)
    return s
def crash_soft():
    t = tt(.6); return lp(noise(.6), 800) * np.exp(-t * 9) * .7 + np.sin(2 * np.pi * 70 * t) * np.exp(-t * 12) * .5
def bell_ring():
    b = bell(note(91), 1.0); t = tt(1.0); return b * (1 + .5 * np.sin(2 * np.pi * 14 * t)) * .7
NATAL_SFX = {'jingle': (jingle, .55, .2), 'whoosh_long': (lambda: whoosh(1.2, 300, 3000), .5, .2), 'falling': (falling, .5, .2), 'falling_short': (lambda: falling(.5), .5, .1),
  'crash_snow': (crash_snow, 1.0, .25), 'boing': (boing, .5, .15), 'twinkle': (twinkle, .45, .35), 'sting_cute': (sting_cute, .5, .2), 'ding_soft': (lambda: celesta(note(84), 1.2), .5, .3),
  'pencil': (pencil, .5, .05), 'magic_up': (magic_up, .55, .35), 'snow_steps': (snow_steps, .6, .05), 'tick_tock': (tick_tock, .5, .1), 'page_flip': (page_flip, .5, .1),
  'chime_big': (chime_big, .5, .4), 'magic_swirl': (magic_swirl, .55, .3), 'slurp': (slurp, .5, .05), 'giggle': (giggle, .45, .15), 'poof': (poof, .7, .15), 'meow': (meow, .45, .15),
  'sizzle': (sizzle, .5, .05), 'tiptoe': (tiptoe, .45, .2), 'empty_sack': (empty_sack, .5, .2), 'magic_burst': (magic_burst, .75, .35), 'crash_soft': (crash_soft, .6, .15), 'bell_ring': (bell_ring, .6, .35), 'riser': (lambda: timp_roll(2.0) * .8 + np.pad(hp(sweep_bp(noise(2.0), 400, 6000, .3), 300) * np.linspace(0, 1, int(2.0 * SR)) * .4, (0, 0)), .6, .2)}

# ---------- NATAL: música-tema (refrão chiclete contínuo) ----------
SONG_G = {  # caixinha, lead, piano, pad, kick, clap, hat, guizo, baixo, taiko, coral, drone
 'intro': (1, 0, 0, .5, 0, 0, .3, .5, 0, 0, 0, 0),
 'soft':  (1, 0, 0, .6, 0, 0, .4, .6, .5, 0, 0, 0),
 'build': (1, .6, 0, .7, .6, 0, .7, .9, .7, 0, 0, 0),
 'full':  (.8, 1, 0, .6, 1, 1, .8, 1, 1, 0, 0, 0),
 'drop':  (1, 1.1, 0, .8, 1.15, 1.1, 1, 1, 1.15, 0, .7, 0),
 'tense': (0, .8, 0, .5, 0, 0, .5, .3, .9, 1, 0, .7),
 'sad':   (.35, 0, 1, .8, 0, 0, 0, .2, .4, 0, 0, 0),
 'end':   (1, 0, 0, .5, 0, 0, 0, .3, .3, 0, .3, 0),
 'off':   (0,) * 12}
HOOK = [76, 79, 81, 79, 76, 74, 72, 74, 76, None, 79, 81, 84, None, 81, 79, 76, 79, 81, 79, 76, 74, 72, 74, 76, None, 74, None, 72, None, None, None]
HOOK_T = [76, None, 74, 76, 79, None, 76, 74, 72, None, 74, 72, 69, None, None, 72, 76, None, 74, 76, 79, None, 81, 79, 76, None, 74, 72, 74, None, None, None]
PROGS = {'maj': [(48, (60, 64, 67)), (43, (59, 62, 67)), (45, (57, 60, 64)), (41, (57, 60, 65))],
         'min': [(45, (57, 60, 64)), (41, (57, 60, 65)), (48, (60, 64, 67)), (43, (59, 62, 67))],
         'ten': [(45, (57, 60, 64)), (41, (57, 60, 65)), (50, (62, 65, 69)), (40, (56, 59, 64))]}
def natal_song(plan, total, bpm=104, style='natal'):
    B = 60 / bpm; S16 = B / 4; BAR = 4 * B; n = int((total + 3) * SR)
    out = np.zeros((2, n))
    def mode_at(t):
        m = 'off'
        for t0, md in plan:
            if t >= t0: m = md
        return m
    env = np.zeros((12, n)); k = 0
    times = [p[0] for p in plan] + [total]
    for (t0, md), t1 in zip(plan, times[1:]):
        i0, i1 = int(t0 * SR), int(min(t1, total) * SR); env[:, i0:i1] = np.array(SONG_G[md])[:, None]
    sm = int(.25 * SR); ker = np.ones(sm) / sm
    env = np.array([fftconvolve(e, ker, 'same') for e in env])
    def P(layer, sig, t, g=1., pan=0.):
        i = int(t * SR)
        if i >= n or i < 0 or env[layer, i:i + int(.3 * SR)].max() < .01: return
        if sig.ndim == 1: sig = np.vstack([sig * (1 - max(0, pan)), sig * (1 + min(0, pan))])
        j = min(n, i + sig.shape[1]); out[:, i:j] += sig[:, :j - i] * g * env[layer, i:j][None, :]
    nb = int(total / BAR) + 2
    for b in range(nb):
        tb = b * BAR; md = mode_at(tb + .01)
        pk = 'ten' if md == 'tense' else 'min' if md == 'sad' else 'maj'
        root, ch = PROGS[pk][b % 4]
        if style == 'teen' and pk == 'maj': root, ch = PROGS['min'][b % 4]
        P(3, pad([note(x) for x in ch] + [note(ch[0] + 12)], BAR + .4, 1600 if md != 'sad' else 900, .2), tb, .45)
        if md in ('soft', 'intro', 'end', 'sad'): P(8, sub(note(root - 12), BAR * .95), tb, .55)
        else:
            for h in (0, 1.5, 2.5): P(8, sub(note(root - 12), B * (1.4 if h == 0 else .9)), tb + h * B, .7)
        for s in range(16):
            t = tb + s * S16
            if s in (0, 7, 8) or (b % 2 and s == 14): P(4, kick(1.0), t, .75)
            if s in (4, 12): P(5, clap(), t, .55, .1); P(5, snare() * .5, t, .3)
            if s % 2 == 0 or (b % 4 == 3 and s >= 12): P(6, hat(s % 8 == 6), t, .22 if s % 4 else .3, .3)
            P(7, (hp(noise(.06), 5000) * np.exp(-tt(.06) * 60) * (.5 if s % 2 else .3)) if style == 'teen' else sleighbells(.1, .8 if s % 4 == 0 else .45), t, .5, -.35)
            if s % 8 == 0: P(9, taiko() * (1 if s == 0 else .6), t, .6)
        for s in range(8):
            hn = (HOOK_T if style == 'teen' else HOOK)[(b % 4) * 8 + s]
            if hn is None: continue
            if pk == 'ten' and hn % 12 == 7: hn += 1
            t = tb + s * 2 * S16
            P(0, celesta(note(hn + 12), 1.2) * 1.3 if style == 'teen' else mbox(note(hn + 12), 1.0), t, .55, -.2)
            P(1, pluck(note(hn), .45) * .9 + pluck(note(hn + 12), .45) * .25, t, .55, .2)
            if s % 2 == 0: P(2, piano(note(hn), 1.8, .8), t, .55)
        if b % 2 == 0: P(10, choir([note(x) for x in ch], 2 * BAR, 'a', .4), tb, .4)
    t = tt(total + 3)[:n]; dr = lp(sum(osc(note(x), total + 3, 'saw')[:n] for x in (33, 40, 45)), 500) * (1 + np.sin(2 * np.pi * 8 * t)) * .12
    m = min(len(dr), n); out[:, :m] += dr[None, :m] * env[11, :m][None, :]
    return out

def vibrate():
    t = tt(.9); g = ((t % .45) < .32).astype(float); return (np.sin(2 * np.pi * 150 * t) * .6 + bp(noise(.9), 100, 400) * .5) * g * .7
def msg_in():
    s = np.zeros(int(.5 * SR))
    for k, f in enumerate((1318, 1760)): b = np.sin(2 * np.pi * f * tt(.25)) * np.exp(-tt(.25) * 18) * .4; i = int(k * .08 * SR); s[i:i + len(b)] += b
    return s
def msg_out():
    t = tt(.25); f = 600 + 1400 * t / .25; return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 10) * .35 + bp(noise(.25), 2000, 6000) * np.exp(-t * 30) * .1
def typing():
    s = np.zeros(int(1.2 * SR))
    for k in range(9): c = bp(noise(.03), 2000, 7000) * np.exp(-tt(.03) * 150) * .4; i = int((k * .12 + rng.uniform(0, .04)) * SR); s[i:i + len(c)] += c
    return s
def rewind():
    t = tt(1.0); f = 300 + 2500 * (t / 1.0) ** 2; s = np.sin(2 * np.pi * np.cumsum(f) / SR) * .25 + bp(noise(1.0), 1500, 6000) * .25 * (1 + np.sin(2 * np.pi * 30 * t))
    return s * adsr(len(t), .05, None, r=.1)
def school_bell():
    t = tt(1.6); s = np.sin(2 * np.pi * 2200 * t) * (np.sin(2 * np.pi * 28 * t) > 0) * .25 + np.sin(2 * np.pi * 1100 * t) * .1
    return s * adsr(len(t), .01, None, r=.3)
def bus_pass():
    t = tt(2.6); return (lp(noise(2.6), 300) * .8 + np.sin(2 * np.pi * (55 + 10 * np.sin(2 * np.pi * 3 * t)) * t) * .3) * np.sin(np.pi * t / 2.6) ** 2 * .8
def heart_pop():
    t = tt(.35); return np.sin(2 * np.pi * np.cumsum(500 + 900 * t / .35) / SR) * np.exp(-t * 9) * .4
def paper_toss():
    t = tt(.6); return bp(noise(.6), 1500, 7000) * np.sin(np.pi * t / .6) ** 3 * .3
def record_scratch():
    t = tt(.5); f = 900 * (1 - t / .5) + 200; return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + bp(noise(.5), 800, 5000) * .35) * adsr(len(t), .005, None, r=.05)
def crack():
    t = tt(.5); return hp(noise(.5), 2500) * np.exp(-t * 16) * .6 + np.sin(2 * np.pi * 180 * t) * np.exp(-t * 20) * .3
TEEN_SFX = {'vibrate': (vibrate, .7, .05), 'msg_in': (msg_in, .55, .15), 'msg_out': (msg_out, .5, .1), 'typing': (typing, .5, .05), 'rewind': (rewind, .6, .2),
  'school_bell': (school_bell, .35, .2), 'bus_pass': (bus_pass, .7, .1), 'heart_pop': (heart_pop, .5, .2), 'paper_toss': (paper_toss, .55, .1), 'record_scratch': (record_scratch, .6, .1), 'crack': (crack, .6, .2)}
# ---------- build ----------
if TL.get('song'):
    put(MUS, natal_song([[M(t0), md] for t0, md in TL['song']], DUR, TL.get('bpm', 104), TL.get('songStyle', 'natal')), 0, .9, rev=.15)
for kind, a, b, bpm in ([] if TL.get('song') else TL.get('score', [])):
    na, nb = M(a), M(b); d = nb - na
    put(MUS, (natal_section if kind.startswith('n_') else section)(kind, d, bpm)[:, :int((d + (2.0 if kind in ('sad', 'sadlp', 'drone', 'n_tender', 'n_finale', 'n_cozy', 'n_wonder', 'n_magic') else .4)) * SR)], na, .8, rev=.25)
for kind, a, b in TL.get('amb', []):
    na, nb = M(a), M(b); d = nb - na; s = natal_amb(kind, d); fl = int(.25 * SR); s[:fl] *= np.linspace(0, 1, fl); s[-fl:] *= np.linspace(1, 0, fl)
    put(AMB, s, na, .45 if kind != 'crowd_stadium' else .6)

SFXF = {'impact_big': (impact_big, 1.0, .35), 'impact': (impact, .8, .25), 'slam': (slam, .7, .2), 'shockwave': (shockwave, .7, .3), 'sub_drop': (sub_drop, .8, .1),
        'braam': (lambda: braam(55, 2.8), .55, .3), 'braam_low': (lambda: braam(41, 2.4), .5, .3), 'electric': (electric, .4, .15), 'spark': (spark, .5, .15),
        'shatter': (shatter, .6, .3), 'eco_ding': (eco_ding, .55, .35), 'notif': (notif, .5, .05), 'notif_burst': (notif_burst, .5, .1), 'camera': (camera, .45, .1),
        'pop': (pop, .45, .1), 'name_fly': (name_fly, .5, .3), 'lift': (lift, .5, .2), 'heartbeat': (heartbeat, .9, .1), 'thunder': (thunder, .8, .2),
        'riser_short': (lambda: riser(.9), .5, .2), 'riser_long': (lambda: riser(2.8), .55, .25), 'reverse': (reverse, .5, .2), 'sting_sad': (sting_sad, .55, .4),
        'stinger': (stinger, .5, .2), 'footsteps': (footsteps, .5, .1), 'bump': (bump, .7, .1), 'lockers': (lockers, .55, .2), 'beam': (beam, .55, .35),
        'power_hum': (power_hum, .6, .1), 'power_hum_short': (lambda: power_hum(2.0), .4, .1), 'drone_dark': (drone_dark, .5, .3), 'wind': (wind, .5, .1),
        'wind_soft': (lambda: wind(3.0), .3, .1), 'fly_by': (fly_by, .6, .2), 'fade_shimmer': (fade_shimmer, .4, .4), 'zoom_out': (zoom_out, .55, .2),
        'glitch': (glitch_fx, .45, .05), 'glitch_small': (lambda: glitch_fx(.15), .3, .05), 'whoosh': (whoosh, .55, .15), 'whoosh_soft': (lambda: whoosh(.7, 200, 1500), .35, .15),
        'crowd_laugh': (laugh, .55, .25), 'crowd_gasp': (gasp, .6, .25), 'choir_swell': (lambda: choir([note(57), note(61), note(64), note(69)], 3.0, 'a', 1.2), .5, .4)}
SFXF.update(NATAL_SFX)
SFXF.update(TEEN_SFX)
duck = np.ones(N)
for name, t in TL['sfx']:
    nt = M(t)
    if name.startswith('chant:'):
        nm = name.split(':')[1]; d = {'LEO': 3.2, 'ZERO': 3.3, 'BRENO': 3.2, 'AUREA': 2.4}[nm]
        put(FX, chant(nm, d, .6 if nm == 'AUREA' else .5), nt, .55, 0, .3); continue
    if name == 'tapestop':
        i = int(nt * SR); n = int(.35 * SR); seg = MUS[:, i:i + n * 2].copy(); sp = np.cumsum(np.linspace(1, 0, n)); idx = np.clip(sp.astype(int), 0, seg.shape[1] - 1)
        MUS[:, i:i + n] = seg[:, idx] * np.linspace(1, .2, n); MUS[:, i + n:i + n * 3] = 0; continue
    if name in ('glitch', 'glitch_small'):
        i = int(nt * SR); c = int(.06 * SR); ch = MUS[:, i:i + c].copy()
        for k in range(1, 5 if name == 'glitch' else 3): MUS[:, i + k * c:i + (k + 1) * c] = ch
    if name not in SFXF: print('sem som:', name); continue
    fn, g, rv = SFXF[name]; s = fn()
    pan = float(rng.uniform(-.25, .25)) if s.ndim == 1 else 0
    put(FX, s, nt, g, pan, rv)
    if name in ('impact_big', 'braam', 'shockwave'):
        i = int(nt * SR); n = int(.6 * SR); duck[i:i + n] = np.minimum(duck[i:i + n], .45 + .55 * np.linspace(0, 1, n)[:len(duck[i:i + n])])
MUS *= duck

# voz
vp = sys.argv[1] if len(sys.argv) > 1 else None
VO = np.zeros((2, N))
if vp and SY:
    with wave.open(vp) as w: v = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
    v = v / np.abs(v).max() * .95; venv = np.zeros(N)
    for s0, f0, n0 in SY['voice']:
        a0, b0 = int(max(0, s0 - .05) * SR), int((f0 + .2) * SR); seg = v[a0:b0].copy(); fl = int(.03 * SR); seg[:fl] *= np.linspace(0, 1, fl); seg[-fl:] *= np.linspace(1, 0, fl)
        put(VO, seg, max(0, n0 - .05), 1.0, 0, .08); i = int(max(0, n0 - .1) * SR); venv[i:i + len(seg) + int(.2 * SR)] = 1
    venv = fftconvolve(venv, np.ones(int(.15 * SR)) / int(.15 * SR), 'same'); g = 1 - .5 * venv; MUS *= g; AMB *= g; FX *= (1 - .2 * venv)

# reverb
ir_t = tt(2.4); IR = np.vstack([noise(2.4) * np.exp(-ir_t * 2.6), noise(2.4) * np.exp(-ir_t * 2.6)]); IR[:, :int(.01 * SR)] = 0; IR /= np.abs(IR).sum(axis=1, keepdims=True) ** .5 * 4
WET = np.vstack([fftconvolve(lp(REV[c], 6000), IR[c])[:N] for c in range(2)])
OUT = MUS * .75 + FX * 1.0 + AMB * .7 + WET * .9 + VO * 1.25
OUT = np.tanh(OUT * 1.15); OUT /= np.abs(OUT).max() / .93
OUT = OUT[:, :int(DUR * SR)]
fade = int(.02 * SR); OUT[:, -fade:] *= np.linspace(1, 0, fade)
st = (OUT.T * 32767).astype(np.int16)
with wave.open(os.environ.get('AUDIO_OUT', os.path.join(D, 'audio_eco.wav')), 'w') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes())
print('ok', DUR)
