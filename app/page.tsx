import RegisterForm from '@/components/RegisterForm';
import ShareButtons from '@/components/ShareButtons';
import { LESSONS, LINKEDIN } from '@/lib/content';
import { getRegistrationCount } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const count = await getRegistrationCount();
  const noun = count === 1 ? 'student' : 'students';

  return (
    <>
<header className="nav">
  <div className="wrap">
    <a href="https://agenticaiinstitute.ai/"><img src="/assets/logo-light.png" alt="Agentic AI Institute" /></a>
    <nav className="nav-links">
      <a href="https://maven.com/lls/87e612">Courses</a>
      <a href="#sessions">Free lessons</a>
      
      <a href="#" id="teach-link">Teach on Maven</a>
    </nav>
    <a className="login" href="https://maven.com/login">Log In</a>
  </div>
</header>

<section className="hero">
  <div className="wrap">
    <div>
      <div className="brands">
        <img src="/assets/logo-light.png" alt="Agentic AI Institute" />
        <span>×</span><b>maven</b>
      </div>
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

<section className="block tinted">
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

<section className="block" id="sessions">
  <div className="wrap">
    <div className="label">Lightning Lessons</div>
    <h2 className="title">Three live sessions, one week</h2>
    <div className="sessions">
      {LESSONS.map((l) => (
        <a key={l.url} className="session" href={l.url} target="_blank" rel="noopener">
          <div className="date"><span>{l.day}</span><span>{l.time}</span></div>
          <h3>{l.title}</h3>
          <p>{l.text}</p>
          <span className="go">View lesson ↗</span>
        </a>
      ))}
    </div>
  </div>
</section>

<section className="wrap" style={{ paddingBottom: 48 }}>
  <div className="enroll">
    <h2>Enroll for free</h2>
    <ul>
      <li>3 live sessions with Q&amp;A</li>
      <li>~3 hours of tactical sessions</li>
      <li>Recordings available after</li>
    </ul>
    <a className="btn" href="#register">Register for series <span aria-hidden="true">↗</span></a>
    {count ? <div className="proof">Join <b>{count} {noun}</b></div> : null}
    <small>By registering, you agree to Maven's Terms and Privacy Policy.</small>
  </div>
</section>

<section className="share wrap">
  <b>Invite your network</b>
  <ShareButtons />
</section>

<footer>
  <div className="wrap">
    <div className="news">
      <h3>Be the first to know what's new on Maven</h3>
      <p>Terms · Privacy · support@maven.com</p>
    </div>
    <div className="cols">
      <div><h4>Learn</h4><a href="https://maven.com/lls/87e612">Courses</a><a href="#sessions">Free lessons</a><a>Categories</a></div>
      <div><h4>Teach</h4><a>Become an instructor</a><a>Maven for Business</a></div>
      <div><h4>Maven</h4><a>About</a><a>Careers</a><a>Support</a></div>
    </div>
    <div className="copy">© 2027 Maven Learning, Inc. · Hosted in partnership with Agentic AI Institute</div>
  </div>
</footer>
    </>
  );
}
