// The official Anthropic badge (issued on Credly), served from the Institute's own site.
const BADGE = 'https://framerusercontent.com/images/YuNGNf4kchGAmpmGlxHhbCaz56s.png';
const ENGRAVING = Array.from({ length: 36 }, (_, i) => i * 5);

// One still illustration. The name stays a placeholder: this shows the goal, it is not a real person's certificate.
export default function Certificate() {
  return (
    <svg className="certificate" viewBox="60 66 1130 830" role="img" aria-label="Illustration of a certificate for passing the Claude Certified Developer, Foundations exam, with the official Claude Certified Developer badge as its seal">
      <defs>
        <linearGradient id="cert-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffefb" />
          <stop offset="1" stopColor="#f4f1e8" />
        </linearGradient>
        <filter id="cert-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#04275e" floodOpacity=".1" />
          <feDropShadow dx="0" dy="36" stdDeviation="34" floodColor="#04275e" floodOpacity=".2" />
        </filter>
        <filter id="cert-seal" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#4a1c0c" floodOpacity=".25" />
          <feDropShadow dx="0" dy="16" stdDeviation="16" floodColor="#4a1c0c" floodOpacity=".24" />
        </filter>
        <clipPath id="cert-clip"><rect x="110" y="120" width="1010" height="710" rx="6" /></clipPath>
      </defs>
      <g transform="rotate(-3 640 480)">
        <rect className="cert-under" x="110" y="120" width="1010" height="710" rx="6" transform="rotate(3.5 615 475)" filter="url(#cert-shadow)" />
        <rect x="110" y="120" width="1010" height="710" rx="6" fill="url(#cert-paper)" filter="url(#cert-shadow)" />
        <g clipPath="url(#cert-clip)" fill="none" stroke="#d97757" strokeOpacity=".34">
          {ENGRAVING.map((turn) => <ellipse key={turn} cx="940" cy="600" rx="345" ry="128" transform={`rotate(${turn} 940 600)`} />)}
        </g>
        <rect x="138" y="148" width="954" height="654" rx="2" fill="none" stroke="#1f1e1d" strokeOpacity=".16" strokeWidth="1.5" />
        <g className="cert-text">
          <text x="200" y="256" fontSize="36" fill="#5e5d59">This certifies that</text>
          <text x="194" y="380" fontSize="124" letterSpacing="-3.5">Your Name</text>
          <text x="200" y="618" fontSize="36" fill="#5e5d59">passed the exam for</text>
          <text x="198" y="686" fontSize="54" letterSpacing="-1">Claude Certified</text>
          <text x="198" y="744" fontSize="54" letterSpacing="-1">Developer</text>
        </g>
        <image href={BADGE} x="720" y="380" width="440" height="440" transform="rotate(9 940 600)" filter="url(#cert-seal)" />
      </g>
    </svg>
  );
}
