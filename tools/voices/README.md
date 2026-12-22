# أصوات Mr. Robinho المعتمدة · Approved story voices

اختيار معتز (Mr. Robinho) بتاريخ ٢٢ ديسمبر ٢٠٢٦. كل قصة جديدة تستخدم الأصوات دي بالاسم والإعدادات بالظبط، من غير استنساخ ولا صوت بديل.
Approved by Moataz on 2026-12-22. Every new story uses these voices with these exact ids and settings. No cloning, no substitutes.

| الصوت | Voice | Model · id | Use |
|---|---|---|---|
| نيكول | Nicole | Kokoro-82M · `af_nicole` · speed 0.95 | The narrator. Quiet, close, natural pauses. ⭐ favourite |
| رايان | Ryan | Qwen3-TTS-12Hz-1.7B-CustomVoice · `Ryan` | Male character with the most dialogue. ⭐ favourite |
| إيدن | Aiden | Qwen3-TTS-12Hz-1.7B-CustomVoice · `Aiden` | Young or friendly men, second male lead. ⭐ favourite |
| بيلا | Bella | Kokoro-82M · `af_bella` · speed 1.0 | Female characters with feeling. |
| سانتا | Santa | Kokoro-82M · `am_santa` · speed 0.92 | Older, heavy or menacing men. Never the narrator. |

Samples (same sentence, same loudness): `samples/nicole.mp3`, `ryan.mp3`, `aiden.mp3`, `bella.mp3`, `santa.mp3`.
Exact settings: `voices.json`.

## Render lines
```
python3 tools/voices/speak.py --voice ryan --text "I heard three knocks." --out line.wav
python3 tools/voices/speak.py --script lines.json      # [{"voice":"nicole","text":"...","out":"p01-01.wav"}, ...]
```
- Kokoro files come from the kokoro-onnx GitHub release; Qwen3-TTS downloads from Hugging Face (about 4 GB) the first time.
- On a CPU, Qwen takes about 6–7 seconds per second of speech. Seed each line (`--seed`) so a good take can be repeated.
- Check every line with speech recognition and re-take any line with a dropped or wrong word.
- To swap voices into a finished book without losing its sound effects, see `tools/hired-killer/build_audio.py`.

## Rules
- Story text never goes to paid or training services. These models run locally and are Apache-2.0.
- Credit the models on the book's cover/credits page (Kokoro-82M, Qwen3-TTS CustomVoice).
