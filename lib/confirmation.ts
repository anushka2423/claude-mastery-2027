import 'server-only';
import nodemailer from 'nodemailer';
import { LESSONS } from '@/lib/content';
import { buildInvite, googleCalendarUrl } from '@/lib/invite';

const attr = (url: string) => url.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

// Mail apps ignore stylesheets, so styles are inline. Values come from docs/design.md.
const FONT = "font-family:'Golos Text',Arial,sans-serif";
const button = (href: string, label: string, style: string) =>
  `<a href="${attr(href)}" style="display:inline-block;margin:12px 8px 0 0;padding:9px 16px;border-radius:4px;font-size:15px;text-decoration:none;${style}">${label}</a>`;

function emailHtml(zoomUrls: string[]) {
  const lessons = LESSONS.map((l, i) => `
      <tr><td style="padding:18px 0;border-top:1px solid #e3e8f0;font-size:16px;line-height:1.45">
        <span style="color:#0a66c2;font-size:14px">${l.day} · ${l.time} · 45 min</span><br><b>${l.title}</b><br>
        ${button(zoomUrls[i], 'Join on Zoom', 'background:#006fff;color:#ffffff')}${button(googleCalendarUrl(i, zoomUrls[i]), 'Add to Google Calendar', 'background:#f7faff;color:#04275e')}
      </td></tr>`).join('');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>You're registered</title></head>
<body style="margin:0;background:#f7faff;color:#0c111d;${FONT}">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:24px 12px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:20px">
      <tr><td style="padding:32px 28px;background:#04275e;border-radius:20px 20px 0 0;color:#ffffff">
        <div style="font-size:14px;color:#73b0ff">Claude Mastery 2027</div>
        <h1 style="margin:6px 0 0;font:500 28px/1.2 Geist,Arial,sans-serif;letter-spacing:-.03em">You're registered for all 3 live lessons</h1>
      </td></tr>
      <tr><td style="padding:24px 28px 28px">
        <p style="margin:0 0 20px;font-size:16px;line-height:1.55">We're looking forward to seeing you! Accept the invite and all three lessons, with their Zoom links, will be in your calendar.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:8px">${lessons}
        </table>
        <p style="margin:12px 0 0;font-size:13px;line-height:1.5;color:#5b6475">You got this email because this address was used to register for Claude Mastery 2027. If that wasn't you, you can ignore it. Independent, not affiliated with Anthropic.</p>
      </td></tr>
    </table>
  </td></tr></table>
</body></html>`;
}

const emailText = (zoomUrls: string[]) => `You're registered for all 3 live lessons of Claude Mastery 2027.

${LESSONS.map((l, i) => `${l.day}, ${l.time} (45 min): ${l.title}
Join on Zoom: ${zoomUrls[i]}
Add to Google Calendar: ${googleCalendarUrl(i, zoomUrls[i])}`).join('\n\n')}

You got this email because this address was used to register. If that wasn't you, you can ignore it.`;

// Gmail reads recipients from the To line, so anything that could turn one address into several is refused.
const SINGLE_ADDRESS = /^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z0-9.-]+$/i;

// Resolves to whether the email was sent. Never throws: a registration must not fail because of it.
export async function sendConfirmation(to: string): Promise<boolean> {
  const { GMAIL_USER: user, MAIL_SCRIPT_URL: url, MAIL_SCRIPT_SECRET: secret, NODE_ENV } = process.env;
  const zoomUrls = LESSONS.map((_, i) => process.env[`ZOOM_URL_${i + 1}`] ?? '');
  if (!user || !url || !secret || zoomUrls.includes('') || (NODE_ENV === 'production' && zoomUrls.some((u) => u.includes('PLACEHOLDER')))) {
    console.error('confirmation email not sent: GMAIL_USER, MAIL_SCRIPT_URL, MAIL_SCRIPT_SECRET or a ZOOM_URL is not set');
    return false;
  }
  if (!SINGLE_ADDRESS.test(to)) {
    console.error('confirmation email not sent: unsupported characters in the address');
    return false;
  }
  try {
    // Builds the message only. The Apps Script in apps-script/ sends it.
    const { message } = await nodemailer.createTransport({ streamTransport: true, buffer: true, newline: 'windows' }).sendMail({
      from: { name: 'Agentic AI Institute', address: user },
      to,
      subject: "You're registered: Claude Mastery 2027 (Zoom links and calendar invite)",
      html: emailHtml(zoomUrls),
      text: emailText(zoomUrls),
      icalEvent: { method: 'REQUEST', filename: 'invite.ics', content: buildInvite({ to, from: user, zoomUrls }) },
    });
    const raw = (message as Buffer).toString('base64').replace(/\+/g, '-').replace(/\//g, '_');
    const res = await fetch(url, { method: 'POST', body: JSON.stringify({ secret, raw }), cache: 'no-store', signal: AbortSignal.timeout(20_000) });
    // Apps Script answers 200 even for errors, sometimes with an HTML page.
    const answer = await res.json().catch(() => null);
    if (answer?.ok === true) return true;
    console.error('confirmation email failed', answer?.error === 'unauthorized' ? 'unauthorized' : `script error, HTTP ${res.status}`);
  } catch (e) {
    // The name only: a message could contain the recipient's address.
    console.error('confirmation email failed', (e as Error).name);
  }
  return false;
}
