// Original artwork. These are not official Anthropic graphics or badges.

export const Tick = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
);

const PATH_STEPS = [
  ['Pick your track', 'Match it to your role'],
  ['90-day plan', 'Milestones and checkpoints'],
  ['Weekly routine', 'Sized to your schedule'],
  ['Proof for your CV', 'CV, LinkedIn, interviews'],
];
// One road that leaves each card sideways and drops into the next one.
const ROAD = 'M30 12.5H74C84 12.5 90 16 90 26V37.5H26C16 37.5 10 41 10 51V62.5H74C84 62.5 90 66 90 76V87.5';

// Four stages (0-3), one per topic.
export function LearningPath({ step }: { step: number }) {
  return (
    <div className="scene path" data-step={step} role="img" aria-label="Learning path: pick a track, plan 90 days, study weekly, show proof on your CV">
      <div className="path-body">
        {['road', 'road travelled'].map((cls) => (
          <svg key={cls} className={cls} viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d={ROAD} vectorEffect="non-scaling-stroke" />
          </svg>
        ))}
        {PATH_STEPS.map(([title, text], i) => (
          <div key={title} className={`stop${i === step ? ' here' : i < step ? ' passed' : ''}`}>
            <i>{i < step ? <Tick /> : i + 1}</i>
            <div><b>{title}</b><span>{text}</span></div>
            {i === 3 && <MiniBadge />}
          </div>
        ))}
      </div>
    </div>
  );
}

const HEX = 'M100 6L181 53V147L100 194L19 147V53Z';

const MiniBadge = () => (
  <svg viewBox="0 0 200 200" width="44" height="44" aria-hidden="true">
    <path d={HEX} fill="#d97757" strokeLinejoin="round" stroke="#d97757" strokeWidth="10" />
    <path d="M66 102l24 24 46-52" fill="none" stroke="#fff" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
