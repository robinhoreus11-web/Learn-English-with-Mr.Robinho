# Real recorded sound effects (CC0, from Freesound) that replace the synthesized ones.
# patch(F, S) swaps the effect functions the score calls, so the cue timing stays the same.
import os, subprocess, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.append(os.path.join(HERE, '..', 'hired-killer'))
import sfx as S0
SR = 24000
DIR = os.path.join(HERE, 'samples')
_cache = {}

def load(i):
    if i in _cache: return _cache[i]
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(DIR, f'{i}.mp3'), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(raw, np.float32).copy()
    m = np.where(np.abs(x) > .02 * np.abs(x).max())[0]
    if len(m): x = x[max(0, m[0] - int(.01 * SR)): m[-1] + int(.05 * SR)]
    x = (x / max(1e-6, np.abs(x).max()) * .9).astype(np.float32)
    _cache[i] = x
    return x

def fade(x, a=.008, b=.06):
    x = x.copy(); n = len(x)
    na = min(n, int(a * SR)); nb = min(n, int(b * SR))
    if na: x[:na] *= np.linspace(0, 1, na)
    if nb: x[-nb:] *= np.linspace(1, 0, nb)
    return x

def fit(x, d):
    n = int(d * SR)
    if len(x) >= n: return fade(x[:n])
    return fade(np.concatenate([x, np.zeros(n - len(x), np.float32)]))

def onsets(x, gap=.25, thr=.2):
    env = np.abs(x); k = int(.01 * SR)
    env = np.convolve(env, np.ones(k) / k, 'same')
    th = thr * env.max(); out = []; last = -1e9
    for i in np.where((env[1:-1] > th) & (env[1:-1] >= env[:-2]) & (env[1:-1] >= env[2:]))[0] + 1:
        if i - last >= gap * SR: out.append(int(i)); last = i
    return out

_pools = {}
def pool(ids, dur, pre=.02):
    key = (tuple(ids), dur)
    if key in _pools: return _pools[key]
    out = []
    for i in ids:
        x = load(i)
        for o in onsets(x):
            a = max(0, o - int(pre * SR)); seg = x[a:a + int(dur * SR)]
            if len(seg) >= int(dur * .8 * SR): out.append(fade(seg))
    _pools[key] = out
    return out

def pick(lst):
    return lst[int(S0.rng.integers(len(lst)))]

def whole(ids, seconds=None):
    x = load(ids[int(S0.rng.integers(len(ids)))])
    return fit(x, seconds) if seconds else fade(x)

# ---- the effects ----
def cat(): return whole([412017, 508686, 66518], 2.2)
def cat_hiss(): return whole([146963, 485952])
def crow(): return fit(load(pick([741366, 515290])), 2.6)
def scream(d=2.4, far=False):
    x = fit(load(pick([220814, 618193, 673306, 367679]))[:int(4.5 * SR)], min(d, 4.5))
    if far:
        x = S0.lp(x, 1500) * .45
    return x
def dog_howl(): return fit(load(pick([625499, 115357])), 3.6)
def stair_step(): return pick(pool([210573, 633131], .5))
def step_slow(): return pick(pool([784294, 633131], .6))
def cane(): return pick(pool([193873], .35))
def blow(): return pick(pool([193873, 256513], .4))
def clatter(n=6): return fit(load(209002), 3.0)
def pots(): return fit(load(209002), 3.0)
def cupboard(): return pick(pool([154847, 724124], 1.5))
def door_burst(): return fade(load(724124))
def drip(): return pick(pool([378858], .45))
def shower(d=6):
    x = load(881463); n = int(d * SR)
    st = int(S0.rng.integers(0, max(1, len(x) - n)))
    if len(x) < n: x = np.tile(x, n // len(x) + 1)
    return fade(x[st:st + n] if st + n <= len(x) else x[:n])
def buzz(d=8):
    x = load(125064); n = int(d * SR)
    return fade(np.tile(x, n // len(x) + 1)[:n]) * .6
def creak(d=1.6, base=38):
    return fit(load(pick([244425, 268574])), d)
def knock(d=.5, base=None):
    return pick(pool([256513, 193873], .3))

def patch(F, S):
    for name, fn in dict(cat=cat, cat_hiss=cat_hiss, crow=crow, scream=scream, dog_howl=dog_howl,
                         stair_step=stair_step, step_slow=step_slow, cane=cane, blow=blow,
                         clatter=clatter, pots=pots, cupboard=cupboard, door_burst=door_burst,
                         drip=drip, shower=shower, buzz=buzz).items():
        setattr(F, name, fn)
    setattr(S, 'creak', creak); setattr(S, 'knock', knock)
