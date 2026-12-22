# robinho-ai (Cloudflare Worker)

- `POST /chat` — the AI tutor (Google Gemini, with a free Workers AI backup model when Gemini is busy).
- `POST /partner` — Mr. Robinho AI, the standalone speaking partner at `/ai/` (Workers AI open models, no Google; code in `partner.js`). Optional secrets: `GROQ_API_KEY` (used first when it exists, to save the shared Cloudflare allowance; also backs up `/stt`), `OPENROUTER_API_KEY` (last backup) and `PARTNER_CODE` (makes the page private).
- `POST /plan` — the teacher behind «ساعة روبينيو» (`#hour`, code in `plan.js`): one step per call, the same models and limits as `/partner`, nothing is stored. The step `paper` reads a photo of handwriting with two readers and asks the learner where they disagree (10 photos per visitor every 10 minutes). Check it with the real AI on `/ai/plan-check.html`.
- `POST /tts` — natural English voice (Workers AI, Deepgram Aura), cached.
- Daily at 03:17 UTC — keeps the free Supabase database awake.

Only the academy site may call it, with a per-visitor limit. The `GEMINI_API_KEY` secret lives in Cloudflare.
Every push to `main` that changes this folder is deployed by Cloudflare Workers Builds.

Connected to Cloudflare Workers Builds on 2026-12-05.
- Daily at 03:17 UTC (07:17 Muscat) — "expression of the day" in Telegram, only if `TG_TOKEN` (secret) and `TG_CHAT` (e.g. `@robinho_english`) are set in Cloudflare → Workers → robinho-ai → Settings → Variables and Secrets. The bot must be an admin of the channel.
