# Low-level design: registration

## User flow
Fill name, email, role -> submit -> button shows "Registering..." -> success panel, or inline error with the typed values kept.

## Data
`registrations(id, full_name, email unique, role, created_at, invited_at)`. See docs/specs/supabase-schema.sql.

## API: POST /api/register
Body `{ fullName, email, role, company? }` (`company` is the honeypot).
| Case | Status |
|---|---|
| saved, or email already registered | 200 `{ok:true}` |
| honeypot filled | 200, nothing saved |
| bad JSON or invalid field | 400 `{error}` |
| too many requests | 429 |
| database not configured | 503 |
| database error | 500, generic message |

Email is trimmed and lower-cased before saving.
A new registration also triggers the confirmation email. It never changes the response. See docs/specs/confirmation-email.md.

## Components
- `app/page.tsx` (server): page content and count
- `components/RegisterForm.tsx` (client): form and states

## Edge cases
Count unavailable or zero: the "Join N students" line is hidden.
