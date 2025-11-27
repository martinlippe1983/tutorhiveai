# TutorHiveAI – AI Agent Instructions

## What This Repo Is Building
- MVP for a parent-managed tutoring web app: Next.js (App Router) frontend + Supabase backend + OpenAI for tutoring + Resend for email.
- Parents authenticate, manage child profiles, launch AI-led sessions; weekly Edge Function emails summarise activity.

## Current Layout & Key Files
- `MVP_Requirements.md` captures the definitive product + data model; treat it as the source of truth.
- `supabase/config.toml` configures the local Supabase project (ports, enabled services, weekly-summary function wiring).
- `supabase/functions/weekly-summary/index.ts` is a scaffolded Edge Function; expand it into the cron-driven summary sender.
- Expect the Next.js app (App Router) under `app/` with API routes in `app/api/**` when created; no frontend code exists yet.

## Data & Auth Model (per requirements doc)
- Tables: `profiles`, `children`, `tutors`, `sessions`, `messages`, optional `scores`, `summaries`.
- All tables enforce RLS tied to `auth.uid()`; write policies mirroring the SQL snippets in the requirements file.
- Seed three tutors (`maths_ks1`, `maths_ks2`, `spag_ks2`) with curriculum-safe system prompts.

## Core Flows to Implement
- **Parent dashboard**: list children, allow create/edit/delete, launch tutor sessions.
- **Session chat** (`/app/api/tutor`): validate ownership, fetch context (child+tutor), call OpenAI, persist both user + assistant messages.
- **Weekly summary**: scheduled Edge Function filters last-7-day activity, builds per-child summaries, calls OpenAI for prose, emails via Resend, optionally stores in `summaries`.

## Patterns & Integration Points
- Use Supabase JS client for browser actions; use service-role key (server-side) inside API routes and Edge Functions.
- Pass child metadata (key stage, year group) + tutor prompt into OpenAI calls; enforce safeguarding language before sending user content.
- Prefer streaming chat responses on the frontend if possible, but ensure full message is saved to `messages` once complete.

## Dev Workflow & Tooling
- Run `supabase start` for local stack; inspect emails via Inbucket at port 54324.
- Use `supabase functions serve weekly-summary --env-file supabase/.env` for local iteration, then `supabase functions deploy weekly-summary` when ready.
- Plan to scaffold Next.js via `npx create-next-app@latest`; configure `.env.local` with Supabase anon keys + OpenAI/Resend secrets.
- Keep Edge Functions Deno-compatible (no Node APIs); import maps via `deno.json`.

## Environment Secrets
- Frontend: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Server/API/Functions: `SUPABASE_SERVICE_ROLE_KEY`, `OPENAI_API_KEY`, `RESEND_API_KEY` (plus any cron secrets).

## Quality & Safety Expectations
- Enforce curriculum-safe responses and refusal handling directly in system prompts and fallback logic.
- Log key steps inside Edge Functions for Supabase dashboard visibility; sanitise logs (no child PII beyond IDs).
- Keep UX accessible (high contrast, large fonts) and mobile-responsive per requirements.
