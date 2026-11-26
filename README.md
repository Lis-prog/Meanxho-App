# Menaxho

A personal money management application. This version does not include banking integration.

This folder contains the project. You manage Git whenever you want from this folder. No branch or commit is required from Cursor.

## MVP Features

- Accounts: registration, login, logout, password reset, and account deletion
- Albanian and English
- Currencies: EUR, ALL, MKD, USD, and GBP
- Short onboarding (salary, rent, loan, subscription, and savings goal)
- Quick expense entry by category
- Monthly and one-time income
- Recurring bills: mark them as paid when you pay them; they are not posted automatically
- Loans: monthly installment and remaining balance
- Savings goals and monthly targets
- Category budgets with 75%, 100%, and over-limit indicators
- Dashboard: income, expenses, remaining balance, unpaid bills, and the amount available to spend per day
- History, weekly/monthly/yearly reports, and a “What if I spent less?” simulation

Password reset emails use Resend. Configure `RESEND_API_KEY`, a verified sender in
`RESET_EMAIL_FROM`, and `APP_ORIGIN` before enabling password resets in production.
Reset tokens are never written to application logs.

Login, registration, and password-reset limits are stored in PostgreSQL so they are
shared across serverless instances. Logging out invalidates all active sessions for
that account.

## Run with Docker

Docker Desktop must be open.

In PowerShell, inside this folder, run:

```powershell
copy .env.example .env
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000).

In `.env`, `SESSION_SECRET` must contain at least 32 characters. Replace the example value.

To test password-reset email locally, configure a Resend API key and a sender address
verified with Resend. Do not use the example sender address in production.

## Deploying

The app can run on a Next.js host such as Vercel with a managed PostgreSQL database.
Set `DATABASE_URL` to Supabase's transaction-pooler URL (port `6543`, with
`pgbouncer=true`) and `DIRECT_URL` to its session-pooler or direct URL (port `5432`).
Prisma uses `DIRECT_URL` for schema migrations and `DATABASE_URL` for app traffic.
Also configure `SESSION_SECRET`, `APP_ORIGIN` (the HTTPS production URL),
`RESEND_API_KEY`, and a Resend-verified `RESET_EMAIL_FROM` in Vercel. Run
`npx prisma migrate deploy` against the production database before serving traffic.
Keep secrets out of source control.

For the first Supabase migration, run this from PowerShell in the project folder
and paste the Supabase session-pooler/direct connection string only into the local
prompt (not into chat or source control):

```powershell
$env:DIRECT_URL = Read-Host "Supabase direct/session-pooler connection string"
npx.cmd prisma migrate deploy
Remove-Item Env:DIRECT_URL
```

In Vercel, set the same `DIRECT_URL` and the transaction-pooler `DATABASE_URL` for
Production. For Resend, create an API key and verify the sender domain before setting
`RESEND_API_KEY` and `RESET_EMAIL_FROM`.

The database listens on port **5433** on your PC to avoid conflicts with another PostgreSQL instance on port 5432. Inside Docker, the application communicates with the database on its internal port 5432.

To stop the application:

```powershell
docker compose down
```

Database data remains in the `menaxho_pg` volume until you remove it with `docker compose down -v`.

## Development Setup (Optional)

Run only the database in Docker and Next.js on your PC:

```powershell
copy .env.example .env
npm install
docker compose up -d db
npx prisma generate
npx prisma migrate deploy
npm run dev
```

## Tests

```powershell
npm test
```

## Documentation

- [docs/MVP.md](docs/MVP.md) — what is and is not included in this version
- [docs/DECISIONS.md](docs/DECISIONS.md) — money-engine decisions

## What Is Not Included

Banking, AI, investments, cryptocurrencies, taxes, family accounts, a native application, or internet hosting.
