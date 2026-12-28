import { NextResponse } from 'next/server';
import { allow } from '@/lib/rate-limit';
import { getSupabase } from '@/lib/supabase';
import { parseRegistration } from '@/lib/validation';

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (!allow(ip)) return fail('Too many attempts. Please try again in a minute.', 429);

  const body = await req.json().catch(() => null);
  if (!body) return fail('Invalid request.', 400);
  if (body.company) return NextResponse.json({ ok: true }); // honeypot

  const parsed = parseRegistration(body);
  if ('error' in parsed) return fail(parsed.error, 400);

  const db = getSupabase();
  if (!db) return fail('Registration is not available yet.', 503);

  const { error } = await db.from('registrations').insert(parsed.data);
  // 23505 = email already registered; answer the same as a new sign-up.
  if (error && error.code !== '23505') {
    console.error('registration insert failed', error.code);
    return fail('Something went wrong. Please try again.', 500);
  }
  return NextResponse.json({ ok: true });
}
