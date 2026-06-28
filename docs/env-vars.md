# Environment variables

Every variable the app reads, what it's for, and which stage introduces it.
Copy `.env.example` → `.env.local` and fill values. Never commit real secrets.

## Active now (Stage 1)

| Variable | Scope | Required | Description |
|---|---|---|---|
| `BACKEND_URL` | Frontend (server-only) | No (Stage 1) | URL the Next.js proxy routes forward to. Defaults to `http://localhost:4000`. Not used until the backend exists. |

## Planned (added with their stage)

These are documented up front so the full surface is visible. They are **not**
needed for Stage 1 and live in `backend/.env` once the Fastify workspace is added.

| Variable | Scope | Description |
|---|---|---|
| `FRONTEND_URL` | Backend | Allowed CORS origin(s), comma-separated. |
| `LLM_API_KEY` | Backend | Anthropic API key for Claude calls. |
| `SUPABASE_URL` | Backend | Supabase project URL. |
| `SUPABASE_SERVICE_ROLE_KEY` | Backend | Supabase service-role key (server-only, never exposed). |

> The list will grow as features land (Groq, Jina, Exa, Voyage, per-feature LLM
> overrides). Each addition must be reflected here **and** in `.env.example`.

## Rules

- Only env-access files read `process.env` (frontend: `shared/env/*`; backend:
  `main.ts` + `config/llm.ts`). Everything else receives config as arguments.
- Add any new var to **both** `.env.example` and this file in the same PR.
