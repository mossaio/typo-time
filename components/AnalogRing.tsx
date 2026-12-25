export default function AnalogRing({ active, now }: { active: boolean; now: Date | null }) {
  const h = now?.getHours() ?? 0, m = now?.getMinutes() ?? 0, sec = now?.getSeconds() ?? 0;
  const length = 2 * Math.PI * 186;
  return (
    <div id="analog-layer" className={`analog-layer${active ? ' active' : ''}`} aria-hidden="true">
      <svg className="analog-svg" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="186" fill="none" stroke="var(--border)" strokeWidth="1" />
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1="200" y1="14" x2="200" y2={i % 5 ? 19 : 26} transform={`rotate(${i * 6} 200 200)`}
            stroke="var(--fg)" strokeOpacity={i % 5 ? 0.12 : 0.28} strokeWidth={i % 5 ? 1 : 1.5} />
        ))}
        <circle id="analog-second-ring" cx="200" cy="200" r="186" fill="none" stroke="var(--accent)" strokeWidth="2"
          strokeDasharray={length} strokeDashoffset={length * (1 - sec / 60)} transform="rotate(-90 200 200)"
          style={{ transition: 'stroke-dashoffset 0.25s linear' }} />
        <line x1="200" y1="200" x2="200" y2="34" stroke="var(--fg)" strokeOpacity="0.16" strokeWidth="1.5"
          strokeLinecap="round" transform={`rotate(${(m + sec / 60) * 6} 200 200)`} />
        <line x1="200" y1="200" x2="200" y2="92" stroke="var(--fg)" strokeOpacity="0.24" strokeWidth="2.5"
          strokeLinecap="round" transform={`rotate(${((h % 12) + m / 60) * 30} 200 200)`} />
      </svg>
    </div>
  );
}
