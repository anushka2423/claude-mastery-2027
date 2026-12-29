import Arrow from '@/components/Arrow';
import HeroWaves from '@/components/HeroWaves';
import Lesson from '@/components/Lesson';
import RegisterForm from '@/components/RegisterForm';
import { BOOK_CALL, LESSONS, LINKEDIN } from '@/lib/content';
import { getRegistrationCount } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const count = await getRegistrationCount();
  const noun = count === 1 ? 'student' : 'students';

  return (
    <>
<header className="nav">
  <div className="wrap">
    <a className="nav-logo" href="#top"><img src="/assets/logo-light.png" alt="Agentic AI Institute" /></a>
    <nav className="nav-links" aria-label="Lessons">
      {LESSONS.map((l) => (
        <a key={l.id} href={`#${l.id}`} title={l.title}>
          {l.nav}
        </a>
      ))}
    </nav>
    <a className="btn" href="#register">Register for free <Arrow /></a>
  </div>
</header>

<main>
<section className="hero" id="top">
  <HeroWaves />
  <div className="wrap">
    <div className="hero-copy">
      <div className="badge">Free series</div>
      <h1>Claude Mastery 2027: <span>A New Year Resolution Series</span></h1>
      <p className="desc">Three live Lightning Lessons to kick off 2027: run Claude multi-agent workflows, map your path to Claude certification, and see exactly how one instructor got 100 students certified.</p>
      <div className="meta">
        <div>Jan 4 – Jan 8, 2027</div>
        <div>Virtual (Zoom)</div>
        <div>Free</div>
      </div>
      {count ? <div className="proof">Join <b>{count} {noun}</b> already registered</div> : null}
    </div>

    <div className="card" id="register">
      <h2>Save your seat — it's free</h2>
      <p className="sub">Register once for all 3 sessions.</p>
      <RegisterForm />
    </div>

    <ol className="schedule" aria-label="Schedule">
      {LESSONS.map((l) => {
        const [weekday, date] = l.day.split(', ');
        return (
          <li key={l.id}>
            <a href={`#${l.id}`}>
              <b>{date}</b>
              <span><strong>{l.short}</strong>{weekday} · {l.time}</span>
              <Arrow />
            </a>
          </li>
        );
      })}
    </ol>
  </div>
</section>

<section className="intro">
  <div className="wrap">
    <div className="photo"><img src="/assets/mahesh.png" alt="Mahesh Yadav" /></div>
    <div>
      <div className="label">Your instructor</div>
      <h2>Mahesh Yadav</h2>
      <div className="role">AI Product Leader</div>
      <ul className="logos">
        {['Google', 'Meta', 'Microsoft', 'AWS'].map((name) => (
          <li key={name}><img className={`logo-${name.toLowerCase()}`} src={`/assets/logo-${name.toLowerCase()}.svg`} alt={name} /></li>
        ))}
      </ul>
      <p>Mahesh left Google to focus full-time on teaching product managers how to build and ship with AI. He runs the Agentic AI Institute cohort on Maven, the only program that gets you Claude certified, and teaches every Lightning Lesson live.</p>
      <a className="linkedin" href={LINKEDIN} target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2ZM8 19H5V9.5h3V19ZM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5ZM19 19h-3v-4.6c0-1.2-.4-2-1.5-2-.8 0-1.3.6-1.5 1.1-.1.2-.1.5-.1.7V19h-3V9.5h3v1.3a3 3 0 0 1 2.7-1.5c2 0 3.4 1.3 3.4 4.1V19Z" /></svg>
        Connect with Mahesh on LinkedIn
      </a>
    </div>
    <dl className="stats">
      <div><dt>alumni</dt><dd>10K+</dd></div>
      <div><dt>cohorts taught</dt><dd>14</dd></div>
      <div><dt>newsletter subscribers</dt><dd>30K+</dd></div>
    </dl>
  </div>
</section>

{LESSONS.map((l, i) => <Lesson key={l.id} lesson={l} index={i} total={LESSONS.length} />)}

<section className="enroll">
  <div className="wrap">
    <img src="/assets/logo-light.png" alt="" />
    <h2>Enroll for free</h2>
    <ul>
      <li>3 live sessions with Q&amp;A</li>
      <li>45 minutes per session</li>
      <li>Recordings available after</li>
    </ul>
    <a className="btn" href="#register">Register for series <Arrow /></a>
    {count ? <div className="proof">Join <b>{count} {noun}</b></div> : null}
    <small>By registering, you agree to Maven's Terms and Privacy Policy.</small>
  </div>
</section>
</main>

<footer>
  <div className="wrap">
    <p>Claude Mastery 2027 · Independent, not affiliated with Anthropic</p>
    <a href={BOOK_CALL} target="_blank" rel="noopener noreferrer">Book a 1-on-1 Call</a>
  </div>
</footer>
    </>
  );
}
