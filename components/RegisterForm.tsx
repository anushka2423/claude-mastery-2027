'use client';
import { FormEvent, useState } from 'react';
import { LESSONS } from '@/lib/content';
import { ROLES } from '@/lib/validation';

export default function RegisterForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      if (res.ok) return setStatus('done');
      setError((await res.json()).error);
    } catch {
      setError('Could not reach the server. Please try again.');
    }
    setStatus('idle');
  }

  if (status === 'done') {
    return (
      <div role="status">
        <p className="sub"><b>You&apos;re on the list.</b> One more step: confirm your seat for each lesson on Maven to get the Zoom link.</p>
        {LESSONS.map((l) => (
          <a key={l.url} className="confirm" href={l.url} target="_blank" rel="noopener">{l.day} · {l.short} ↗</a>
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <label htmlFor="reg-name">Full name</label>
      <input id="reg-name" name="fullName" placeholder="Your name" autoComplete="name" maxLength={120} required />
      <label htmlFor="reg-email">Email</label>
      <input id="reg-email" name="email" type="email" placeholder="you@email.com" autoComplete="email" maxLength={254} required />
      <label htmlFor="reg-role">Current role</label>
      <select id="reg-role" name="role">
        {ROLES.map((r) => <option key={r}>{r}</option>)}
      </select>
      <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" className="btn btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Registering…' : 'Register for free ↗'}
      </button>
      <p className="note">By registering, you agree to Maven&apos;s Terms and Privacy Policy. The Zoom link is sent on sign-up, not shown on this page.</p>
    </form>
  );
}
