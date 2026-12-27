# LEARN ENGLISH WITH Mr. ROBINHO — developer handover

## 0. How the site is changed now (read this first — December 2026)

> **بالعربي:** الصفحة المنشورة `index.html` هي الأصل دلوقتي. أي تعديل يتعمل الأول في `beta.html` (النسخة التجريبية جنبها في نفس الفولدر)، يتجرّب، وبعد موافقة صاحب المنصة يتنقل للأساسي بأمر واحد: `python3 tools/promote.py`. البناء القديم في `src/build` اتقفل عشان ما يمسحش الشغل الجديد.

- **Live page:** `index.html` is now the real source. Other tools edited it directly from 13 December 2026, so `src/build` (and `assemble.py`) is **older than the live site**. `src/build.sh` refuses to run unless you set `RB_OLD_BUILD=yes`, and its output must never be copied over `index.html`.
- **Test version:** `beta.html`, in the same folder as `index.html`, so every relative path works exactly as on the live page. It shows a small «🧪 نسخة تجريبية» label (only when the address ends in `beta.html`). The old `beta/` folder now just forwards to `beta.html`.
- **Workflow:**
  1. Save the current live state as a backup branch, like the older `reference-v*` ones: `git push origin HEAD:refs/heads/reference-<name>` (the state before the admin page is `reference-v31-before-admin`).
  2. Edit `beta.html`. When a shared script must change, make a new versioned copy (`name.v31.js`) and point only `beta.html` at it, so the live page is untouched.
  3. Test locally (`python3 -m http.server` in the repository root, then open `/beta.html`), on a phone-sized screen, in all four languages, with sound.
  4. Push. Only new files and `beta.html` change, so the live site stays the same.
  5. After the owner approves: `python3 tools/promote.py --dry-run`, then `python3 tools/promote.py`, test, commit and push.
- **Visit numbers (free):** `rb-stats.js` (on every page) sends anonymous visits, «online now» signals (after 25 seconds, every minute, and on switching away) and listens (8 seconds or more; 2 on `say/` pages) to Supabase through `site_track` and `site_ping` (`src/db/migration-10-site-stats.sql` and `migration-11-site-stats-zones.sql`, both applied on 17 December 2026). It stores a random device number, the page, the item, the language, the device type, the source of the visit and the device time zone. No names, e-mails or IP addresses. GoatCounter (`moatazrobinho`) stays as a backup counter.
- **People only (27 December 2026):** `src/db/migration-15-real-visitors.sql` marks each visitor in `site_visitors.who`: empty = a person, `bot` = Facebook's or Google's link checker, `quiet` = probably automatic until the first real touch, `owner` = the owner's devices and our tests. Nothing is deleted. `rb-stats.js` counts a page only once it is on screen, sends one signal at the first real touch, and records `start` (a sound or a YouTube lesson began) besides `play` (8 seconds) and `done`. The address is compared with the checkers' networks while saving and is never stored. The admin page reads one function, `admin_site_report`; `admin_mark_visitor` corrects a mark by hand. `admin_site_stats`, `admin_site_zones` and `admin_site_insights` are the old unfiltered versions and are no longer used.
- **World podcasts (live since 18 December 2026):** `#world`, code in `rb-world.js`, loaded by `index.html` and `beta.html`. Episode lists come live from Apple's public podcast lookup; audio streams from each owner's server, nothing is stored. TED is a link only (its policy asks for its own player). Progress stays on the device (`rb_world_v1`; voice recordings in IndexedDB `rb_world_voice`).
- **Ear Room (not loaded by any page):** `rb-ear.js`, interactive practice on the platform's own dialogues. Kept for later.
- **Admin page:** the last tab of the bottom bar, «الإدارة» (`#admin`, code in `rb-admin.js`, loaded only when opened). The owner signs in with his Supabase e-mail and password; `admin_site_report` checks `profiles.role = 'admin'` on the server. Once signed in, the device is marked (`rb_admin`, `skipgc` in localStorage) so the owner's own visits are not counted. When the admin page opens signed in on a marked device, it also calls `admin_forget_visitor` (`src/db/migration-13-admin-forget-me.sql`, applied on 18 December 2026), which marks the visits that device made before signing in as the owner's (for example inside Facebook's browser, which forgets the sign-in every time).

Live site: https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/
Test copy (beta): https://robinhoreus11-web.github.io/Learn-English-with-Mr.Robinho/beta/
Repository: https://github.com/robinhoreus11-web/Learn-English-with-Mr.Robinho
Owner: Moataz Fathy El-Kady (robinhoreus11@gmail.com). Handover prepared on 5 December 2026.

## ملخص بالعربي

- **المنصة:** موقع ثابت (HTML وCSS وJavaScript) منشور مجانًا على GitHub Pages.
- **الحسابات والتقدّم والنقاط والمجتمع:** محفوظة في قاعدة بيانات Supabase (خطة مجانية).
- **المعلّم الذكي والصوت الطبيعي:** يعملان عبر خادم Cloudflare Worker مجاني اسمه robinho-ai، ومفتاح Gemini محفوظ فيه كسرّ.
- **الأكواد والمحتوى:** كلها في هذا المستودع، ويمكن إعادة بناء الموقع منها بأمر واحد (القسم 9).
- **لا توجد أي خدمة مدفوعة.** القسم 10 يوضح حدود الخطط المجانية.
- **الملفات الإضافية:**
  - `docs/CONTENT.md`: قائمة كاملة بالدروس والقصص.
  - `docs/ASSETS.md`: الصور والأصوات والخطوط ومصادرها.
  - `.env.example`: أسماء المفاتيح بدون قيمها.

---

## 1. What is in this repository

| Path | What it is |
| --- | --- |
| `index.html` | The live site: one page with all HTML, CSS and app JavaScript inlined. Since 13 December 2026 it is edited directly (see section 0); `src/build/assemble.py` is older than it. |
| `beta.html` | The test version of `index.html` (section 0). Promoted with `tools/promote.py`. |
| `data.js` | Core curriculum (`window.RB_DATA`): 35 units, 175 path lessons, 10 courses with lesson content and quizzes. **Generated** by `src/build/make_data.py`. |
| `lib.js` | Free library (`window.RB_LIB`): readings, listening, speaking scenarios, writing word sets. Loaded on demand. Updated by `src/build/make_lib.py`. |
| `supabase.js` | supabase-js v2.120.0 browser bundle (MIT licence), served locally. |
| `index.json`, `v01.mp3` … `v50.mp3` | Pre-recorded natural voices: 50 MP3 files containing many short clips, and an index that maps each English sentence to a file and a time range. |
| `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png` | Installable web app (PWA). `sw.js` deliberately caches nothing. |
| `version.json` | Build stamp. Open pages check it and reload when a newer build is published. |
| `og.jpg`, `cover.jpg` | Share images (`og.jpg` is the current WhatsApp/Facebook preview; `cover.jpg` is the older one, kept). |
| `beta/` | Old test copy; its page now forwards to `beta.html`. |
| `src/build/` | **Source of the site** (see section 4). |
| `src/db/` | Supabase SQL: schema and updates 02–04, plus local tests. |
| `worker/` | Cloudflare Worker `robinho-ai` (AI proxy, voice, keep-alive) and its `wrangler.toml`. |
| `.github/workflows/health-check.yml` | Free GitHub Action that checks the site, the worker and the database every 3 hours and fails (emailing the owner) if one is down. |
| `docs/` | Handover documents: content inventory and assets. |
| `.env.example` | Names of the settings and secrets, without values. |

Backup branches: `reference-v1`, `reference-v2` (original site), `reference-v3` (before launch), `reference-v4` (before the privacy/backup update), `reference-v5` (before the A1–A2 lessons). Nothing was deleted from them.

## 2. Curriculum and content

Everything below is plain data inside the repository. The full list, lesson by lesson, is in `docs/CONTENT.md`.

- **Core path (A1 → C2):** 175 lessons in 35 units (`src/build/curriculum.py`). Every lesson has a code (e.g. `A2.3.1`), an English title and an Arabic can-do goal. **105 are ready:** A1 15/15, A2 25/25, B1 17/35, B2 21/35, C1 26/35, C2 1/30. A path lesson is ready when `MAP` in `curriculum.py` points it to a course lesson.
- **Courses:** defined in `src/build/courses.json`, plus `foundation_*.py`, which `make_data.py` adds as the course `c-foundation` (38 lessons).
  - The courses are Start here, Foundations A1–A2, Speaking, Listening, Reading, Writing, Grammar, Vocabulary, IELTS and Hotel & Business.
  - Each lesson has `body` (Markdown-like explanation), `vocab`, `dlg` (dialogue), `ph` (listen-and-repeat phrases), `ex` (multiple choice `mc` or fill-the-gap `gap`) and `task` (`speak` or `write`).
  - Each course has a final quiz.
- **Free library (`lib.js`):**
  - **Reading:** 51 texts with a tap-for-meaning glossary and comprehension questions. They come in 4 tracks:
    - `stories`: original stories;
    - `classics`: retellings;
    - `ielts`: IELTS-style passages;
    - `graded`: 30 graded A1–C2 retellings of public-domain works, kept in `src/build/lib_open_a.py` and `lib_open_b.py`.
  - **Listening:** 10 everyday dialogues and 8 weekly topics.
  - **Speaking:** 13 role-play scenarios.
  - **Writing:** 6 word sets for the story studio.
- **Placement test:** 30 questions, A1–C2 (`src/build/placement.js`).
- **Admin edits:** lessons or library items edited from the admin panel are stored in the database table `lessons` (codes `libx:…` for the library) and override the built-in content. The built-in content in this repository is never changed by those edits.

## 3. Images, icons, fonts and audio

See `docs/ASSETS.md`. In short:

- The images and icons were made for this project.
- The interface uses system fonts only, so no font files are downloaded.
- The recorded voices were generated with the open-source Kokoro text-to-speech model.
- New sentences are voiced on demand by Cloudflare Workers AI (Deepgram Aura); if that is not available, the device's own voice is used.

## 4. How the code is organised

The site is a single-page app with hash routes (`#path`, `#lesson/A1.1.1`, `#library`, `#read/o-lion-mouse`, `#admin/backup` …). There is no framework and no bundler: `assemble.py` concatenates the files below into `index.html`.

| File (src/build) | Responsibility |
| --- | --- |
| `style.css` | All styles, light and dark themes, RTL, mobile layout. |
| `api.js` | Data layer. `makeSupabaseApi()` (real) and `makeMockApi()` (in-memory, used on `localhost?mock=1`) expose the same methods: auth, profile, progress, points, words, stories, community, events, certificates, admin, backup. |
| `app.js` | Core app: state `S`, router `render()`, translations (Arabic/English), Markdown renderer `md()`, home, sign-in/sign-up, onboarding, placement, path, lesson player, words review, tutor, community, events, profile, certificates, admin. It also holds the audio engine (recorded clips, cloud voice, device voice, word-by-word highlight), the microphone and the `ai()` client. |
| `libviews.js` | Free library: reading, listening, speaking role-play (live voice mode), story studio (AI model stories with target words highlighted), level/track filters. |
| `tools.js` | Line players, shadowing, pronunciation check, voice studio, theme, floating stop button. |
| `phaseb.js` | Members, likes, announcements, upgrade requests, brand settings (logo/colours), library editor, course quizzes and certificates, import from the old site, install tip, auto-update. |
| `legal.js` | Privacy & terms page (`#privacy`), footer, admin full backup (`#admin/backup`) with a 7-day reminder. |
| `placement.js` | Placement test questions. |
| `curriculum.py`, `courses.json`, `foundation_*.py` | Curriculum map and lesson content. |
| `lib_open_*.py` | Graded library readings. `hubdata.json` is an older snapshot of the library; `lib.js` is the current source. |
| `make_data.py`, `make_lib.py`, `assemble.py` | Build scripts (see section 9). |

## 5. Accounts, progress, points and certificates

- **Sign-in:** Supabase Auth with email and password (`sb.auth.signUp / signInWithPassword`).
  - "Confirm email" is currently **off**, because Supabase's built-in mailer only sends 2 emails per hour, and only to project team members.
  - Password-reset emails will only reach students once a custom SMTP server is connected (free options in section 10).
- **Roles:** `student` (default), `teacher`, `admin`. The owner's email becomes admin automatically. Roles are checked in the database by Row Level Security (RLS) and in `security definer` functions, not only in the page.
- **Tables (`src/db/schema.sql`, updates 02–04):**
  - profiles, lessons (admin overrides), progress, words, stories, points_log, posts, comments, post_likes;
  - events, event_rsvps, certificates, announcements, upgrade_requests, app_settings.
  - Every table has RLS. A student can read and change only their own rows, and cannot change their role, plan or points.
- **Points:** only through the function `award_points(reason, ref)`.
  - Each reason has a fixed value: lesson 10, reading 8, speaking 8, unit test 15, level test 20, placement 10, story 5, listening 5, exercises 5, post 5, comment 2, word 1.
  - The same reason and reference can't be counted twice.
  - Daily limits: 250 points a day in total (Dubai time), plus a limit per kind of activity. The placement test is counted only once.
  - Streak and `last_active` are updated in the same function.
- **Progress:** rows in `progress` with codes: path lessons (`A1.1.1`), library lessons (`lib:<course>:<index>`), `read:<id>`, `listen:<id>`, `speak:<id>`, `quiz:<course>`.
- **Certificates:**
  - Issued by a teacher or admin (`issue_certificate`).
  - Anyone can check one by its number on `#verify` (`verify_certificate`).
  - Course quizzes are graded in the browser.
- **Backup:** admin → 💾 Backup downloads every table as one JSON file (function `admin_backup()`, admin only).
- **Browser storage:** the page keeps a cache and settings in `localStorage` (keys starting with `rb_`). Guests can use the free library without an account.

## 6. AI, voice, speaking and writing feedback

All AI calls go to the Cloudflare Worker `robinho-ai` (`worker/worker.js`), never directly to Google, so no key is in the page.

- **`POST /chat`:** forwards a Gemini-style `contents` array to Google Gemini.
  - It uses the newest available "flash" model.
  - The thinking pause is turned off for speed.
  - If Google is busy, it tries the next model, and then a free Workers AI model (`@cf/google/gemma-4-26b-a4b-it`), for text only.
  - In the page, `ai()` in `app.js` retries twice after a short wait when the service is busy.
- **Features built on `/chat`:**
  - AI tutor;
  - writing correction;
  - story studio (two model stories using the student's words; the words are highlighted in yellow);
  - speaking partner with an end-of-session report;
  - meanings for words that are not in a text's glossary (cached in the browser).
- **Speech to text:** the microphone records with `MediaRecorder`. The audio is sent as `inline_data` through `/chat` to Gemini, which returns the transcript. Pronunciation check compares the transcript with the target sentence. Recordings are not stored.
- **`POST /tts`:** natural English voice from Workers AI (`@cf/deepgram/aura-1`, speaker "asteria"), cached at Cloudflare's edge and in the browser.
- **Order of voices in the page:**
  1. pre-recorded Kokoro clip (`index.json`);
  2. `/tts`;
  3. the device's own voice (`speechSynthesis`).
- **Limits and protection:**
  - Only the site's origin (and localhost) is accepted.
  - 40 chat requests and 120 voice requests per visitor every 10 minutes.
  - Request size is limited.
- **Scheduled task:** daily at 03:17 UTC the worker calls the database function `ping` so the free Supabase project does not pause.

## 7. External services, APIs and libraries

| Service | Used for | Where configured |
| --- | --- | --- |
| GitHub Pages | Hosting the site | Repository settings → Pages (branch `main`, root) |
| GitHub Actions | Health check every 3 hours | `.github/workflows/health-check.yml` |
| Supabase (project `pjwtwuuvilqkybgzzvod`, Frankfurt) | Auth, database, RLS | `src/db/*.sql`; URL and publishable key in `src/build/api.js` |
| Cloudflare Workers (`robinho-ai`) | AI proxy, voice, daily keep-alive | `worker/`; deployed automatically by Cloudflare Workers Builds on every push to `main` (root directory `/worker`) |
| Google Gemini API (AI Studio key) | Chat, feedback, transcription | Secret `GEMINI_API_KEY` in Cloudflare |
| Cloudflare Workers AI | Natural voice; backup chat model | Binding `AI` in `worker/wrangler.toml` |
| MyMemory translation API | Arabic meaning of unknown words | `app.js` (no key) |
| Free Dictionary API (dictionaryapi.dev) | English definitions, phonetics | `app.js` (no key) |
| supabase-js 2.120.0 | Database client | `supabase.js` (MIT) |
| Links only | YouTube, TED, BBC, Google Meet | Opened in a new tab; nothing is embedded or copied |

## 8. Status: what is finished, what is not, known issues

**Finished and live:**
- Accounts and roles, onboarding, placement test (30 questions).
- Path A1–C1 (partly) with the lesson player.
- Words with spaced review, points, streaks and leaderboard.
- Community (posts, comments, likes), members, events with RSVP.
- Certificates and verification.
- Admin panel: students, requests, announcements, lessons, library editor, brand, events, backup.
- Free library (reading, listening, speaking, writing, tutor, skills lessons).
- Natural voices with word-by-word highlight, dark mode, installable app, auto-update.
- Privacy & terms page, health check.

**Not finished:**
- 70 path lessons are not written yet: B1 18, B2 14, C1 9, C2 29.
- End-of-unit and end-of-level tests are not graded on the server, and certificates are not issued automatically.
- There is no structured speaking path with timed tasks, and students' recordings are not saved.
- There is no daily goal timer, no weekly challenges, and no pronunciation lessons for sounds that are hard for Arabic speakers (p/b, v/f).
- The community has no way to report posts or ban accounts.
- There are no payments; premium is activated manually from upgrade requests.

**Known issues and limits:**
- Password-reset emails don't reach students until custom SMTP is set up.
- The worker accepts requests by checking the page origin only. A determined person could use up the free daily AI or voice quota; the site then falls back to the device's voice or a "busy" message. Adding Cloudflare Turnstile (free) would close this.
- The per-visitor limits are kept in memory, so they apply per Cloudflare server, not globally.
- Course quizzes and the placement test are graded in the browser.
- The recorded Kokoro voices cover only the older content. New sentences use `/tts`, whose free daily allowance is about 10–15 new stories; cached sentences don't count again.
- `sw.js` does not cache, so the site needs an internet connection.
- The code is written compactly in long lines and is not bundled or minified; `index.html` is about 200 KB.
- GitHub Pages runs Jekyll on this repository, so Markdown files must not contain two opening curly braces in a row, or an opening curly brace followed by a percent sign.

## 9. Run locally, build, publish

Requirements: Python 3 and Node 18+ (Node only for optional checks). No package install is needed to run the site.

```bash
git clone https://github.com/robinhoreus11-web/Learn-English-with-Mr.Robinho.git
cd Learn-English-with-Mr.Robinho
python3 -m http.server 8765
# Real site against the real database:  http://localhost:8765/
# Offline demo with fake in-memory data: http://localhost:8765/index.html?mock=1
#   (sign up with any email; robinhoreus11@gmail.com becomes admin in the demo)
```

**Rebuild after changing anything in `src/build/`:**

```bash
sh src/build.sh            # writes src/root/index.html, src/index.html, src/data.js, src/lib.js, src/version.json
python3 -m http.server 8765 --directory src   # test the beta build at http://localhost:8765/index.html?mock=1
```

**Publish (GitHub Pages deploys `main` automatically within about a minute):**

1. Make a backup branch first: `git push origin HEAD:refs/heads/reference-v6` (next free number).
2. Test on beta: copy `src/index.html` to `beta/index.html`, and `src/data.js`, `src/lib.js`, `src/version.json` into `beta/`. Commit, push, and check `/beta/`.
3. Go live: copy `src/root/index.html` to `index.html`, and `src/data.js`, `src/lib.js`, `src/version.json` to the repository root. Commit and push. Open pages will reload to the new version by themselves.
4. To roll back, restore `index.html`, `data.js`, `lib.js` and `version.json` from a `reference-*` branch.

**Worker:** edit `worker/worker.js` and push to `main`. Cloudflare builds and deploys it (`npx wrangler deploy`). To run it locally:

```bash
cd worker
cp ../.env.example .dev.vars   # then put your own Gemini key in .dev.vars (never commit it)
npx wrangler dev
```

**Database:** run the files in `src/db/` in order (`schema.sql`, then `migration-02.sql`, `03`, `04`) in the Supabase SQL editor of a new project. Each update only adds things. To move to a new Supabase project, change `SB_URL` and `SB_KEY` in `src/build/api.js` and rebuild.

## 10. Free services and possible costs

The current budget is zero. Everything runs on free plans; nothing has a card attached.

| Service | Free plan limits that matter | When it could cost money |
| --- | --- | --- |
| GitHub Pages and Actions | 1 GB site, 100 GB/month bandwidth; Actions free for public repositories | Not expected |
| Supabase Free | 500 MB database, 50,000 monthly active users; pauses after 7 days without activity (prevented by the daily ping); no downloadable automatic backups (use admin → Backup) | Pro plan only if those limits are exceeded |
| Cloudflare Workers Free | 100,000 requests per day; Workers AI 10,000 "neurons" per day (voice and backup model share this) | Only if you choose the paid Workers plan |
| Google Gemini (AI Studio, free tier) | Requests per minute and per day are limited; Google may use free-tier data to improve its products (mentioned on the privacy page) | Only if billing is enabled in Google AI Studio |
| MyMemory, dictionaryapi.dev | Daily request limits per user | Not expected |
| Custom email (SMTP) | Brevo free: 300 emails/day; Resend free: 3,000/month but needs your own domain | A domain name costs about 10 USD a year (optional) |

## 11. Secrets and access

- No password or secret key is in this repository.
- The Supabase **publishable** key in `src/build/api.js` is meant to be public; RLS protects the data.
- The only secret is `GEMINI_API_KEY`, stored in Cloudflare (Workers & Pages → robinho-ai → Settings → Variables and Secrets).
- See `.env.example` for the names.
- To give a developer access, the owner adds them as:
  - a collaborator on GitHub;
  - a member of the Supabase organisation "Mr Robinho Academy";
  - a member of the Cloudflare account.
- Passwords are never shared in files or chat.

## 12. Backup copy

A ZIP of this repository (all files, including the 50 voice files) can be downloaded from GitHub: green **Code** button → **Download ZIP**. The direct address is:
https://github.com/robinhoreus11-web/Learn-English-with-Mr.Robinho/archive/refs/heads/main.zip

Older versions can be downloaded the same way from the `reference-*` branches. Student data is not in the repository; download it from the admin panel (💾 Backup).

## 10. Stability update (inspection v5)

- Double taps on post, comment, event, announcement, profile, word and onboarding buttons are blocked (`once()` in `app.js`); failed saves now show a clear Arabic message.
- Cloud voice pauses for 5 minutes when the free allowance runs out, then device voice is used.
- Worker: bodies are size-checked while reading, a global request cap protects the free allowance, input shape is validated.
- Database `src/db/migration-05.sql` (already applied): removed TRUNCATE/TRIGGER/REFERENCES grants from visitors and students, progress score range and row cap.
- Backup branch before this update: `reference-v6`.

## 11. Bengali version and the complete path (v6)

- Language menu at the top: عربي / English / বাংলা. Bengali is LTR, uses the Noto Sans Bengali font, and falls back to English (never Arabic) when a text has no Bengali yet.
- Interface text: `src/build/ui_bn.py` (key = the English text). Lesson goals and unit titles: `path_bn.py`. A1–A2 explanations: `lessons_bn_a*.py`.
- The 70 lessons that showed "coming soon" (B1–C2) are written in `advanced_*.py` with Arabic and Bengali side by side (`advanced_kit.py`). All 175 path lessons are now ready.
- `make_bn.py` builds `data_bn.js`, loaded only for Bengali learners. `check_bn.py` checks every Bengali lesson (counts match, no Arabic letters, nothing empty).
- Still English-only in Bengali mode: the 65 older lessons from courses.json and the free-library texts (they show a "Bengali coming soon" note).
- Backup branch before this update: `reference-v7`.

## 13. Voice engine, speaking practice and new lessons (v7, December 2026)
- **Speech recognition**: the worker has `POST /stt` (Workers AI `whisper-large-v3-turbo`, free tier). The browser records with echo cancellation, detects speech (noise-floor voice activity detection), stops by itself after silence, removes rumble below 80 Hz, trims silence, normalises the level and sends a 16 kHz mono WAV. Gemini is the backup. Per-visitor limit 90 recordings / 10 min.
- **Fair scoring** (`src/build/voice.js`): words are compared after expanding contractions and numbers; British/American spelling is accepted; a dropped final s/d is marked; names may differ by a letter or two (Sara/Sarah).
- **New practice**: "Say it aloud" (3 sentences per lesson), word-order and dictation exercises, a unit test after every unit (10 questions, pass 80%, +15 points), and a daily 1-minute speaking challenge with feedback (+8 points).
- **Pronunciation course** `c-pron` (library, Arabic + Bengali): p/b, f/v/w, th, short and long vowels, word stress, intonation (`src/build/pron_course.py`).
- **Older lessons**: practice answers are hidden until tapped (‖answer‖ in the body), every exercise of the path courses has an explanation (`old_why.py`), and the right answer is no longer always the first option.
- **Recorded voices**: a second recording pass (Kokoro, levelled to about -20 dBFS speech, -1.5 dB peak ceiling) packed by `bundle2.py` into `v51.mp3`… Each bundle is encoded once, so the times in `index.json` are exact (checked automatically).
- **Natural voice fallback**: one failed request to `/tts` is retried at once; the server says how long to rest (90 s when busy, until 00:00 UTC when the free daily allowance is used up), so learners rarely hear the device voice.

## 14. Design v8: "The Journey" (December 2026)
- Chosen by the owner from three directions (teacher's notebook, hotel lobby, journey).
- Palette: sand `#f8f1e4`, deep teal `#0f6e6a`, sunset `#e2743c`, night `#1e3433`; dark mode uses a night-teal set.
- Fonts (Google Fonts, free): Lalezar for headings, IBM Plex Sans Arabic for Arabic text, Inter for English, Hind Siliguri for Bengali.
- `src/build/theme.css` is layered over `style.css`; delete it from `assemble.py` to return to the old look. Backup branch: `reference-v9`.
- Interface emoji are drawn as line icons at runtime (`iconize()` in `extras.js`); lesson text, AI replies and posts keep their emoji.
- The path is a dotted route with stations; the current lesson glows orange; the bottom bar floats.

## 15. Audio engineering v9 (December 2026)
Measured before: recorded voices -22.5 LUFS (quiet on phone speakers); first sound 500–660 ms; Whisper accurate 100% on clean, noisy (SNR about 5 dB) and very quiet speech, typical 1–3 s, but one stuck request made a learner wait 33 s; tutor replies about 1 s.
- **Louder voices**: all 113 bundles remastered to about -18.5 LUFS with a timing-neutral limiter (`/home/claude/tts/remaster.py`); every file keeps its exact length and lag 0, so `index.json` is unchanged.
- **On-device voices**: `sw.js` keeps voice bundles (cache `rb-voice-v2`, answers Range requests with 206) and fonts; a cached sentence starts in about 40 ms and lessons speak offline. Change `VOICE` in `sw.js` if bundle contents change again.
- **Preloading**: opening a lesson quietly fetches its bundles (skipped on Save-Data / 2G).
- **Recognition**: client gives up on a stuck `/stt` after 9 s and tries once more; the worker stops a model call after 8 s (504).
- **Intonation**: `voice2.js` tracks pitch (autocorrelation, 70–400 Hz, median-smoothed) and says whether the learner's voice rose or fell at the end, against the grammar rule (yes/no question up, wh-question and statement down). The recorded Kokoro voices do not always lift yes/no questions, so the rule comes first.
- **Model vs me**: under each result, the model voice and the learner's voice are drawn as waves with their melody lines, with both durations.
- **Listen & repeat**: one button plays each say-it sentence and opens the mic by itself, three in a row.
- **Sound pairs game** `#pairs` (ship/sheep, think/sink, fan/van …), linked from the daily challenge; 7/10 or better gives speaking points once a day.

## 16. Brand v10 (December 2026)
- Logo "Voice R" (chosen by the owner from three): an R with two orange sound waves. Sources: `/home/claude/brand/logos.py` and `make.py`; SVG in `favicon.svg`.
- Files: `icon-512.png`, `icon-192.png` (full-bleed for phones), `apple-touch-icon.png`, `favicon.svg`, `favicon.ico`, header mark inline in `assemble.py`.
- Share image `og.jpg` (and `cover.jpg`), 1200×630, 91 KB: "Speak English with confidence" plus one line each in English, Arabic and Bengali with EN · ع · বাং tags, and the A1→C2 route. Linked as `og.jpg?v=2` so WhatsApp/Facebook fetch the new picture.
- `manifest.json` colours are sand `#f8f1e4`.

## 17. Video library v11 (December 2026)
- Route `#videos` (also a card in the Free library and "Video of the day" on My path); `#video/<id>` is a video lesson; `#video/<id>?list=<playlist>` plays a playlist.
- 25 YouTube videos in 8 categories (grammar, everyday podcasts, idioms, pronunciation, hotel English, IELTS, stories, easy news), all checked for embedding with the IFrame API; 6 are full lessons (words with Arabic/Bengali meanings, question stops inside the video, 5 questions with explanations, 2 say-it sentences with the voice checker, a 1-minute speaking task with AI feedback, a 3-language summary). Data: `src/build/videos_data.py` → `window.RB_VIDEOS`. Code: `src/build/videos.js`.
- Player: thumbnail first, the real player loads only on tap, from `youtube-nocookie.com`; 0.75×/1× and "back 5 s"; vertical player for Shorts/Reels; clear message if the owner blocked embedding. Facebook: public videos through the official video plugin.
- Admin → 🎬 Videos: paste a YouTube or public Facebook link, choose category and level (title and channel come from YouTube oEmbed, no key), optional start/end seconds; "Check links" finds removed or blocked videos. Saved in `app_settings` key `videos` (admin only, readable by all; no migration needed).
- Points: a finished video quiz with 60% or more gives listening points (`video:<id>`), the speaking task gives speaking points.
- Nothing is downloaded or copied: every video plays from its original channel and the channel name links to it.

## 18. Free month (until 10 January 2027)
- `PROMO_UNTIL` in `src/build/app.js` (`2027-01-10T23:59:59+04:00`). While it is in the future: a banner on Home and My path; every signed-in learner sees the plan as Pro "free until …" and no upgrade request box; guests can open only Home, Sign in, Privacy and the Placement test, and any other link sends them to sign-up and brings them back to that page afterwards.
- After the date everything returns by itself to the normal rules (guests can browse lessons and the library again; plans from the database).

## 19. Coach v13: question stories, conversation lessons, sentence review (December 2026)
- **Question stories** `#ms` (12 original stories, A2–B1, written for our learners: a receptionist in Dubai, a student in Alexandria, a chef in Dhaka …). The teacher tells the story line by line and asks many quick questions; the learner answers out loud (or just listens), hears the full answer, then hears the same story from another point of view (past, future or first person) and retells it for AI feedback. All 281 lines are recorded (`v114–v120.mp3`). Content: `src/build/ministories.py`.
- **Conversation lesson** `#talk` (5 or 10 minutes, choose a topic): the AI teacher asks about the learner's life, keeps its turns short so the learner talks most, and corrects by recasting; at the end a summary with what went well, better sentences, 5 new words (one tap to save) and a next step. Past lessons are listed with minutes, words and words per minute.
- **Sentence review** `#review`: better sentences from lessons and any sentence said below 70% come back after 1, 3, 7 and 14 days.
- The three are on My path under the daily challenge. Code: `src/build/coach.js`.
- The method (short stories with many questions, point-of-view retelling, recasting, lesson summaries) is a common teaching technique; no text from any other course or company is used.
- **Interests** (v13b): the learner picks interests (hotels, football, food, travel, work, family, study) on the stories page; matching stories come first and the conversation lesson starts on a matching topic (new topics: the hotel, football).
- **Listen a lot** `#listen20`: about 20 minutes a day of recorded dialogues, question stories and readings at the learner's level, played back to back, rotating every day; lock-screen controls through the Media Session API; works offline once the voices are on the device; listening points when finished.

## 20. Life topics (v15)
- `#topics`: 20 topics of everyday life; all 20 are complete (60 subtopics).
- Each topic is lived for 10 days (`#topic/<id>`): three subtopics, each with 32–41 expressions (Arabic meaning, our own example sentence, recorded voice), 20 words (IPA, easy Arabic pronunciation, voice), a dialogue, a question story, a conversation lesson and a speaking task.
- 103 YouTube videos (10–13 per subtopic), embedded by link only. Before each video: its key expressions and words, key moments that jump into the video, meaning questions and a speaking question.
- Day 8 plays 20 minutes of the topic only; day 10 is a test and a 2-minute talk, then a badge.
- Data: `src/build/topics_*.py`, `topic_videos.py`; voices v121–v215.

## 21. Organisation (v16)
- Bottom menu: My path · Free library · Review · Community · Account.
- My path shows only today's lesson, the stats, today's speaking challenge, a review reminder when sentences are due, and (first 3 days) one tip from the library.
- The free library holds everything else in sections: Speak, Listen & watch, Read & write, Play & practise, Courses & live classes, with a "something for today" card on top.
- The last onboarding step asks: start my path, or explore the free library. Old links all still work.
- v16b: the free library is store-style: a banner that changes every 5 seconds, "continue where you left off", rows you swipe sideways (life topics, speak, question stories, videos, podcasts, play/read/write, courses) with "see all", and a sheet that slides up with a short description and a Start button.

## 22. Premium-feel features (v17)
- 🏆 League: Community ← League. Five leagues (Bronze → Legend); your group is the 20 learners closest to you in this week's points; top places move up, bottom 3 move down at the start of the next week. A small line on My path.
- 🎓 Certificates: finishing a life topic's 10 days gives a certificate with a QR code (#verify/<id>) and a share image. Needs `src/db/migration-06.sql` (claim_topic_certificate) to be run once in Supabase.
- 📊 My week: #wrapped, five story screens and a share image; a card on My path on Friday/Saturday only.
- 📱 Install: offered once after the first lesson, and in Account; the service worker keeps the last copy of the app for offline use (network first).
- 📞 Calls: phone-call role-plays (#call/<id>) in the library row "Calls" and a "Call" button in every life subtopic; report with stars, fixes and phrases added to review.
- QR codes: qrcode-generator (MIT, Kazuhiko Arase), inlined.

## 23. v18 "this week" (Dec 2026)
- 📒 Mistakes notebook (`#review/errors`): mistakes from conversations, calls, pronunciation and shadowing are collected automatically; say the right sentence (≥80%) to mark it fixed; AI pattern analysis.
- 👄 Arabic & Bengali pronunciation pack (`#sounds`, `#pairs/<group>`): 7 sound groups + 12 silent-letter words (voice bundle v216).
- 🎯 Scored shadowing: a button next to every "play all"; scores each line, lines under 70% go to the notebook.
- 🧊 Streak freeze: one missed day a week is forgiven (needs `src/db/migration-07.sql` run once in Supabase).
- 📊 Optional GoatCounter analytics (no cookies): the admin enters the site code in the admin overview; the privacy page explains it.

## 24. v19 growth (Dec 2026)
- 🔎 Google pages: `src/build/seo.py` (run by build.sh) writes `say/` (one page per life-topic expression, a page per topic, an index), `say/daily.json`, `sitemap.xml`, `robots.txt`. The beta page is `noindex`.
- 🎁 Bring a friend: `?ref=<code>` links; reward counted on the server (`src/db/migration-08.sql`: 50 points each after the friend's first lesson, max 30 per inviter).
- ⚔️ Challenge a friend: `#ch/<call>/<stars>/<name>`; visitors can try a call without signing up, then are invited to sign up.
- 📣 Admin → overview: expression-of-the-day story/post images, caption, 30-day calendar.
- 📨 Telegram channel post every morning from the worker when `TG_TOKEN` and `TG_CHAT` are set in Cloudflare.
- 🏨 Teams (`#teams`, `#team/<id>`, `#join/<CODE>`): any member makes up to 5 teams; staff join with a 6-letter code, a link or a QR poster; the owner sees only progress (level, points, streak, lessons this week / total, certificates, last active) and can export CSV. Server side: `src/db/migration-09.sql` (run on Supabase 11 Dec 2026).
