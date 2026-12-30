# Spec: confirmation email with calendar invite

A new registration gets one email with a Zoom link per lesson and one calendar invite covering all three.

## Behaviour
| Case | Email | Response |
|---|---|---|
| new registration saved | sent, then `invited_at` is set | 200 |
| email already registered | not sent, so the form cannot be used to flood an inbox | 200 |
| honeypot, invalid input, database error | not sent | as before |
| email settings missing, or the script refuses, fails or takes over 20 s | logged, `invited_at` stays null | 200, the registration is kept |

People still waiting for an invite: `select email from registrations where invited_at is null`.

## Invite
- One repeating iCalendar event, `METHOD:REQUEST`, so mail apps can show Yes/No buttons.
- Starts Mon Jan 4 2027, 9:00 AM PST (17:00 UTC), 45 minutes, repeats every 2 days, 3 times: Mon, Wed, Fri.
- Each day has its own title and Zoom link (a `RECURRENCE-ID` entry). The series description lists all three links, for calendar apps that ignore per-day details.
- The UID is fixed. To correct an invite already sent, resend it with a higher `SEQUENCE`.
- Whether it is added without a click depends on the recipient's calendar settings.

## Email
The website builds the whole message, then posts it to a Google Apps Script web app that runs inside the sending account and hands it to Gmail. The sender (`GMAIL_USER`) is also the event organizer, so replies and Yes/No answers arrive there. Contains the three lessons, each with a Zoom button and an "Add to Google Calendar" button, and the invite as an attachment. It never repeats the name typed in the form, so nobody can use the form to send their own text to a stranger.

## Apps Script (`apps-script/`)
- `Code.js` is pasted into a project owned by the sending account. `appsscript.json` limits it to the `gmail.send` permission: it cannot read the mailbox.
- Request: `POST { secret, raw }`, where `raw` is the MIME message in padded base64url. Response: `{ ok: true }` or `{ ok: false, error }`. Apps Script cannot set a status code, so only `ok: true` counts as sent.
- The web app is reachable by anyone, so it sends only when `secret` matches the `SECRET` script property. With no `SECRET` set it refuses everything.
- Gmail takes recipients from the message's `To` line, so addresses containing list or quoting characters are refused before anything is sent.
- After editing the script, deploy a new version (Deploy > Manage deployments > Edit), which keeps the same URL.

### Setup
1. At script.google.com, signed in as the sending account: New project. In Project Settings, tick "Show appsscript.json manifest file in editor".
2. Run `node apps-script/setup.mjs secret`. In Project Settings > Script Properties, add `SECRET` and paste.
3. In the editor, replace the contents of `Code.gs` with `Code.js` and of `appsscript.json` with the file here. Save.
4. Deploy > New deployment > Web app, run as yourself, access "Anyone". Allow it to send email.
5. Copy the Web app URL and run `node apps-script/setup.mjs url`. Add the same settings to the hosting.

## Settings (server only)
| Variable | Value |
|---|---|
| `GMAIL_USER` | the Gmail address that owns the script |
| `MAIL_SCRIPT_URL` | the web app URL, ending in `/exec` |
| `MAIL_SCRIPT_SECRET` | a long random code, the same as the script's `SECRET` property |
| `ZOOM_URL_1`, `ZOOM_URL_2`, `ZOOM_URL_3` | the meeting link for each lesson, in order. They contain passcodes, so keep them out of git. While any contains `PLACEHOLDER`, production sends nothing |

## Database
`registrations.invited_at timestamptz` (null until the email is accepted by Gmail).

## Limits
Google's published limit for scripts on a free Gmail account is 100 email recipients a day. Above that, sign-ups are still saved and `invited_at` stays null. If the script answers after the 20 s limit, the email may have been sent although `invited_at` is null.
