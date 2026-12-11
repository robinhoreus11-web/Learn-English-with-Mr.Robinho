# robinho-ai (Cloudflare Worker)

- `POST /chat` — the AI tutor (Google Gemini, with a free Workers AI backup model when Gemini is busy).
- `POST /tts` — natural English voice (Workers AI, Deepgram Aura), cached.
- Daily at 03:17 UTC — keeps the free Supabase database awake.

Only the academy site may call it, with a per-visitor limit. The `GEMINI_API_KEY` secret lives in Cloudflare.
Every push to `main` that changes this folder is deployed by Cloudflare Workers Builds.

Connected to Cloudflare Workers Builds on 2026-12-05.
- Daily at 03:17 UTC (07:17 Muscat) — "expression of the day" in Telegram, only if `TG_TOKEN` (secret) and `TG_CHAT` (e.g. `@robinho_english`) are set in Cloudflare → Workers → robinho-ai → Settings → Variables and Secrets. The bot must be an admin of the channel.
