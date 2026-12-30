import { readFileSync } from 'node:fs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LESSONS } from '@/lib/content';
import { buildInvite, googleCalendarUrl, startOf } from '@/lib/invite';

const { sendConfirmation } = await import('@/lib/confirmation');

const ZOOM = ['https://zoom.us/j/1?pwd=a,b', 'https://zoom.us/j/2?pwd=c', 'https://zoom.us/j/3?pwd=d'];
const invite = () => buildInvite({ to: 'ada@example.com', from: 'hello@example.org', zoomUrls: ZOOM });
const unfold = (ics: string) => ics.replace(/\r\n /g, '');

describe('calendar invite', () => {
  it('covers the three lesson days at the advertised time', () => {
    const shown = LESSONS.map((_, i) => {
      const at = startOf(i);
      const part = (o: Intl.DateTimeFormatOptions) => at.toLocaleString('en-US', { timeZone: 'America/Los_Angeles', ...o });
      return `${part({ weekday: 'short' })}, ${part({ month: 'short', day: 'numeric' })} ${part({ hour: 'numeric', minute: '2-digit' })} PST`;
    });
    expect(shown).toEqual(LESSONS.map((l) => `${l.day} ${l.time}`));
    expect(startOf(0).getUTCFullYear()).toBe(2027);
    expect(invite()).toContain('DTSTART:20270104T170000Z\r\nDTEND:20270104T174500Z\r\nRRULE:FREQ=DAILY;INTERVAL=2;COUNT=3');
  });
  it('gives each day its own lesson title and Zoom link', () => {
    const [series, ...days] = unfold(invite()).split('BEGIN:VEVENT').slice(1);
    expect(days).toHaveLength(3);
    ['20270104T170000Z', '20270106T170000Z', '20270108T170000Z'].forEach((at, i) => {
      expect(days[i]).toContain(`RECURRENCE-ID:${at}\r\nDTSTART:${at}`);
      expect(days[i]).toContain(`SUMMARY:${LESSONS[i].title.replace(/,/g, '\\,')}`);
      expect(days[i]).toContain(`LOCATION:${ZOOM[i].replace(/,/g, '\\,')}\r\n`);
    });
    // Apps that ignore the per-day details still show every link, and never one day's link on another day.
    for (const url of ZOOM) expect(series).toContain(url.replace(/,/g, '\\,'));
    expect(series).not.toContain('LOCATION:https');
  });
  it('invites the person who registered', () => {
    const ics = unfold(invite());
    expect(ics).toContain('METHOD:REQUEST');
    expect(ics).toMatch(/ATTENDEE;.*:mailto:ada@example\.com/);
    expect(ics).toMatch(/ORGANIZER;.*:mailto:hello@example\.org/);
  });
  it('keeps every line within the 75-byte limit', () => {
    for (const line of invite().split('\r\n')) expect(Buffer.byteLength(line)).toBeLessThanOrEqual(75);
  });
  it('builds a Google Calendar link for one lesson', () => {
    const p = new URL(googleCalendarUrl(1, ZOOM[1])).searchParams;
    expect(p.get('dates')).toBe('20270106T170000Z/20270106T174500Z');
    expect(p.get('text')).toBe(LESSONS[1].title);
    expect(p.get('location')).toBe(ZOOM[1]);
  });
});

const SCRIPT_URL = 'https://script.google.com/macros/s/test/exec';
const reply = (body: unknown) => new Response(typeof body === 'string' ? body : JSON.stringify(body));

describe('sendConfirmation', () => {
  const post = vi.fn<typeof fetch>();
  const sent = () => JSON.parse(String(post.mock.calls[0][1]?.body)) as { secret: string; raw: string };
  const mime = () => Buffer.from(sent().raw, 'base64url').toString('utf8');
  const decodedParts = () => mime().split(/\r\n--[^\r\n]+/).map((part) => {
    const [head, ...body] = part.split('\r\n\r\n');
    const text = body.join('\r\n\r\n');
    if (/encoding: base64/i.test(head)) return head + Buffer.from(text, 'base64').toString('utf8');
    if (/encoding: quoted-printable/i.test(head)) {
      return head + Buffer.from(text.replace(/=\r\n/g, '').replace(/=([0-9A-F]{2})/g, (_, h) => String.fromCharCode(parseInt(h, 16))), 'latin1').toString('utf8');
    }
    return part;
  });

  beforeEach(() => {
    post.mockReset().mockImplementation(async () => reply({ ok: true }));
    vi.stubGlobal('fetch', post);
    vi.stubEnv('GMAIL_USER', 'inst@example.org');
    vi.stubEnv('MAIL_SCRIPT_URL', SCRIPT_URL);
    vi.stubEnv('MAIL_SCRIPT_SECRET', 'test-secret');
    ZOOM.forEach((url, i) => vi.stubEnv(`ZOOM_URL_${i + 1}`, url));
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

  it('posts one email with the invite to the script', async () => {
    expect(await sendConfirmation('ada@example.com')).toBe(true);
    expect(post).toHaveBeenCalledTimes(1);
    expect(post.mock.calls[0][0]).toBe(SCRIPT_URL);
    expect(sent().secret).toBe('test-secret');
    expect(sent().raw).toMatch(/^[\w-]+={0,2}$/);
    expect(sent().raw.length % 4).toBe(0);
    expect(mime()).toMatch(/^From: Agentic AI Institute <inst@example\.org>\r$/m);
    expect(mime()).toMatch(/^To: ada@example\.com\r$/m);
    const parts = decodedParts();
    const html = parts.find((p) => /content-type: text\/html/i.test(p))!;
    const text = parts.find((p) => /content-type: text\/plain/i.test(p))!;
    for (const url of ZOOM) {
      expect(html).toContain(`href="${url}"`);
      expect(text).toContain(url);
    }
    const ics = unfold(parts.find((p) => /content-type: text\/calendar/i.test(p))!);
    expect(ics).toMatch(/method=REQUEST/i);
    expect(ics).toMatch(/ORGANIZER;.*:mailto:inst@example\.org/);
  });
  it.each(['eve@example.org,ada@example.com', 'eve,ada@example.com', '"eve"@example.com', 'a<b@example.com', 'a;b@example.com', 'a\r\nBcc:b@example.com'])(
    'refuses %j, which could add recipients', async (address) => {
      expect(await sendConfirmation(address)).toBe(false);
      expect(post).not.toHaveBeenCalled();
    });
  it.each(['GMAIL_USER', 'MAIL_SCRIPT_URL', 'MAIL_SCRIPT_SECRET', 'ZOOM_URL_1', 'ZOOM_URL_2', 'ZOOM_URL_3'])('does not send without %s', async (name) => {
    vi.stubEnv(name, '');
    expect(await sendConfirmation('ada@example.com')).toBe(false);
    expect(post).not.toHaveBeenCalled();
  });
  it('does not send a placeholder Zoom link in production', async () => {
    vi.stubEnv('ZOOM_URL_2', 'https://zoom.us/j/PLACEHOLDER');
    vi.stubEnv('NODE_ENV', 'production');
    expect(await sendConfirmation('ada@example.com')).toBe(false);
    expect(post).not.toHaveBeenCalled();
  });
  it.each([
    ['the script refuses', async () => reply({ ok: false, error: 'unauthorized' })],
    ['Google answers with an error page', async () => reply('<html>ada@example.com</html>')],
    ['the request fails', async () => { throw new Error('ada@example.com test-secret'); }],
  ])('reports failure when %s, without logging the address or secret', async (_, answer) => {
    post.mockImplementation(answer);
    expect(await sendConfirmation('ada@example.com')).toBe(false);
    const logged = vi.mocked(console.error).mock.calls.flat().join(' ');
    expect(logged).toContain('confirmation email failed');
    expect(logged).not.toMatch(/ada@example\.com|test-secret/);
  });
});

describe('Apps Script', () => {
  const run = (secret: string | null, body: string, send = vi.fn()) => {
    const doPost = new Function('PropertiesService', 'Gmail', 'ContentService', `${readFileSync('apps-script/Code.js', 'utf8')}\nreturn doPost;`)(
      { getScriptProperties: () => ({ getProperty: (k: string) => (k === 'SECRET' ? secret : null) }) },
      { Users: { Messages: { send } } },
      { MimeType: { JSON: 'json' }, createTextOutput: (t: string) => ({ setMimeType: () => t }) },
    );
    return { answer: JSON.parse(doPost({ postData: { contents: body } })), send };
  };
  beforeEach(() => { vi.spyOn(console, 'error').mockImplementation(() => {}); });
  afterEach(() => { vi.restoreAllMocks(); });

  it('sends the message when the secret matches', () => {
    const { answer, send } = run('s3', JSON.stringify({ secret: 's3', raw: 'abc=' }));
    expect(answer).toEqual({ ok: true });
    expect(send.mock.calls).toEqual([[{ raw: 'abc=' }, 'me']]);
  });
  it.each([
    ['a wrong secret', 's3', { secret: 'no', raw: 'abc=' }],
    ['no secret in the request', 's3', { raw: 'abc=' }],
    ['no SECRET property set', null, { secret: null, raw: 'abc=' }],
    ['an empty SECRET property', '', { secret: '', raw: 'abc=' }],
  ])('refuses with %s', (_, secret, body) => {
    const { answer, send } = run(secret, JSON.stringify(body));
    expect(answer).toEqual({ ok: false, error: 'unauthorized' });
    expect(send).not.toHaveBeenCalled();
  });
  it('answers with an error for bad input or a Gmail failure', () => {
    expect(run('s3', 'not json').answer).toEqual({ ok: false, error: 'failed' });
    const failing = vi.fn(() => { throw new Error('quota'); });
    expect(run('s3', JSON.stringify({ secret: 's3', raw: 'abc=' }), failing).answer).toEqual({ ok: false, error: 'failed' });
  });
  it('asks Google only for permission to send', () => {
    expect(JSON.parse(readFileSync('apps-script/appsscript.json', 'utf8')).oauthScopes).toEqual(['https://www.googleapis.com/auth/gmail.send']);
  });
});
