#!/usr/bin/env python3
"""Swap new character lines (e.g. Ryan from Qwen3-TTS) into The Hired Killer and rebuild its audio,
keeping the original synthesized Foley (re-timed to the new voice).

Usage (from the repo root):
  python3 tools/hired-killer/build_audio.py --voices tools/hired-killer/ryan --label "Qwen3-TTS · Ryan" --code RYAN
  python3 tools/hired-killer/build_audio.py --voices DIR --dry-run      # only report what would change

Voice files: <Role>-p<page>-<line>.wav|mp3|flac, for example Sayed-p04-02.wav or OfficerKarim-p02-02.wav
  Role = the paragraph's role label without spaces; page 01-15; line = paragraph number on that page (1-based).
  The text spoken must be exactly the paragraph text (see RYAN-LINES.md).
Needs: python3, numpy, scipy, soundfile, ffmpeg.
"""
import argparse, json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
BOOK = os.path.join(ROOT, 'learn-through-books', 'horror', 'hired-killer')
sys.path.insert(0, HERE)
import sfx as S
from score import SC
SR = 24000

def load_book():
    src = open(os.path.join(BOOK, 'story-data.js'), encoding='utf8').read()
    m = re.match(r'\s*window\.ATLAS\s*=\s*(\{.*\})\s*;\s*$', src, re.S)
    if not m: sys.exit('story-data.js: unexpected format')
    return json.loads(m.group(1))

def save_book(book):
    open(os.path.join(BOOK, 'story-data.js'), 'w', encoding='utf8').write(
        'window.ATLAS = ' + json.dumps(book, ensure_ascii=False, separators=(',', ':')) + ';\n')

def decode(path):
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', path, '-ac', '1', '-ar', str(SR), t.name], check=True)
        a, _ = sf.read(t.name, dtype='float32')
    return a

def trim(a, db=-45):
    thr = 10 ** (db / 20) * max(1e-6, np.abs(a).max()); idx = np.where(np.abs(a) > thr)[0]
    return a if len(idx) == 0 else a[max(0, idx[0] - int(SR * .02)): idx[-1] + int(SR * .06)]

gap = lambda role: 0.75 if not role else 0.45

def segments(dry, page, audio):
    """Cut the current page voice track back into one clip per paragraph, using the stored cue times."""
    cues, dur = audio['cues'], audio['duration']; paras = page['paragraphs']; out = []
    for k, (start, _) in enumerate(cues):
        end = (cues[k + 1][0] if k + 1 < len(cues) else dur - 1.0) - gap(paras[k]['role'])
        out.append(dry[int(start * SR): int(end * SR)])
    return out

def score(n, page, starts, ends, D):
    S.rng = np.random.default_rng(1000 + n)   # same sounds every rebuild of this page
    paras = page['paragraphs']
    def kt(kw):
        for k, p in enumerate(paras):
            j = p['text'].find(kw)
            if j >= 0:
                e = ends[k]; return starts[k] + (e - starts[k]) * j / max(1, len(p['text']))
        sys.exit(f'page {n}: Foley keyword not found in text: {kw}')
    buf = np.zeros((int(D * SR), 2), np.float32)
    def place(x, at, g, pan):
        i = int(at * SR)
        if i >= len(buf): return
        x = x[:len(buf) - i] * g; l = np.sqrt((1 - pan) / 2); r = np.sqrt((1 + pan) / 2)
        buf[i:i + len(x), 0] += x * l * 1.41; buf[i:i + len(x), 1] += x * r * 1.41
    for fn, a, b, g in SC[n]['beds']:
        s = kt(a) if a else 0; e = kt(b) if b else D
        place(getattr(S, fn)(max(1.0, e - s)), s, g, 0)
    for kw, fn, g, rep, iv, pan in SC[n]['ev']:
        if not rep: kt(kw); continue
        at = kt(kw)
        for r in range(rep): place(getattr(S, fn)(), at + r * iv, g * (0.92 ** r), pan)
    pk = np.abs(buf).max()
    if pk > 0.7: buf *= 0.7 / pk
    return buf

def enc(arr, path, rate, ch):
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        sf.write(t.name, arr, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t.name, '-ac', str(ch), '-b:a', rate, path], check=True)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--voices', required=True, help='folder with <Role>-pNN-LL.wav files')
    ap.add_argument('--label', default='Qwen3-TTS · Ryan', help='voice name shown in the cast list')
    ap.add_argument('--code', default='RYAN', help='voice code stored on replaced paragraphs')
    ap.add_argument('--dry-run', action='store_true')
    o = ap.parse_args()
    book = load_book(); pages = book['pages']; files = {}
    for f in sorted(os.listdir(o.voices)):
        m = re.match(r'^([A-Za-z]+)-p(\d\d)-(\d\d)\.(wav|mp3|flac|ogg)$', f)
        if not m: print('skip (name):', f); continue
        role, n, k = m.group(1), int(m.group(2)), int(m.group(3)) - 1
        if not 1 <= n <= len(pages) or not 0 <= k < len(pages[n - 1]['paragraphs']): sys.exit(f'{f}: no such page/line')
        p = pages[n - 1]['paragraphs'][k]
        if p['role'].replace(' ', '') != role: sys.exit(f'{f}: line {k+1} on page {n} belongs to "{p["role"] or "narrator"}", not {role}')
        files.setdefault(n, {})[k] = os.path.join(o.voices, f)
    if not files: sys.exit('no voice files found')
    print('pages to rebuild:', {n: sorted(k + 1 for k in v) for n, v in files.items()})
    if o.dry_run: return
    roles = set()
    for n, repl in sorted(files.items()):
        page, audio = pages[n - 1], book['audioPages'][str(n)]
        dry = decode(os.path.join(BOOK, audio['dry'])); segs = segments(dry, page, audio)
        peak = np.median([np.abs(s).max() for s in segs if len(s)]) or 0.85
        for k, path in repl.items():
            a = trim(decode(path)); segs[k] = (a / max(1e-6, np.abs(a).max()) * peak).astype(np.float32)
            page['paragraphs'][k]['voice'] = o.code; roles.add(page['paragraphs'][k]['role'])
        out = [np.zeros(int(SR * .5), np.float32)]; t = .5; cues = []; starts = []; ends = []
        for k, s in enumerate(segs):
            cues.append([round(t, 3), page['paragraphs'][k]['text']]); starts.append(t); out.append(s); t += len(s) / SR; ends.append(t)
            g = gap(page['paragraphs'][k]['role']); out.append(np.zeros(int(SR * g), np.float32)); t += g
        out.append(np.zeros(SR, np.float32)); voice = np.concatenate(out); D = len(voice) / SR
        fx = score(n, page, starts, ends, D)
        mix = np.stack([voice, voice], 1) * 0.95 + fx * 0.6; mix /= max(1.0, np.abs(mix).max() / 0.97)
        enc(voice, os.path.join(BOOK, audio['dry']), '64k', 1)
        enc(mix, os.path.join(BOOK, audio['mixed']), '96k', 2)
        enc(fx, os.path.join(BOOK, audio['effects']), '64k', 2)
        enc(fx, os.path.join(BOOK, 'audio', f'fx-{n:02d}.mp3'), '64k', 2)
        audio['cues'] = cues; audio['duration'] = round(D, 3)
        print(f'page {n}: rebuilt, {len(repl)} line(s) replaced, {D:.1f}s')
    for c in book.get('cast', []):
        if c[1] in roles: c[2] = o.label
    if o.label not in ' '.join(book.get('credits', [])):
        book.setdefault('credits', []).append(f'صوت إضافي: {o.label} (Qwen3-TTS-12Hz-1.7B-CustomVoice، Apache 2.0). المؤثرات الأصلية محفوظة ومتزامنة مع الصوت الجديد.')
    save_book(book)
    v = 'hk-' + o.code.lower() + str(len(files))
    for f in ('index.html', 'case.html'):
        p = os.path.join(BOOK, f); s = open(p, encoding='utf8').read()
        s = re.sub(r'story-data\.js\?v=[^"]*', 'story-data.js?v=' + v, s); open(p, 'w', encoding='utf8').write(s)
    print('done. story-data.js updated; check the cast list and listen to the rebuilt pages before publishing.')

if __name__ == '__main__':
    main()
