// Original artwork. These are not official Anthropic graphics or badges.
const box = { viewBox: '0 0 400 420', role: 'img' as const };
const mid = { textAnchor: 'middle' as const };

export function AgentArchitecture() {
  const agents = [['Research', 70], ['Build', 200], ['Review', 330]] as const;
  return (
    <svg {...box} aria-label="Multi-agent architecture: an orchestrator splits a task across three parallel agents and merges the results">
      <g fill="none" stroke="#73b0ff" strokeWidth="2" strokeDasharray="5 5">
        <path d="M200 62V92M200 148V175M200 175H70V200M200 175V200M200 175H330V200M70 256V285H200M330 256V285H200M200 256V312M200 368V372" />
      </g>
      <g fill="#0b2f6b" stroke="#73b0ff" strokeWidth="1.5">
        <rect x="140" y="20" width="120" height="42" rx="21" />
        <rect x="105" y="92" width="190" height="56" rx="12" fill="#006fff" />
        {agents.map(([n, x]) => <rect key={n} x={x - 55} y="200" width="110" height="56" rx="12" />)}
        <rect x="110" y="312" width="180" height="56" rx="12" />
      </g>
      <g fill="#fff" fontSize="14" fontWeight="600" {...mid}>
        <text x="200" y="46">One task</text>
        <text x="200" y="125">Orchestrator agent</text>
        {agents.map(([n, x]) => <text key={n} x={x} y="226">{n}<tspan x={x} dy="18" fontSize="11" fontWeight="400" fill="#73b0ff">agent</tspan></text>)}
        <text x="200" y="345">Merged result</text>
        <text x="200" y="398" fontSize="12" fontWeight="400" fill="#73b0ff">Agents run in parallel · reusable workflow</text>
      </g>
    </svg>
  );
}

export function LearningPath() {
  const steps = [
    ['Pick your track', 'Match it to your role', 90, 50],
    ['90-day plan', 'Milestones and checkpoints', 250, 150],
    ['Weekly routine', 'Sized to your schedule', 90, 260],
    ['Proof for your CV', 'CV, LinkedIn, interviews', 250, 365],
  ] as const;
  return (
    <svg {...box} aria-label="Learning path: pick a track, plan 90 days, study weekly, show proof on your CV">
      <path d="M90 50C250 50 250 90 250 150S90 190 90 260S250 300 250 365" fill="none" stroke="#c96442" strokeWidth="3" strokeDasharray="7 8" />
      {steps.map(([t, s, x, y], i) => (
        <g key={t}>
          <rect x={x - 82} y={y - 28} width="220" height="62" rx="12" fill="#fff" stroke="#e3dccb" />
          <circle cx={x - 50} cy={y + 3} r="18" fill="#c96442" />
          <text x={x - 50} y={y + 9} fill="#fff" fontSize="16" {...mid}>{i + 1}</text>
          <text x={x - 22} y={y} fill="#2b2a27" fontSize="14" fontFamily="Georgia, serif">{t}</text>
          <text x={x - 22} y={y + 19} fill="#6f6a5f" fontSize="10.5">{s}</text>
        </g>
      ))}
    </svg>
  );
}

export function CertifiedBadge() {
  return (
    <svg {...box} aria-label="Badge: Claude certified, you are now certified">
      <path d="M140 270L105 395L150 378L178 408L205 290Z M260 270L295 395L250 378L222 408L195 290Z" fill="#006fff" />
      <path d="M200 20L342 100V250L200 332L58 250V100Z" fill="#fff" stroke="#f5b14c" strokeWidth="10" strokeLinejoin="round" />
      <circle cx="200" cy="115" r="38" fill="#04275e" />
      <path d="M182 116L195 129L220 101" fill="none" stroke="#f5b14c" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="#04275e" {...mid}>
        <text x="200" y="195" fontSize="30" fontWeight="700">CLAUDE</text>
        <text x="200" y="230" fontSize="30" fontWeight="700">CERTIFIED</text>
        <text x="200" y="264" fontSize="13" fill="#0a66c2">You are now certified</text>
      </g>
    </svg>
  );
}
