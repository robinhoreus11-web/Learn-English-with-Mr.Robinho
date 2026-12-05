# Images, icons, fonts and audio

All files listed here are in the repository root unless another folder is given.

## Images and icons

| File | Size | What it is | Source / licence |
| --- | --- | --- | --- |
| `icon-192.png`, `icon-512.png` | 192×192, 512×512 | App icon (the "R" logo mark) used for the installable app and the browser tab | Made for this project; owned by the academy |
| `og.jpg` | 1200×630 | Current share preview (WhatsApp, Facebook, X): brand name, "A1 to C2", level tiles | Made for this project on 5 Dec 2026 (HTML layout rendered to an image); owned by the academy |
| `cover.jpg` | 1200×630 | Earlier share preview (says B1–C1 and 126 lessons, so it is out of date but kept) | Made for this project; owned by the academy |
| Emoji in the interface (📖 🔊 🎤 …) | — | Section and button icons | The visitor's own system emoji font; nothing is downloaded |
| Brand logo and colours set by the admin | — | Stored in the database table `app_settings` (Admin → Brand) | Uploaded by the owner |

No stock photos, no third-party icon packs and no photos of real people are used in the site.

## Fonts

The site uses only fonts already installed on the visitor's device:

- **Interface:** "Segoe UI", Tahoma, system-ui, -apple-system, "Noto Sans Arabic".
- **Certificates:** Georgia (serif).

No font files are downloaded, so there is nothing to licence.

## Audio

| File | What it is | Source / licence |
| --- | --- | --- |
| `v01.mp3` … `v50.mp3` (about 52 MB in total) | Pre-recorded natural English voices: each file holds many short clips (lesson dialogues, phrases, vocabulary, listening dialogues, podcasts, readings, glossary examples, model stories, scenario phrases) | Generated for this project with **Kokoro**, an open-source text-to-speech model released under the Apache 2.0 licence; the audio belongs to the academy. Female names use female voices, male names use male voices; classics, IELTS passages and reports use British voices. |
| `index.json` | Map from each English sentence to its MP3 file and start/end time | Generated together with the MP3 files |
| Voice on demand (`/tts`, not a file) | Natural voice for sentences that were not pre-recorded (new lessons, new library readings, story studio) | Cloudflare Workers AI, model `@cf/deepgram/aura-1`, voice "asteria"; generated on request and cached |
| Device voice (not a file) | Final fallback and Arabic speech | The browser's `speechSynthesis` |

The page also accepts the MP3 files inside an `audio/` folder instead of the root.

## Text content licences

- **Lessons, dialogues, exercises, original stories, IELTS-style passages, podcasts and reports:** written for this academy.
- **Library "classics" and the 30 "graded" readings:** retold or adapted from public-domain works. Each item names its source in its `source` field, and the site shows it under the text. The sources are:
  - Shakespeare (Macbeth, Hamlet);
  - Mary Shelley (Frankenstein, 1818);
  - Guy de Maupassant (The Necklace, 1884);
  - Aesop;
  - One Thousand and One Nights;
  - the Grimm brothers;
  - O. Henry (1906);
  - Arthur Conan Doyle (1891, 1892);
  - Kate Chopin (1894);
  - Mark Twain (1865);
  - Oscar Wilde (1888);
  - Edgar Allan Poe (1843);
  - Saki (1914);
  - Jane Austen (1813);
  - Robert Louis Stevenson (1886);
  - traditional Middle Eastern and Indian folk tales.
- **External resources (YouTube, TED, BBC):** linked only, never copied.
