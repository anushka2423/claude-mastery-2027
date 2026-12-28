import { beforeEach, describe, expect, it, vi } from 'vitest';
import { allow } from '@/lib/rate-limit';
import { parseRegistration } from '@/lib/validation';

const insert = vi.fn();
let configured = true;
vi.mock('@/lib/supabase', () => ({ getSupabase: () => (configured ? { from: () => ({ insert }) } : null) }));
const { POST } = await import('@/app/api/register/route');

const good = { fullName: ' Ada ', email: 'Ada@Example.com ', role: 'Other' };
let n = 0;
const send = (body: unknown, ip = `10.0.0.${n++}`) =>
  POST(new Request('http://localhost/api/register', {
    method: 'POST', headers: { 'x-forwarded-for': ip },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  }));

beforeEach(() => { configured = true; insert.mockReset().mockResolvedValue({ error: null }); });

describe('parseRegistration', () => {
  it('trims and lower-cases', () => {
    expect(parseRegistration(good)).toEqual({ data: { full_name: 'Ada', email: 'ada@example.com', role: 'Other' } });
  });
  it.each([{ ...good, fullName: ' ' }, { ...good, email: 'nope' }, { ...good, role: 'CEO' }, null])('rejects %o', (b) => {
    expect(parseRegistration(b)).toHaveProperty('error');
  });
});

describe('rate limit', () => {
  it('blocks the sixth hit, then recovers', () => {
    for (let i = 0; i < 5; i++) expect(allow('k', 5, 1000, 0)).toBe(true);
    expect(allow('k', 5, 1000, 1)).toBe(false);
    expect(allow('k', 5, 1000, 2000)).toBe(true);
  });
});

describe('POST /api/register', () => {
  it('saves a valid sign-up', async () => {
    expect((await send(good)).status).toBe(200);
    expect(insert).toHaveBeenCalledWith({ full_name: 'Ada', email: 'ada@example.com', role: 'Other' });
  });
  it('treats a duplicate email as success', async () => {
    insert.mockResolvedValue({ error: { code: '23505' } });
    expect((await send(good)).status).toBe(200);
  });
  it('hides database errors', async () => {
    insert.mockResolvedValue({ error: { code: 'XX000', message: 'secret detail' } });
    const res = await send(good);
    expect(res.status).toBe(500);
    expect(await res.text()).not.toContain('secret detail');
  });
  it('rejects bad input and bad JSON', async () => {
    expect((await send({ ...good, email: 'x' })).status).toBe(400);
    expect((await send('{')).status).toBe(400);
    expect(insert).not.toHaveBeenCalled();
  });
  it('ignores honeypot submissions', async () => {
    expect((await send({ ...good, company: 'bot' })).status).toBe(200);
    expect(insert).not.toHaveBeenCalled();
  });
  it('returns 503 without configuration', async () => {
    configured = false;
    expect((await send(good)).status).toBe(503);
  });
});
