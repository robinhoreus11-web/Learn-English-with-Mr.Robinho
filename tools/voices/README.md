# الأصوات الأساسية · Mr. Robinho basic voices

قرار معتز (Mr. Robinho) يوم ٢٢ ديسمبر ٢٠٢٦: القصص الجاية تستخدم الأصوات التسعة دي **بس**، بالاسم والإعدادات بالظبط.
Moataz's decision (2026-12-22): new stories use **only** these nine voices, with these exact ids and settings.

| # | الصوت | Voice | Model · id | Use |
|---|---|---|---|---|
| 1 | نيكول ⭐ | Nicole | Kokoro-82M · `af_nicole` · speed 0.95 | Main narrator |
| 2 | راوية الليل | Night Narrator | Qwen3-TTS Base + `refs/night_narrator.wav` | Second narrator, calm older sister |
| 3 | دافية وخايفة | Warm and Afraid | Qwen3-TTS Base + `refs/warm_fear.wav` | Mothers, aunts, frightened heroines |
| 4 | عربية بتتكلم إنجليزي | Arab Woman Speaking English | Qwen3-TTS Base + `refs/arab_english.wav` | Arab heroines |
| 5 | رايان ⭐ | Ryan | Qwen3-TTS CustomVoice · `Ryan` | Male character with the most dialogue |
| 6 | إيدن ⭐ | Aiden | Qwen3-TTS CustomVoice · `Aiden` | Young men, second male lead |
| 7 | الحكّاء العميق | Deep Storyteller | Qwen3-TTS Base + `refs/deep_storyteller.wav` | Wise older men, sheikhs, male narrator |
| 8 | الشرير الخشن | Rough Villain | Qwen3-TTS Base + `refs/gravel_villain.wav` | Villains, threatening voices |
| 9 | سانتا | Santa | Kokoro-82M · `am_santa` · speed 0.92 | Older or heavy men, never the narrator |

⭐ = Moataz's favourites.

- Samples: `samples/<voice>-1.mp3` (the shared sentence) and `samples/<voice>-2.mp3` (a line for the role).
- Voices 2, 3, 4, 7 and 8 were designed from a written description with Qwen3-TTS-12Hz-1.7B-VoiceDesign (they are not real people's voices). They are pinned with Qwen3-TTS-12Hz-1.7B-Base and the reference clip in `refs/` so every line keeps the same voice. Do not delete or change the refs.
- Exact settings and descriptions: `voices.json`.

## قواعد التوزيع · Casting rules (Moataz, 2026-12-22)
1. **نيكول هي الراوية** في كل قصة. Nicole is always the narrator.
2. **الشرير الخشن هو الشرير** في كل قصة. Rough Villain is always the villain.
3. **رايان ياخد أكبر دور رجالي**، وبعده الشرير. Ryan gets the biggest male part, then the villain.
4. الباقي يتوزّع على الشخصيات: الستات (راوية الليل، دافية وخايفة، عربية بتتكلم إنجليزي) والرجالة (إيدن، الحكّاء العميق، سانتا).
5. مفيش أي صوت من برّه القائمة. No voice from outside this list.

## Render lines
```
python3 tools/voices/speak.py --voice warm_fear --text "Stay where I can see you." --out line.wav
python3 tools/voices/speak.py --script lines.json      # [{"voice":"nicole","text":"...","out":"p01-01.wav"}, ...]
```
- Kokoro comes from the kokoro-onnx GitHub release; the Qwen3-TTS models download from Hugging Face (about 4 GB each: CustomVoice and Base).
- On a CPU, Qwen takes about 6–7 seconds per second of speech. Seed each line (`--seed`) so a good take can be repeated.
- Check every line with speech recognition and re-take any line with a dropped or wrong word.
- To swap voices into a finished book without losing its sound effects, see `tools/hired-killer/build_audio.py`.

## Rules
- Story text never goes to paid or training services. These models run locally and are Apache-2.0.
- Credit the models on the book's credits: Kokoro-82M, Qwen3-TTS (CustomVoice, VoiceDesign, Base).
