# High-level design: Claude Mastery 2027 registration page

## Stack
- Next.js 14 (App Router), React 18, TypeScript
- Supabase (Postgres) for registrations
- Google Apps Script (`apps-script/`) in the Gmail account sends the confirmation email; Nodemailer builds it
- Plain CSS (tokens in docs/design.md), Vitest for tests

## Flow
Browser form -> POST /api/register -> validate -> Supabase `registrations` -> confirmation email with calendar invite (Gmail) -> success panel with Maven lesson links.
The home page is server rendered and reads the registration count.

## Security
- Only the server talks to the database, with the secret key. RLS is on with no public policies.
- Server-side validation, honeypot field, per-IP rate limit (in memory, per server instance).
- A repeat email gets the same response as a new one, so the form cannot reveal who registered.

## Out of scope
Auth, admin screen (use the Supabase table editor), reminder emails, deployment.
