import { NextResponse } from 'next/server';
import { sendConfirmation } from '@/lib/confirmation';
import { allow } from '@/lib/rate-limit';
import { getSupabase } from '@/lib/supabase';
import { parseRegistration } from '@/lib/validation';

export const maxDuration = 30; // the confirmation email can take up to 20 s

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
  // New sign-ups only. A failed email leaves invited_at empty and never fails the registration.
  if (!error && (await sendConfirmation(parsed.data.email))) {
    const { error: markError } = await db
      .from('registrations')
      .update({ invited_at: new Date().toISOString() })
      .eq('email', parsed.data.email);
    if (markError) console.error('invited_at update failed', markError.code);
  }
  return NextResponse.json({ ok: true });
}
