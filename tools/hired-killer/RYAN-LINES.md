# The Hired Killer — Ryan's lines (for ChatGPT)

Claude wrote and voiced «القاتل المأجور» (The Hired Killer) and designed its sound effects in code.
You add **Ryan's voice only**. Do not touch the effects, the story text, or the other voices.

## 1. Which characters Ryan plays
Moataz's decision: Ryan voices **both Sayed the baker and Officer Karim** (8 lines, the biggest male part).
They never speak on the same page. Keep Nicole (narrator), Santa (Mansour) and George (Sheikh Hamza) as they are.

## 2. How to record
- Model: Qwen3-TTS-12Hz-1.7B-CustomVoice, `speaker=Ryan`, `language=English`. No cloning, no other voice.
- Say each line **exactly** as written below (same words and punctuation). Do not add or remove words.
- One file per line, WAV (24 kHz or higher, mono is fine). No music, no effects, no reverb.
- Delivery: tense, quiet, believable; Sayed is a tired night baker, Karim a calm police officer.
- Name each file exactly as below and put them all in `tools/hired-killer/ryan/`.

### Sayed
| File | Line |
|---|---|
| Sayed-p04-02.wav | I've seen her. Him. Whatever it is. Every night the veiled one passes my window, and every night the fire in my oven leans away, as if it's afraid. |
| Sayed-p04-04.wav | No. But I'll tell you something stranger. After every missing child, Mansour comes in for bread at dawn. And he pays with this. |
| Sayed-p04-06.wav | Nobody uses money like that. Not for a hundred years. |
| Sayed-p09-03.wav | That's Omar's shoe. I sold his mother bread yesterday. She said he'd only just learned to tie it. |
| Sayed-p15-03.wav | A new apprentice at the forge across town. He paid for his bread with it. |

### Officer Karim
| File | Line |
|---|---|
| OfficerKarim-p02-02.wav | The neighbours saw a woman in a niqab. That's all. No face, no name. I can't arrest a niqab, Miss Nadia. |
| OfficerKarim-p02-04.wav | Half the town wears iron on their boots. This is a town of blacksmiths. |
| OfficerKarim-p14-02.wav | I owe you an apology, Miss Nadia. I was looking for a woman. |

## 3. Put Ryan into the book (keeps Claude's effects)
From the repo root, after `git pull`:

```
python3 tools/hired-killer/build_audio.py --voices tools/hired-killer/ryan --dry-run
python3 tools/hired-killer/build_audio.py --voices tools/hired-killer/ryan
```

The tool:
- cuts each page's current voice track into its lines, replaces only Ryan's lines, and matches their loudness;
- rebuilds the page's effects from `score.py` + `sfx.py` (same sounds, re-timed to the new voice) and the cinematic mix;
- updates `story-data.js` (cue times for word highlighting, the voice of each line, the cast list, credits) and the `?v=` version.

Needs python3, numpy, scipy, soundfile and ffmpeg. Tested by Claude with a stand-in voice on page 2.

## 4. Before publishing
- Listen to every rebuilt page in both «سينمائي» and «صوت بس»; the highlighted words must follow the voice.
- Publish only the `hired-killer/` files and `tools/hired-killer/ryan/`. Never force-push. Do not edit other books.
