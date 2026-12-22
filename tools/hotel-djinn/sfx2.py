"""Extra synthesized Foley for The Djinn of Al Shawamekh Hotel (on top of tools/hired-killer/sfx.py).
Every sound is generated in code: no recordings."""
import os, sys
import numpy as np
sys.path.append(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'hired-killer'))
import sfx as S
from sfx import SR, t, noise, lp, hp, bp, env, norm, dec
from scipy.signal import fftconvolve

def rng(): return S.rng

def reverb(x, size=1.2, wet=0.35, damp=3000):
    n = int(SR * size); ir = rng().standard_normal(n).astype(np.float32) * np.exp(-np.arange(n) / (SR * size / 5)).astype(np.float32)
    ir = lp(ir, damp); y = fftconvolve(x, ir); y = np.pad(y, (0, max(0, len(x) + n - len(y))))[:len(x) + n].astype(np.float32) * 0.08
    out = np.zeros(len(x) + n, np.float32); out[:len(x)] += x * (1 - wet); out += y * wet / max(1e-6, np.abs(y).max()) * np.abs(x).max()
    return out

def glide(d, f0, f1, vib=0.0, vibf=6):
    tt = t(d); f = np.geomspace(f0, f1, len(tt)) * (1 + vib * np.sin(2 * np.pi * vibf * tt))
    return np.cumsum(f) / SR

def harmonic(ph, amps):
    return sum(a * np.sin(2 * np.pi * (k + 1) * ph) for k, a in enumerate(amps)).astype(np.float32)

def cat():                        # a long night yowl: "mrrraaaoow"
    d = rng().uniform(1.1, 1.8); tt = t(d)
    f = 380 + 320 * np.sin(np.pi * tt / d) ** 1.5 + 25 * np.sin(2 * np.pi * 7 * tt)
    ph = np.cumsum(f) / SR; y = harmonic(ph, [1, .7, .5, .35, .2, .12])
    y = bp(y, 500, 3500) + 0.05 * hp(noise(d), 3000)
    return norm(reverb(y * env(len(y), .08, .4), .6, .25), 0.6)

def cat_hiss():
    d = 0.9; y = hp(noise(d), 2500) * env(int(SR * d), .02, .5); return norm(y, 0.5)

def crow():                       # harsh "caw" x2-3
    out = []
    for _ in range(rng().integers(2, 4)):
        d = rng().uniform(.28, .4); tt = t(d)
        ph = np.cumsum(520 + 60 * np.sin(2 * np.pi * 11 * tt)) / SR
        buzz = np.sign(np.sin(2 * np.pi * ph)) * 0.5 + 0.4 * noise(d)
        y = bp(buzz, 900, 2600) * env(len(tt), .02, .12)
        out += [y, np.zeros(int(SR * rng().uniform(.12, .25)), np.float32)]
    return norm(reverb(np.concatenate(out), 1.5, .45, 2500), 0.6)

def scream(d=2.4, far=False):     # a woman's scream, synthesized (formants on a gliding source)
    tt = t(d); f = 650 + 350 * np.sin(np.pi * np.minimum(tt / d * 1.3, 1)) + 30 * np.sin(2 * np.pi * 6.5 * tt)
    ph = np.cumsum(f) / SR; src = harmonic(ph, [1, .8, .6, .5, .4, .3, .2, .15]) + 0.15 * noise(d)
    y = bp(src, 700, 1300) * 1.0 + bp(src, 2400, 3300) * .6 + bp(src, 3800, 4600) * .3
    y = y * env(len(y), .12, .9)
    if far: y = lp(y, 1800); y = reverb(y, 2.5, .7, 1500)
    else: y = reverb(y, 1.0, .3)
    return norm(y, 0.55 if far else 0.8)

def dog_howl():
    d = 3.0; ph = glide(d, 380, 520, .01, 5); y = harmonic(ph, [1, .5, .25]) * env(int(SR * d), .5, 1.5)
    return norm(reverb(lp(y, 1500), 2.5, .7, 1200), 0.35)

def whisper(d=2.0):
    y = np.zeros(int(SR * d), np.float32); i = 0
    while i < len(y) - 4000:
        n = int(SR * rng().uniform(.08, .22)); seg = bp(noise(n / SR), 1500, 5000); e = env(len(seg), .02, .05); m = min(len(seg), len(e), len(y) - i); y[i:i + m] += seg[:m] * e[:m] * rng().uniform(.4, 1); n = max(m, 1)
        i += n + int(SR * rng().uniform(.03, .15))
    return norm(reverb(y, 1.2, .5), 0.35)

def cane():                       # a wooden cane tapping concrete
    d = .25; y = np.sin(2 * np.pi * 900 * t(d)) * dec(d, .012) + .6 * np.sin(2 * np.pi * 2150 * t(d)) * dec(d, .008)
    y += .5 * hp(noise(d), 2000) * dec(d, .004); return norm(y, .8)

def step_slow():
    d = .4; y = lp(noise(d), 450) * dec(d, .05) + .7 * np.sin(2 * np.pi * 70 * t(d)) * dec(d, .06); return norm(y, .8)

def stair_step():
    return norm(reverb(S.softstep(), .9, .45, 2500), .7)

def clatter(n=6):                 # old junk falling: wood and metal
    d = 2.2; y = np.zeros(int(SR * d), np.float32)
    for _ in range(n):
        i = int(SR * rng().uniform(0, 1.4)); seg = S.clang(.25) if rng().random() < .4 else S.thud(.35)
        seg = seg[:len(y) - i] * rng().uniform(.3, 1); y[i:i + len(seg)] += seg
    return norm(reverb(y, 1.0, .35), .9)

def ding():
    d = 1.5; y = sum(a * np.sin(2 * np.pi * f * t(d)) * dec(d, .5) for f, a in ((2093, 1), (4186, .4), (5274, .2))); return norm(y, .5)

def shower(d=6):
    y = hp(noise(d), 1200) * .7 + bp(noise(d), 300, 1200) * .3
    for _ in range(int(d * 25)):
        i = rng().integers(0, len(y) - 300); y[i:i + 250] += np.sin(2 * np.pi * rng().uniform(1500, 3500) * t(250 / SR)) * dec(250 / SR, .004) * .5
    return norm(y * env(len(y), .3, .5), .45)

def drip():
    d = .35; tt = t(d); f = np.geomspace(1800, 700, len(tt)); y = np.sin(2 * np.pi * np.cumsum(f) / SR) * dec(d, .04)
    return norm(reverb(y, .8, .4), .55)

def breath(d=3.0):
    y = np.zeros(int(SR * d), np.float32); per = 1.5
    for k in range(int(d / per)):
        i = int(SR * k * per); seg = lp(noise(.9), 900); n = min(len(seg), len(y) - i); y[i:i + n] += seg[:n] * np.sin(np.linspace(0, np.pi, n)) ** 2
    return norm(y, .4)

def door_burst():
    y = S.slam(); y = np.concatenate([y, np.zeros(SR // 2, np.float32)])
    y[int(SR * .05):int(SR * .05) + int(SR * .4)] += .4 * bp(noise(.4), 1500, 4000) * dec(.4, .05)
    return norm(reverb(y, 1.0, .35), 1.0)

def blow():                       # a cane striking: crack + thud
    d = .5; y = .9 * hp(noise(d), 1500) * dec(d, .006) + S.thud(.5) * .8 + np.sin(2 * np.pi * 1100 * t(d)) * dec(d, .02) * .4
    return norm(y, 1.0)

def pots():
    d = 2.5; y = np.zeros(int(SR * d), np.float32)
    for _ in range(7):
        i = int(SR * rng().uniform(0, 1.6)); c = S.clang(.35); c = c[:len(y) - i] * rng().uniform(.4, 1); y[i:i + len(c)] += c
    return norm(reverb(y, 1.0, .3), .9)

def cupboard():
    return norm(S.thud(.4) + .3 * bp(noise(.4), 400, 1500)[:int(SR * .4)] * dec(.4, .03), .8)

def buzz(d=8):                    # fluorescent light hum with flicker
    tt = t(d); y = .6 * np.sin(2 * np.pi * 100 * tt) + .3 * np.sin(2 * np.pi * 200 * tt) + .1 * np.sign(np.sin(2 * np.pi * 300 * tt))
    fl = np.ones(len(tt), np.float32)
    for _ in range(int(d * .6)):
        i = rng().integers(0, len(tt) - 2000); fl[i:i + rng().integers(400, 2000)] *= .2
    return norm(y * fl * env(len(y), .5, .5), .2)

def ac(d=8):
    return norm(lp(noise(d), 350) * env(int(SR * d), 1, 1), .25)

def phone_muffled():
    return norm(lp(S.ring(), 900), .3)
