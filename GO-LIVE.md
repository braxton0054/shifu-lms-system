# Shifu LMS — Go-Live Notes

These notes come from pages 9, 10 and 140 of `shifu-lms-code-print.pdf`.
The app can now boot, load the home page, and use sign-up / sign-in / email verification.
All 72 printed files are now populated, so the full UI (including sidebar, dialogs,
selects and tables) can render without missing-module errors.

## 1. Environment variables (`.env` in the project root)

```env
DATABASE_URL=YOUR_POSTGRES_CONNECTION_STRING_HERE
BETTER_AUTH_SECRET=YOUR_LONG_RANDOM_TEXT_HERE
BETTER_AUTH_URL=http://localhost:3000
GITHUB_CLIENT_ID=YOUR_GITHUB_CLIENT_ID_HERE
GITHUB_CLIENT_SECRET=YOUR_GITHUB_CLIENT_SECRET_HERE
RESEND_API_KEY=YOUR_RESEND_API_KEY_HERE
RESEND_FROM_EMAIL="ShifuLMS <onboarding@resend.dev>"
```

- `BETTER_AUTH_SECRET`: at least 32 random characters (the build warns if it is shorter).
  Generate one with `npx @better-auth/cli secret` (or `npx auth secret`).
- GitHub OAuth App (GitHub → Settings → Developer settings → OAuth Apps → New):
  - Homepage URL: `http://localhost:3000`
  - Callback URL: `http://localhost:3000/api/auth/callback/github`
- Resend: the current account has **no verified domain**, so `onboarding@resend.dev`
  only delivers to Resend test addresses (e.g. `delivered@resend.dev`) or the account
  owner's address. Verify a domain at <https://resend.com/domains> and set
  `RESEND_FROM_EMAIL="ShifuLMS <no-reply@your-domain.com>"` before real users sign up.
- Never commit `.env` (`.gitignore` already blocks it).

## 2. Install and run

```bash
npm install
npx prisma generate      # creates the client in lib/generated/prisma
npx prisma db push       # creates the tables in PostgreSQL
npm run dev              # http://localhost:3000
```

Run `npx prisma generate` again whenever `prisma/schema.prisma` changes.

## 3. Going live (Vercel or any host)

1. Add the same variables in the host dashboard, but set:
   - `BETTER_AUTH_URL=https://your-domain.com`
   - GitHub callback URL: `https://your-domain.com/api/auth/callback/github`
2. The Prisma client is generated into `lib/generated/prisma` and is not committed.
   `npm run build` is only `next build`, so make sure the host runs:
   ```bash
   npx prisma generate && next build
   ```
   (e.g. change the build script to `prisma generate && next build`, or add `"postinstall": "prisma generate"`).
3. Run `npx prisma db push` (or migrations) once against the production database.
4. Add your real images at the paths from page 140:
   `app/favicon.ico`, `public/file.svg`, `public/globe.svg`, `public/next.svg`,
   `public/vercel.svg`, `public/window.svg` (the SVGs already exist).

## 4. File status

All 72 files from the handout are now in place, including every `components/ui/*` file
(sidebar, dialog, drawer, select, table, tabs, tooltip, skeleton, etc.), the auth flow,
the public pages and the config files.

`app/(public)/_components/header.tsx` and `footer.tsx` are **empty on purpose** in the original
(the handout prints them as “(empty file)”), so leave them empty.

## 5. Fixes applied so the UI builds and runs cleanly

These files were typed with errors (or with versions that no longer match Next 16.4), so they were corrected:

- `prisma/schema.prisma` — was misspelled throughout (`gererate`, `databse`, `modele`, `Datetime`…).
  Replaced with the handout version, then `npx prisma generate` was run.
- `prisma` CLI — was 7.10.1 while `@prisma/client` was 6.19.3. Pinned `prisma` to `^6.19.0`
  (handout version) and approved its install scripts.
- `next.config.ts` — removed the `turbopack.rules` CSS loader (`@tailwindcss/turbopack` was not installed;
  `postcss.config.mjs` already handles Tailwind). Kept `cacheComponents` and `partialPrefetching`.
- `app/(auth)/sign-in`, `verify-email`, `email-verified` — added `export const instant = false` because
  with `cacheComponents` on, routes that read the session cannot be prerendered.
- `lib/env.ts` — restored `BETTER_AUTH_SECRET`; added `RESEND_FROM_EMAIL` (also added to `.env`).
- `lib/auth-client.ts` — `baseURL` must be the origin (`http://localhost:3000`), not `.../api/auth`.
- `lib/db.ts` — imports the generated client (`./generated/prisma/client`).
- `hooks/use-mobile.ts` — rewrote the broken file (it referenced undefined `mql` / `onChange` and
  exported the wrong name).
- `types/index.ts` / `constants/index.ts` — `TFeaturesList` naming and a missing comma fixed.
- `schemas/signInSchema.ts` / `signUpSchema.ts` — exported `SignInType` / `SignUpType` (the forms import these).

`npx tsc --noEmit` and `npm run build` both pass.

## 6. Email verification status

Tested end-to-end on 2026-12-04:

- Signup creates an unverified user and triggers the Resend email.
- Clicking the emailed link marks the user verified, signs them in, and redirects to
  `/email-verified`.
- `/dashboard` loads after verification.
- Unverified users are redirected from `/dashboard` to `/verify-email`.
- The “Resend Verification Email” button sends another working link.
- Sign-in works after verification.

In development, if Resend rejects the recipient (for example a normal Gmail address
while no domain is verified), `lib/auth.ts` prints the verification URL to the terminal
instead of hiding the failure. In production it throws so the misconfiguration is
visible in the logs.
