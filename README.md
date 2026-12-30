# Claude Mastery 2027 registration page

Next.js 14 + Supabase.

1. Run `docs/specs/supabase-schema.sql` in your Supabase SQL Editor.
2. `cp .env.example .env.local` and fill in the values.
3. `npm install`, then `npm run dev`.

New sign-ups get an email with a calendar invite: see `docs/specs/confirmation-email.md`.

`npm test` runs the tests. View sign-ups in Supabase under Table Editor > registrations.
