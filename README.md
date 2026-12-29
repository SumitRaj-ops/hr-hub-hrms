# HR HUB HRMS

A single-company Human Resource Management System.

## Technology
- Next.js App Router
- TypeScript
- Tailwind CSS
- Neon PostgreSQL (database integration in a later step)
- Railway (deployment in a later step)

## Product scope
This repository is for HRMS only. It is single-company by design and does not include a job portal, calling system, or multi-company tenancy.

## Local development
1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` when database integration is added.
4. Run `npm run dev`.
5. Open http://localhost:3000.

Never commit credentials, API keys, database URLs, or production secrets. Use deployment environment variables.
