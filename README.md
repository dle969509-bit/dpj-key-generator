# DPJ Key Generator

Next.js starter project, deployable to Vercel.

## Run locally

1. Install Node.js 18.17+.
2. Copy `.env.example` to `.env.local`.
3. Set `LINK4M_URL`, `LINK4M_CALLBACK_SECRET`, and `NEXT_PUBLIC_SITE_URL`.
4. Run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Upload this project to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Add the environment variables from `.env.example` in Project Settings → Environment Variables.
4. Deploy.

## Important: Link4M integration

This project intentionally does **not** pretend that a user completed Link4M. The callback route uses a generic HMAC-signed callback contract as a secure integration example. It is **not** Link4M's confirmed native API format.

Before production, adapt `app/api/session/route.ts` and `app/api/callback/route.ts` to the official Link4M API/callback documentation available for your account. Never trust a `?verified=1` parameter or a client-side button as proof of completion.

The included in-memory session store is only for local demonstration. Vercel serverless instances do not guarantee shared memory or persistence. For production, replace `lib.ts` storage with Redis (for example Upstash) or a database, and use atomic writes so each session receives exactly one key.

Keep API secrets in Vercel Environment Variables. Do not put them in frontend code.
