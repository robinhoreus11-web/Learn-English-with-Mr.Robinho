#!/usr/bin/env python3
"""Build The Djinn of Al Shawamekh Hotel: assemble voice clips into pages, score the synthesized Foley,
and write audio + story-data.js for the Atlas-style reader.
  python3 tools/hotel-djinn/build.py --clips DIR --story DIR   (story DIR holds s1.py s2.py s3.py)"""
import argparse, json, os, subprocess, sys, tempfile
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
BOOK = os.path.join(HERE, '..', '..', 'learn-through-books', 'horror', 'shawamekh')
sys.path.insert(0, HERE)
import sfx2 as F
from sfx2 import S
import real_fx; real_fx.patch(F, S)  # real recorded sounds replace the synthesized ones
from djinn_score import SC
SR = 24000
L = {'Moataz': ('Moataz', 'معتز', 'মোতাজ', 'मोताज़'), 'Rubel': ('Rubel', 'روبل', 'রুবেল', 'रुबेल'), 'Mahdi': ('Mahdi', 'مهدي', 'মাহদি', 'महदी'),
     'Shanto': ('Shanto', 'شانتو', 'শান্তো', 'शांतो'), 'Djinn': ('The old man', 'العجوز', 'বুড়ো', 'बूढ़ा'),
     'Wife': ('The mother', 'الأم', 'মা', 'माँ'), 'Husband': ('Hamad', 'حمد', 'হামাদ', 'हमद'), 'Noor': ('Noor', 'نور', 'নূর', 'नूर'),
     'Guest': ('The guest', 'الزبون', 'অতিথি', 'मेहमान'), 'Nasser': ('Nasser', 'ناصر', 'নাসের', 'नासिर'), 'Huda': ('Huda', 'هدى', 'হুদা', 'हुदा')}
VO = {'NARRATOR': 'NICOLE', 'Moataz': 'RYAN', 'Rubel': 'AIDEN', 'Nasser': 'AIDEN', 'Djinn': 'VILLAIN', 'Mahdi': 'DEEP', 'Guest': 'DEEP',
      'Shanto': 'SANTA', 'Husband': 'SANTA', 'Wife': 'ARAB', 'Noor': 'NIGHT', 'Huda': 'WARM'}
gap = lambda role: .75 if role == 'NARRATOR' else .45

def fn(name):
    return getattr(S, name[2:]) if name.startswith('S.') else getattr(F, name)

def load(p):
    a, sr = sf.read(p, dtype='float32'); a = a if a.ndim == 1 else a.mean(1)
    if sr != SR:
        from scipy.signal import resample_poly; a = resample_poly(a, SR, sr).astype('float32')
    thr = .02 * np.abs(a).max(); idx = np.where(np.abs(a) > thr)[0]
    a = a[max(0, idx[0] - 480): idx[-1] + 1440] if len(idx) else a
    return a / max(1e-6, np.abs(a).max()) * .85

def enc(arr, path, rate, ch):
    with tempfile.NamedTemporaryFile(suffix='.wav') as t:
        sf.write(t.name, arr, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', t.name, '-ac', str(ch), '-b:a', rate, path], check=True)

def score(n, paras, starts, ends, D):
    S.rng = np.random.default_rng(2000 + n)
    def kt(kw):
        for k, (role, en, *_) in enumerate(paras):
            j = en.find(kw)
            if j >= 0: return starts[k] + (ends[k] - starts[k]) * j / max(1, len(en))
        sys.exit(f'page {n}: keyword not found: {kw}')
    buf = np.zeros((int(D * SR), 2), np.float32)
    def place(x, at, g, pan):
        i = max(0, int(at * SR))
        if i >= len(buf): return
        x = x[:len(buf) - i] * g; l = np.sqrt((1 - pan) / 2); r = np.sqrt((1 + pan) / 2)
        buf[i:i + len(x), 0] += x * l * 1.41; buf[i:i + len(x), 1] += x * r * 1.41
    for f, a, b, g in SC[n]['beds']:
        s = kt(a) if a else 0; e = kt(b) if b else D; d = max(1.0, e - s)
        try: x = fn(f)(d)
        except TypeError: x = np.tile(fn(f)(), int(d // 3) + 1)[:int(d * SR)]
        place(x, s, g, 0)
    for kw, f, g, rep, iv, p0, p1, off in SC[n]['ev']:
        at = kt(kw) + off
        for r in range(rep):
            pan = p0 + (p1 - p0) * (r / max(1, rep - 1)); place(fn(f)(), at + r * iv, g * (0.95 ** r), pan)
    pk = np.abs(buf).max()
    if pk > .8: buf *= .8 / pk
    return buf

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--clips', required=True); ap.add_argument('--story', required=True); ap.add_argument('--pages', default='')
    o = ap.parse_args(); sys.path.insert(0, o.story)
    from s1 import PAGES as A; from s2 import PAGES as B; from s3 import PAGES as C
    PAGES = A + B + C; os.makedirs(os.path.join(BOOK, 'audio'), exist_ok=True)
    only = set(map(int, o.pages.split(','))) if o.pages else None
    data_path = os.path.join(BOOK, 'audio-index.json')
    audio = json.load(open(data_path)) if os.path.exists(data_path) else {}
    for n, p in enumerate(PAGES, 1):
        if only and n not in only: continue
        out = [np.zeros(int(SR * .6), np.float32)]; t = .6; cues = []; starts = []; ends = []
        for k, (role, en, *_) in enumerate(p['paras']):
            a = load(os.path.join(o.clips, f'p{n:02d}-{k+1:02d}.wav')); cues.append([round(t, 3), en]); starts.append(t)
            out.append(a); t += len(a) / SR; ends.append(t); g = gap(role); out.append(np.zeros(int(SR * g), np.float32)); t += g
        tail = 7.5 if n == len(PAGES) else 1.2
        out.append(np.zeros(int(SR * tail), np.float32)); voice = np.concatenate(out); D = len(voice) / SR
        fx = score(n, p['paras'], starts, ends, D)
        NV = len(voice); fx = fx[:NV] if len(fx) >= NV else np.concatenate([fx, np.zeros((NV - len(fx),) + fx.shape[1:], fx.dtype)])
        mix = np.stack([voice, voice], 1) * .95 + fx * .7; mix /= max(1.0, np.abs(mix).max() / .97)
        b = f'audio/page-{n:02d}'
        enc(voice, os.path.join(BOOK, b + '-dry.mp3'), '64k', 1); enc(mix, os.path.join(BOOK, b + '-cinema.mp3'), '96k', 2)
        enc(fx, os.path.join(BOOK, b + '-effects.mp3'), '64k', 2); enc(fx, os.path.join(BOOK, f'audio/fx-{n:02d}.mp3'), '64k', 2)
        audio[str(n)] = {'dry': b + '-dry.mp3', 'mixed': b + '-cinema.mp3', 'duration': round(D, 3), 'cues': cues, 'effects': b + '-effects.mp3', 'maxGain': 2}
        print(f'page {n}: {D:.1f}s, {sum(e[3] for e in SC[n]["ev"])} effects', flush=True)
    json.dump(audio, open(data_path, 'w'))
    pages = []
    for p in PAGES:
        paras = []; tr = {'en': [], 'ar': [], 'bn': [], 'hi': []}
        for role, en, ar, bn, hi in p['paras']:
            lab = L.get(role); paras.append({'role': lab[0] if lab else '', 'voice': VO[role], 'text': en}); tr['en'].append(en)
            for i, (lang, x) in enumerate((('ar', ar), ('bn', bn), ('hi', hi)), 1): tr[lang].append((lab[i] + ': ' if lab else '') + x)
        T = {k: '\n\n'.join(v) for k, v in tr.items()}
        pages.append({'title': p['title'], 'ar': p['ar'], 'phrase': p['phrase'], 'gloss': p['gloss'], 'paragraphs': paras, 'translation': T['ar'],
                      'translations': {'hi': T['hi'], 'bn': T['bn'], 'ar': T['ar'], 'en': T['en']}})
    cast = [["معتز", "Moataz", "Qwen3-TTS · Ryan", "مدير الفندق وقتها، وصاحبه النهارده"], ["روبل", "Rubel", "Qwen3-TTS · Aiden", "زميل معتز في الاستقبال"],
            ["مهدي", "Mahdi", "الحكّاء العميق", "عامل النظافة اللي طلع السطح"], ["شانتو", "Shanto", "Kokoro · Santa", "عامل النظافة التاني"],
            ["العجوز", "The old man", "الشرير الخشن", "الجن اللي بيمشي بعكّاز"], ["الأم القطرية", "The mother", "عربية بتتكلم إنجليزي", "ضيفة شقة ١٠١"],
            ["نور", "Noor", "راوية الليل", "بنتها المراهقة"], ["حمد", "Hamad", "Kokoro · Santa", "الأب القطري"], ["الزبون", "The guest", "الحكّاء العميق", "ضيف غرفة رقم ١"],
            ["ناصر", "Nasser", "Qwen3-TTS · Aiden", "ظابط الشرطة في شقة ٢٠٧"], ["هدى", "Huda", "دافية وخايفة", "مرات ناصر"]]
    book = {'title': 'The Djinn of Al Shawamekh Hotel', 'titleAr': 'جني فندق الشوامخ', 'level': 'B1–B2', 'pages': pages, 'cast': cast,
            'credits': ['قصة حقيقية من حياة معتز · Mr. Robinho، صاحب فندق الشوامخ، اتحكت بإذن كل اللي فيها.',
                        'الأصوات: الأصوات الأساسية لـ Mr. Robinho (Kokoro-82M وQwen3-TTS، رخصة Apache 2.0)، اتولّدت محليًا. المؤثرات: تصميم صوتي أصلي اتعمل بالكود، من غير تسجيلات منقولة.',
                        'التلاوة والقرآن مذكورين في القصة بس، ومش متسجّلين في الصوت.'],
            'castDemo': False, 'foleyCueCount': len(pages), 'audioPages': audio, 'narratorLabel': 'نيكول للراوية • رايان لمعتز • الشرير الخشن للجن',
            'hook': 'الساعة اتنين ونص بالليل، زبون طلب ميكروويف من السطح. ومهدي طلع لوحده.'}
    open(os.path.join(BOOK, 'story-data.js'), 'w', encoding='utf8').write('window.ATLAS = ' + json.dumps(book, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print('story-data.js written')

if __name__ == '__main__':
    main()
