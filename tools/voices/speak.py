#!/usr/bin/env python3
"""Render lines with Mr. Robinho's approved voices (see voices.json).

One line:
  python3 tools/voices/speak.py --voice ryan --text "I heard three knocks." --out line.wav
A whole script (JSON list of {"voice": "...", "text": "...", "out": "file.wav"}):
  python3 tools/voices/speak.py --script lines.json

Voices (see voices.json): nicole, santa (Kokoro-82M); ryan, aiden (Qwen3-TTS 1.7B CustomVoice);
night_narrator, warm_fear, arab_english, deep_storyteller, gravel_villain (designed voices pinned with Qwen3-TTS 1.7B Base + refs/).
Kokoro files: pass --kokoro-dir with kokoro-v1.0.onnx and voices-v1.0.bin, or let the script download them
from the kokoro-onnx GitHub release. Qwen downloads from Hugging Face the first time (about 4 GB).
Needs: soundfile numpy; kokoro-onnx for Kokoro; torch + qwen-tts (huggingface-hub<1.0) for Qwen.
"""
import argparse, json, os, sys, urllib.request
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
_CFG = json.load(open(os.path.join(HERE, 'voices.json'), encoding='utf8'))
CAST = _CFG['voices']
REF_TEXT = _CFG['sample_sentence']
KOKORO_URL = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
_k = None
_q = {}
_prompts = {}

def kokoro(d):
    global _k
    if _k is None:
        from kokoro_onnx import Kokoro
        os.makedirs(d, exist_ok=True)
        for f in ('kokoro-v1.0.onnx', 'voices-v1.0.bin'):
            p = os.path.join(d, f)
            if not os.path.exists(p):
                print('downloading', f, file=sys.stderr); urllib.request.urlretrieve(KOKORO_URL + f, p)
        _k = Kokoro(os.path.join(d, 'kokoro-v1.0.onnx'), os.path.join(d, 'voices-v1.0.bin'))
    return _k

def qwen(model):
    if model not in _q:
        import torch
        from qwen_tts import Qwen3TTSModel
        cuda = torch.cuda.is_available()
        _q[model] = Qwen3TTSModel.from_pretrained(model, device_map='cuda:0' if cuda else 'cpu', dtype=torch.bfloat16, attn_implementation='sdpa')
    return _q[model]

def render(voice, text, seed=7, kokoro_dir=None):
    v = CAST[voice]
    if v['engine'] == 'kokoro':
        a, sr = kokoro(kokoro_dir).create(text, voice=v['voice_id'], speed=v['speed'], lang=v['lang'])
        return np.asarray(a, dtype='float32'), sr
    import torch
    m = qwen(v['model'])
    torch.manual_seed(seed)
    if v['engine'] == 'qwen3-tts-clone':   # designed voice pinned by its reference clip (a synthetic voice, not a real person)
        if voice not in _prompts:
            _prompts[voice] = m.create_voice_clone_prompt(ref_audio=os.path.join(HERE, v['ref_audio']), ref_text=REF_TEXT, x_vector_only_mode=False)
        w, sr = m.generate_voice_clone(text=text, language='English', voice_clone_prompt=_prompts[voice])
    else:
        w, sr = m.generate_custom_voice(text=text, language=v['lang'], speaker=v['voice_id'])
    return np.asarray(w[0], dtype='float32'), sr

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--voice', choices=sorted(CAST)); ap.add_argument('--text'); ap.add_argument('--out')
    ap.add_argument('--script', help='JSON list of {voice, text, out[, seed]}'); ap.add_argument('--seed', type=int, default=7)
    ap.add_argument('--kokoro-dir', default=os.path.expanduser('~/.cache/kokoro-onnx'))
    o = ap.parse_args()
    jobs = json.load(open(o.script, encoding='utf8')) if o.script else [{'voice': o.voice, 'text': o.text, 'out': o.out, 'seed': o.seed}]
    for j in jobs:
        if j.get('voice') not in CAST or not j.get('text') or not j.get('out'): sys.exit(f'bad job: {j}')
        a, sr = render(j['voice'], j['text'], j.get('seed', o.seed), o.kokoro_dir)
        sf.write(j['out'], a, sr); print(j['out'], f'{len(a)/sr:.1f}s', j['voice'])

if __name__ == '__main__':
    main()
