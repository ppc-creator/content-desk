# Content Desk

Two-channel YouTube content planner for Michael Elliott's Upwork (@michaelelliottai)
and Google Ads (@MichaelElliottPPC) channels. Shared boards, drag-and-drop
scheduling, an AI generator that writes record-ready scripts + SEO packages, film-day
view, thumbnails, and performance tracking.

This repo deploys to Netlify as a real web app with a shared team board.

## What runs where
- **Front end**: React + Vite, built to `dist/`.
- **AI generator**: `netlify/functions/generate.js` proxies to Anthropic so the API
  key stays server-side. The browser calls `/api/generate`.
- **Shared board**: `netlify/functions/board.js` stores each channel's cards in
  Netlify Blobs. The browser calls `/api/board?channel=upwork|ppc`.

## One-time setup

1. Push this folder to a Git repo (GitHub etc).
2. In Netlify: **Add new site -> Import from Git**, pick the repo.
   Build settings are read from `netlify.toml` (build `npm run build`, publish `dist`).
3. Add an environment variable in **Site settings -> Environment variables**:
   - `ANTHROPIC_API_KEY` = your Anthropic API key (from console.anthropic.com).
4. Netlify Blobs needs no setup on the paid tier; on newer Netlify accounts it is
   enabled automatically for functions. If board saving 500s, enable Blobs for the site.
5. Deploy. The site URL is what the team bookmarks.

## Team access (login)
This build is open to anyone with the URL. To gate it to your team, enable
**Netlify Identity** (Site settings -> Identity -> Enable), turn on
**invite-only**, and invite teammates by email. Then add Identity's widget or
protect the functions. (If you want, this can be wired in as a next step; the code
is structured so auth slots in without touching the board/generator logic.)

## Local development
```
npm install
netlify dev     # runs Vite + the functions together (needs Netlify CLI)
```
Without the Netlify CLI, `npm run dev` serves the front end but the `/api/*`
functions won't run.

## Cost note
The generator uses the Anthropic API, billed per use to the key in
`ANTHROPIC_API_KEY`. Scripts are the heaviest calls (three passes each). Costs are
modest for a two-person publishing cadence but are real, unlike the free in-Claude
prototype.

## Swapping storage later
`netlify/functions/board.js` is the only data layer. To move to Supabase or
Postgres, reimplement GET/PUT there; the front end and generator are untouched.
