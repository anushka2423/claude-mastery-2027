// Static take on the moving line mesh behind the agenticaiinstitute.ai hero.
const LINES = 22;
const W = 1600;

function path(i: number) {
  const t = i / (LINES - 1);
  const pts: string[] = [];
  for (let x = 0; x <= W; x += 40) {
    const u = x / W;
    const y =
      150 + t * 190 +
      Math.sin(u * Math.PI * 2.1 + t * 1.5) * (74 - t * 48) +
      Math.sin(u * Math.PI * 4.3 - t * 2.2) * 16 * (1 - t);
    pts.push(`${x} ${y.toFixed(1)}`);
  }
  return `M${pts.join('L')}`;
}

export default function HeroWaves() {
  return (
    <svg className="waves" viewBox={`0 0 ${W} 480`} preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: LINES }, (_, i) => (
        <path key={i} d={path(i)} vectorEffect="non-scaling-stroke" style={{ opacity: 0.25 + 0.6 * (1 - i / LINES) }} />
      ))}
    </svg>
  );
}
