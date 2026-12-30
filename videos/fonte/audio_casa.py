# Efeitos sonoros de "A Casa do Fim da Rua" (sem música), gerados por código.
# Uso: TLFILE=t_casa1.json AUDIO_OUT=saida.wav python3 audio_casa.py
import os, json, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
rng = np.random.default_rng(7)
TL = json.load(open(os.environ.get('TLFILE', 't_casa1.json')))
DUR = TL['sync']['duration'] if TL.get('sync') else TL['duration']

def M(t):  # tempo original -> tempo sincronizado com a voz
    if not TL.get('sync'): return t
    A = TL['sync']['anchors']
    for (o0, n0), (o1, n1) in zip(A, A[1:]):
        if t <= o1: return n0 + (n1 - n0) * (t - o0) / max(1e-6, o1 - o0)
    return A[-1][1]

tt = lambda d: np.arange(int(d * SR)) / SR
noise = lambda d: rng.standard_normal(int(d * SR))
def filt(x, kind, f, order=4):
    f = np.atleast_1d(f) / (SR / 2); f = np.clip(f, 1e-4, .999)
    return sosfilt(butter(order, f if len(f) > 1 else f[0], kind, output='sos'), x)
lp = lambda x, f: filt(x, 'low', f); hp = lambda x, f: filt(x, 'high', f); bp = lambda x, a, b: filt(x, 'band', [a, b], 2)
env = lambda d, a, r: np.minimum(1, tt(d) / max(a, 1e-4)) * np.exp(-tt(d) / r)
def fade(x, a=.02, b=.05):
    n = len(x); ia, ib = int(a * SR), int(b * SR); g = np.ones(n)
    if ia: g[:ia] = np.linspace(0, 1, ia)
    if ib: g[-ib:] *= np.linspace(1, 0, ib)
    return x * g

# ---------------- efeitos ----------------
def knock():  # batida seca em madeira, com corpo grave e eco do cômodo
    t = tt(.5); body = np.sin(2 * np.pi * 95 * t) * np.exp(-t * 28) + .5 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 40)
    click = bp(noise(.5), 800, 3500) * np.exp(-t * 90)
    s = body * .9 + click * .6
    return fftconvolve(s, room_ir(.5), 'full')[:len(s) + int(.3 * SR)] * .9
def room_ir(d):
    t = tt(d); return noise(d) * np.exp(-t * 14) * .25 + np.r_[1, np.zeros(len(t) - 1)]
def drone():
    t = tt(6); s = (np.sin(2 * np.pi * 41 * t) + .6 * np.sin(2 * np.pi * 61.5 * t + np.sin(2 * np.pi * .3 * t)) + .3 * lp(noise(6), 120) * 3)
    return fade(s * .45, 1.5, 2)
def sub_hit():
    t = tt(3); return np.sin(2 * np.pi * (55 * np.exp(-t * .8)) * t) * np.exp(-t * 1.2) * 1.0 + lp(noise(3), 200) * np.exp(-t * 3) * .5
def sting_low():
    t = tt(3); s = sum(np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) for f in (73, 77.8, 110, 116.5)) / 3
    s += bp(noise(3), 2000, 6000) * .08 * np.sin(np.pi * t / 3)
    return fade(s * np.minimum(1, t / .05) * np.exp(-t * .9) * .6, .01, .5)
def heartbeat():
    s = np.zeros(int(1.0 * SR))
    for o, a in ((0, 1), (.28, .7)):
        t = tt(.25); b = np.sin(2 * np.pi * 52 * t) * np.exp(-t * 22) * a; i = int(o * SR); s[i:i + len(b)] += b
    return lp(s, 300) * 1.2
def clock_tick():
    s = np.zeros(int(4 * SR))
    for k in range(8):
        t = tt(.04); c = bp(noise(.04), 2500, 6000) * np.exp(-t * 200) * (.35 if k % 2 else .25); i = int(k * .5 * SR); s[i:i + len(c)] += c
    return s
def digital_beep():
    t = tt(.5); g = ((t % .12) < .07).astype(float) * (t < .36)
    return np.sin(2 * np.pi * 2000 * t) * g * .18
def wind(d=5):
    t = tt(d); s = bp(noise(d), 250, 900) * (0.6 + .4 * np.sin(2 * np.pi * .25 * t)) + bp(noise(d), 900, 2000) * .2 * (1 + np.sin(2 * np.pi * .13 * t))
    return fade(s * .5, 1, 1.5)
def streetlight_buzz():
    t = tt(3); g = (np.sin(2 * np.pi * 7 * t) > -.3).astype(float); return fade((np.sign(np.sin(2 * np.pi * 120 * t)) * .05 + np.sin(2 * np.pi * 240 * t) * .04) * g, .1, .5)
def crow():
    s = np.zeros(int(1.6 * SR))
    for k in range(2):
        t = tt(.35); f = 520 - 150 * t / .35; c = bp(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) + noise(.35) * .5, 400, 2500) * np.sin(np.pi * t / .35) ** .6 * .15
        i = int(k * .55 * SR); s[i:i + len(c)] += c
    return fftconvolve(s, room_ir(1.2) * .5, 'full')[:len(s)]
def creak(d=1.0, f0=180, f1=260, rough=1.0):
    t = tt(d); f = f0 + (f1 - f0) * (t / d) + 20 * np.sin(2 * np.pi * 3 * t); ph = np.cumsum(f) / SR
    pulses = (np.sin(2 * np.pi * ph) > .92).astype(float); s = bp(pulses + noise(d) * .05, 300, 3000) * rough
    return fade(s * .5, .05, .2)
wind_in = lambda: wind(4) * .35
sign_creak = lambda: creak(1.2, 90, 140) * .8
floor_creak = lambda: creak(.8, 70, 120) * 1.1
door_creak_long = lambda: creak(3.2, 60, 200, 1.3)
def curtain():
    t = tt(1.0); return bp(noise(1), 1500, 6000) * np.sin(np.pi * t) ** 2 * .25
def footsteps_slow():
    s = np.zeros(int(2.6 * SR))
    for k in range(4):
        t = tt(.2); b = lp(noise(.2), 400) * np.exp(-t * 30) * .7 + bp(noise(.2), 1500, 4000) * np.exp(-t * 60) * .15; i = int(k * .62 * SR); s[i:i + len(b)] += b
    return s
def box_drop():
    t = tt(.6); return lp(noise(.6), 350) * np.exp(-t * 14) * .9 + bp(noise(.6), 600, 2000) * np.exp(-t * 25) * .3
def cloth():
    t = tt(.9); return bp(noise(.9), 800, 5000) * np.sin(np.pi * t / .9) ** 3 * .2
def sigh():
    t = tt(1.2); return bp(noise(1.2), 300, 1800) * np.sin(np.pi * t / 1.2) ** 2 * .22
def breath():
    s = np.zeros(int(1.6 * SR))
    for k, a in ((0, .25), (.7, .3)):
        t = tt(.5); b = bp(noise(.5), 500, 2500) * np.sin(np.pi * t / .5) ** 2 * a; i = int(k * SR); s[i:i + len(b)] += b
    return s
def dust_fall():
    t = tt(1.5); g = (rng.random(len(t)) < .004).astype(float); return hp(fftconvolve(g, np.exp(-tt(.01) * 600), 'same'), 3000) * np.exp(-t * 1.5) * .5
def drip():
    t = tt(.3); f = 900 + 1200 * np.exp(-t * 40); return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 25) * .2
def wall_breath():
    t = tt(1.8); return lp(noise(1.8), 220) * np.sin(np.pi * t / 1.8) ** 2 * .9 + np.sin(2 * np.pi * 38 * t) * np.sin(np.pi * t / 1.8) * .3
def flashlight():
    t = tt(.15); return bp(noise(.15), 2000, 7000) * np.exp(-t * 80) * .5
def board_pry():
    return creak(1.1, 120, 220, 1.4) + np.r_[np.zeros(int(.9 * SR)), box_drop()[:int(.4 * SR)] * .5][:int(1.1 * SR)]
def book_thump():
    t = tt(.4); return lp(noise(.4), 250) * np.exp(-t * 20) * .7
def page_turn():
    t = tt(.5); return bp(noise(.5), 1500, 7000) * np.sin(np.pi * t / .5) ** 2 * .3 * (1 + .5 * np.sin(2 * np.pi * 25 * t))
def pencil_scratch(d=2.0):
    t = tt(d); g = (np.sin(2 * np.pi * 3.5 * t) > 0).astype(float); return bp(noise(d), 2500, 7000) * g * .12
scratch_fast = lambda: pencil_scratch(2.4) * 1.4
def music_box_wrong():  # caixinha de música desafinada e lenta (lembrança)
    notes = [76, 74, 71, 72, 69, 68]; s = np.zeros(int(2.6 * SR))
    for k, n in enumerate(notes):
        f = 440 * 2 ** ((n - 69) / 12) * (1 - .015 * k); t = tt(1.2); b = (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2 * f * t)) * np.exp(-t * 4) * .12; i = int(k * .38 * SR); s[i:i + len(b)] += b[:len(s) - i]
    return s
def wet_breath():  # respiração molhada e rouca, grave
    t = tt(1.6); s = bp(noise(1.6), 120, 900) * (np.sin(np.pi * t / 1.6) ** 1.5) * (1 + .8 * np.sin(2 * np.pi * 31 * t)) * .7
    s += bp(noise(1.6), 1500, 4000) * (rng.random(len(t)) < .01) * 2 * np.sin(np.pi * t / 1.6)
    return s
def shriek():  # guincho distorcido, curto
    t = tt(1.1); f = 900 + 500 * np.sin(2 * np.pi * 7 * t) + 300 * t; s = np.tanh(np.sin(2 * np.pi * np.cumsum(f) / SR) * 4) * .25 + bp(noise(1.1), 1500, 6000) * .35
    return fade(s * np.exp(-t * 1.8), .02, .3)
SFX = {k: v for k, v in globals().items() if callable(v) and k in [x[0] for x in TL['sfx']]}

# ---------------- ambientes ----------------
def amb(kind, d):
    t = tt(d)
    if kind == 'night_room': s = lp(noise(d), 180) * .12 + bp(noise(d), 3000, 6000) * .006 + np.sin(2 * np.pi * 50 * t) * .006
    elif kind == 'wind_out': s = wind(d) * .7 + bp(noise(d), 4000, 8000) * .01
    elif kind == 'house': s = lp(noise(d), 150) * .12 + bp(noise(d), 300, 700) * .03 * (1 + np.sin(2 * np.pi * .2 * t))
    elif kind == 'closet': s = lp(noise(d), 120) * .16
    else: s = np.zeros(len(t))
    return fade(s, .4, .4)

N = int(DUR * SR) + SR
FX = np.zeros(N); AMB = np.zeros(N)
def put(buf, x, t, g=1.0):
    i = int(t * SR); x = x[:max(0, N - i)]; buf[i:i + len(x)] += x * g
for k, a, b in TL.get('amb', []):
    a, b = M(a), M(b); put(AMB, amb(k, b - a + .4), a)
missing = set()
for k, t0 in TL['sfx']:
    f = globals().get(k)
    if not callable(f): missing.add(k); continue
    put(FX, f(), M(t0))
if missing: print('sem som:', missing)
mix = FX * .9 + AMB * 3.2
voice = os.environ.get('VOICE')
if voice:
    import subprocess
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', voice, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True).stdout
    V = np.frombuffer(raw, np.float32).astype(float)[:N]; V = np.pad(V, (0, N - len(V)))
    venv = fftconvolve(np.abs(V), np.ones(int(.2 * SR)) / int(.2 * SR), 'same'); duck = 1 - .45 * np.clip(venv / (venv.max() * .3 + 1e-9), 0, 1)
    mix = mix * duck * .55 + V * 1.0
mix = mix[:int(DUR * SR)]
mix = np.tanh(mix / (np.abs(mix).max() + 1e-9) * 1.4) * .9
st = np.stack([mix, mix], 1)
w = wave.open(os.environ.get('AUDIO_OUT', 'casa.wav'), 'w'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st * 32767).astype(np.int16).tobytes()); w.close()
print('ok', round(DUR, 1))
