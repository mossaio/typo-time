import type { Settings } from '@/lib/types';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const C = { cx: 200, cy: 200, fill: 'none' } as const;

/** Decorative art for the circular compositions, driven by the shared clock time. */
export default function CircleArt({ layout, now }: { layout: Settings['layout']; now: Date | null }) {
  const sec = now?.getSeconds() ?? 0;
  const min = now?.getMinutes() ?? 0;
  const hour = now?.getHours() ?? 0;
  const s = (sec + (now?.getMilliseconds() ?? 0) / 1000) / 60;
  const m = (min + s) / 60;
  const h = ((hour % 12) + m) / 12;

  const ring = (r: number, width = 1, stroke = 'var(--border)') => <circle {...C} r={r} stroke={stroke} strokeWidth={width} />;
  // `id` remounts the arc when a cycle restarts, so it never sweeps backwards.
  const arc = (r: number, f: number, width: number, color: string, id: number) => (
    <circle key={`${r}-${id}`} {...C} r={r} stroke={color} strokeWidth={width} pathLength={1}
      strokeDasharray={`${f} 1`} strokeLinecap="round" transform="rotate(-90 200 200)" className="sweep" />
  );
  const ticks = (n: number, inner: (i: number) => number, color: (i: number) => string, width = 1.5) =>
    range(n).map((i) => (
      <line key={i} x1="200" x2="200" y1="8" y2={inner(i)} stroke={color(i)} strokeWidth={width} transform={`rotate(${(i * 360) / n} 200 200)`} />
    ));
  const dot = (r: number, f: number, size: number, color: string) => (
    <circle cx="200" cy={200 - r} r={size} fill={color} transform={`rotate(${f * 360} 200 200)`} />
  );

  const art = () => {
    switch (layout) {
      case 'cframe':
        return <>{ring(192, 2, 'var(--fg)')}{ring(183)}</>;
      case 'rings':
        return <>
          {ring(194, 5)}{arc(194, h, 5, 'var(--fg)', Math.floor(hour / 12))}
          {ring(181, 4)}{arc(181, m, 4, 'var(--accent-2)', hour)}
          {ring(169, 3)}{arc(169, s, 3, 'var(--accent)', min)}
        </>;
      case 'radial':
        return <>{ring(182, 14)}{arc(182, s, 14, 'var(--accent)', min)}</>;
      case 'ctype': {
        const label = now ? `${now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })} • HOURS & MINUTES •`.toUpperCase() : '';
        return <>
          <path id="type-path" d="M200 22a178 178 0 1 1-.1 0" fill="none" />
          <text fill="var(--fg)" fontSize="15" fontFamily="Inter, sans-serif" fontWeight="600"><textPath href="#type-path" textLength="1110" lengthAdjust="spacing">{label}</textPath></text>
          {ring(197)}{ring(164)}{dot(164, s, 4, 'var(--accent)')}
        </>;
      }
      case 'segment':
        return range(60).map((i) => (
          <circle key={i} {...C} r="184" strokeWidth="18" pathLength={360} strokeDasharray="4 356"
            stroke={i <= sec ? 'var(--accent)' : 'var(--border)'} transform={`rotate(${i * 6 - 92} 200 200)`} />
        ));
      case 'orbital':
        return <>
          {ring(194)}{ring(180)}{ring(166)}
          {dot(194, h, 9, 'var(--fg)')}{dot(180, m, 7, 'var(--accent-2)')}{dot(166, s, 5, 'var(--accent)')}
        </>;
      case 'swisscircle':
        return <>
          {ticks(60, (i) => (i % 5 ? 18 : 36), () => 'var(--fg)', 2)}
          {range(12).map((i) => <line key={i} x1="200" x2="200" y1="40" y2="56" stroke="var(--border)" transform={`rotate(${i * 30 + 15} 200 200)`} />)}
          {ring(197, 1, 'var(--fg)')}
          <line x1="200" x2="200" y1="4" y2="48" stroke="var(--accent)" strokeWidth="6" transform={`rotate(${sec * 6} 200 200)`} />
        </>;
      case 'softdial':
        return <>{ticks(12, () => 20, () => 'var(--muted)')}{dot(166, s, 6, 'var(--accent)')}</>;
      case 'hemi':
        return <>
          <path d="M6 200a194 194 0 0 1 388 0Z" fill="var(--accent)" opacity="0.1" />
          {ring(194, 2, 'var(--fg)')}
          <line x1="6" y1="200" x2="394" y2="200" stroke="var(--fg)" strokeWidth="2" />
          {dot(194, s, 6, 'var(--accent)')}
        </>;
      case 'infinity':
        return <g className="sweep" key={min} style={{ transform: `rotate(${s * 45}deg)`, transformOrigin: '200px 200px' }}>
          {range(8).map((i) => (
            <path key={i} d="M200 24C222 4 250 4 250 24S222 44 200 24 150 4 150 24s28 20 50 0Z" fill="none"
              stroke={i % 2 ? 'var(--accent)' : 'var(--fg)'} strokeOpacity="0.55" strokeWidth="1.5" transform={`rotate(${i * 45} 200 200)`} />
          ))}
        </g>;
      default:
        return null;
    }
  };

  const content = art();
  return content && <svg className="circle-art" viewBox="0 0 400 400" aria-hidden="true">{content}</svg>;
}
