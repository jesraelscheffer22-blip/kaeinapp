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

# ---------- build ----------
for kind, a, b, bpm in TL.get('score', []):
    na, nb = M(a), M(b); d = nb - na
    put(MUS, section(kind, d, bpm)[:, :int((d + (2.0 if kind in ('sad', 'sadlp', 'drone') else .4)) * SR)], na, .8, rev=.25)
for kind, a, b in TL.get('amb', []):
    na, nb = M(a), M(b); d = nb - na; s = amb(kind, d); fl = int(.25 * SR); s[:fl] *= np.linspace(0, 1, fl); s[-fl:] *= np.linspace(1, 0, fl)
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
    venv = np.convolve(venv, np.ones(int(.15 * SR)) / int(.15 * SR), 'same'); g = 1 - .5 * venv; MUS *= g; AMB *= g; FX *= (1 - .2 * venv)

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
