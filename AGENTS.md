# Memory

## Project Overview
Static leaderboard for CFCC competition. Next.js (apps/web) with serverless API routes. Data exported from sqlite.db to JSON at build time.

## Architecture
- **apps/web**: Next.js app with API routes under `src/app/api/leaderboard`
- **apps/web/data/**: sqlite.db source + export.ts + pre-exported JSON files (rd1.json, rd2.json, rd3.json, physical.json, total.json)
- No Elysia API, no WebSocket, no MySQL sync, no Bun server

## Key Commands
- `bun apps/web/data/export.ts` — refresh JSON from sqlite.db
- `bun apps/web run build` — export + next build
- `bun apps/web run dev` — local dev server

## Data Flow
sqlite.db (apps/web/data/) → data/export.ts (build time) → data/*.json → API route → HTTP fetch → frontend

## Deployment
Vercel (apps/web as root directory). `data:export` runs automatically during build.
