import IncludedIcon from '@/components/IncludedIcon';
import RegisterForm from '@/components/RegisterForm';
import { AgentArchitecture, CertifiedBadge, LearningPath } from '@/components/Illustrations';
import { BOOK_CALL, LESSONS, LINKEDIN } from '@/lib/content';
import { getRegistrationCount } from '@/lib/supabase';

const ART = [AgentArchitecture, LearningPath, CertifiedBadge];

export const dynamic = 'force-dynamic';

export default async function Home() {
  const count = await getRegistrationCount();
  const noun = count === 1 ? 'student' : 'students';

  return (
    <>
<header className="nav">
  <div className="wrap">
    <a href="#top"><img src="/assets/logo-light.png" alt="Agentic AI Institute" /></a>
    <nav className="nav-links" aria-label="Lessons">
      {LESSONS.map((l) => (
        <a key={l.id} href={`#${l.id}`} title={l.title}>
          {l.nav}
        </a>
      ))}
    </nav>
  </div>
</header>

<section className="hero" id="top">
  <div className="wrap">
    <div>
      <div className="badge">Free series</div>
      <h1>Claude Mastery 2027: <span>A New Year Resolution Series</span></h1>
      <p className="desc">Three live Lightning Lessons to kick off 2027: run Claude multi-agent workflows, map your path to Claude certification, and see exactly how one instructor got 100 students certified.</p>
      <div className="meta">
        <div><b>Jan 4 – Jan 8, 2027</b></div>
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
  </div>
</section>

<section className="block tinted intro">
  <div className="wrap instructor">
    <div className="photo"><img src="/assets/mahesh.png" alt="Mahesh Yadav" /></div>
    <div>
      <div className="label">Your instructor</div>
      <h2>Mahesh Yadav</h2>
      <div className="role">AI Product Leader · Google | Meta | Microsoft | AWS</div>
      <p>Mahesh left Google to focus full-time on teaching product managers how to build and ship with AI. He runs the Agentic AI Institute cohort on Maven, the only program that gets you Claude certified, and teaches every Lightning Lesson live.</p>
      <div className="stats">
        <div><b>10K+</b>alumni</div>
        <div><b>14</b>cohorts taught</div>
        <div><b>30K+</b>newsletter subscribers</div>
      </div>
      <a className="linkedin" href={LINKEDIN} target="_blank" rel="noopener">Connect with Mahesh on LinkedIn ↗</a>
    </div>
  </div>
</section>

{LESSONS.map((l, i) => {
  const Art = ART[i];
  return (
    <section key={l.id} id={l.id} className={`lesson lesson-${i + 1}`}>
      <div className="wrap">
        <div>
          <div className="label">Live lesson {i + 1} of {LESSONS.length} · {l.day} · {l.time} · 45 min</div>
          <h2>{l.title}</h2>
          <p className="why">{l.summary}</p>
          <h3>What you&apos;ll learn</h3>
          <ul className="topics">
            {l.topics.map(([name, outcome]) => (
              <li key={name}><div><b>{name}</b><span>{outcome}</span></div></li>
            ))}
          </ul>
          <div className="included">
            <span>Included:</span>
            <ul>
              {l.included.map((item) => <li key={item}><IncludedIcon name={item} />{item}</li>)}
            </ul>
          </div>
        </div>
        <div className="art"><Art /></div>
      </div>
    </section>
  );
})}

<section className="wrap" style={{ paddingTop: 48, paddingBottom: 48 }}>
  <div className="enroll">
    <h2>Enroll for free</h2>
    <ul>
      <li>3 live sessions with Q&amp;A</li>
      <li>45 minutes per session</li>
      <li>Recordings available after</li>
    </ul>
    <a className="btn" href="#register">Register for series <span aria-hidden="true">↗</span></a>
    {count ? <div className="proof">Join <b>{count} {noun}</b></div> : null}
    <small>By registering, you agree to Maven's Terms and Privacy Policy.</small>
  </div>
</section>

<footer>
  <div className="wrap">
    <img src="/assets/logo-light.png" alt="Agentic AI Institute" />
    <p>Claude Mastery 2027 · Independent, not affiliated with Anthropic</p>
    <a href={BOOK_CALL} target="_blank" rel="noopener noreferrer">Book a 1-on-1 Call</a>
  </div>
</footer>
    </>
  );
}
