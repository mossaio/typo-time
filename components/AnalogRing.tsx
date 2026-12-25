import type { Settings } from '@/lib/types';

export default function AnalogRing({ active, now, face }: { active: boolean; now: Date | null; face: Settings['face'] }) {
  const h = now?.getHours() ?? 0, m = now?.getMinutes() ?? 0, sec = now?.getSeconds() ?? 0;
  const length = 2 * Math.PI * 186;
  return (
    <div id="analog-layer" className={`analog-layer${active ? ' active' : ''}`} aria-hidden="true">
      <svg className="analog-svg" viewBox="0 0 400 400">
        {face === 'ring' && (<>
        <circle cx="200" cy="200" r="186" fill="none" stroke="var(--border)" strokeWidth="1" />
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1="200" y1="14" x2="200" y2={i % 5 ? 19 : 26} transform={`rotate(${i * 6} 200 200)`}
            stroke="var(--fg)" strokeOpacity={i % 5 ? 0.12 : 0.28} strokeWidth={i % 5 ? 1 : 1.5} />
        ))}
        <circle id="analog-second-ring" cx="200" cy="200" r="186" fill="none" stroke="var(--accent)" strokeWidth="2"
          strokeDasharray={length} strokeDashoffset={length * (1 - sec / 60)} transform="rotate(-90 200 200)"
          style={{ transition: 'stroke-dashoffset 0.25s linear' }} />
        </>)}
        {face === 'minimal' && Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="200" y1="14" x2="200" y2="32" stroke="var(--fg)" strokeOpacity="0.4" strokeWidth="2" transform={`rotate(${i * 30} 200 200)`} />
        ))}
        {face === 'numeral' && Array.from({ length: 12 }, (_, i) => {
          const a = ((i + 1) * Math.PI) / 6;
          return <text key={i} x={200 + 180 * Math.sin(a)} y={200 - 180 * Math.cos(a)} textAnchor="middle" dominantBaseline="central" fill="var(--fg)" fillOpacity="0.55" fontSize="17" fontFamily="'Playfair Display', serif">{i + 1}</text>;
        })}
        {face === 'arc' && (<>
          <circle cx="200" cy="200" r="190" fill="none" stroke="var(--border)" strokeWidth="7" />
          <circle cx="200" cy="200" r="190" fill="none" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" transform="rotate(-90 200 200)"
            strokeDasharray={2 * Math.PI * 190} strokeDashoffset={2 * Math.PI * 190 * (1 - sec / 60)} />
        </>)}
        <line x1="200" y1="200" x2="200" y2="34" stroke="var(--fg)" strokeOpacity="0.16" strokeWidth="1.5"
          strokeLinecap="round" transform={`rotate(${(m + sec / 60) * 6} 200 200)`} />
        <line x1="200" y1="200" x2="200" y2="92" stroke="var(--fg)" strokeOpacity="0.24" strokeWidth="2.5"
          strokeLinecap="round" transform={`rotate(${((h % 12) + m / 60) * 30} 200 200)`} />
      </svg>
    </div>
  );
}
