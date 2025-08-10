# ContentBrain

AI-powered short-form video creation and publishing.

## Tech Stack
- Frontend: React + Vite + TypeScript + TailwindCSS + Framer Motion
- Backend: Node.js + Express + TypeScript + Prisma (PostgreSQL)
- Payments: Stripe
- Integrations: OpenAI-compatible API (GPT-5 placeholder), Meta Graph API (Instagram), Google Drive API

## Quick Start (Local)
1. Clone repo and cd into root
2. Copy `.env.example` to `apps/api/.env` and fill values
3. Start Postgres:
   ```bash
   docker compose up -d
   ```
4. Install deps and generate Prisma client:
   ```bash
   npm install
   npm --prefix apps/api run prisma:migrate
   ```
5. Run dev servers (web on 5173, api on 4000):
   ```bash
   npm run dev
   ```

## Deployment
- Frontend: Vercel/Netlify
- Backend: Render/Fly.io/Heroku; use a managed Postgres (Neon/Supabase/RDS)
- Set `FRONTEND_URL` and `BACKEND_URL` appropriately and Stripe webhook URL to `/webhooks/stripe`

## Stripe Plans (IDs to create in Stripe Dashboard)
Create Products/Prices with IDs and map them in `apps/api/src/config/pricing.ts`:
- Starter Spark (Free) — $0 — 2/week
- Creator Boost ($3) — 6/week
- Viral Pro ($7) — 15/month — Auto-post to Instagram — Best value
- Business Max ($15) — Unlimited — Priority

## Notes
- Instagram posting requires a Meta app, a long-lived access token, and a business account ID
- Google Drive requires a service account and folder permissions