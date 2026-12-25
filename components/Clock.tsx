import type { CSSProperties } from 'react';
import Digit from './Digit';
import CircleArt from './CircleArt';
import type { Settings } from '@/lib/types';

const CIRCLES = ['cframe','rings','radial','ctype','segment','orbital','swisscircle','softdial','hemi','infinity'];
const pad = (n: number) => String(n).padStart(2, '0');

export default function Clock({ s, now }: { s: Settings; now: Date | null }) {
  const h = now ? (s.is24h ? now.getHours() : now.getHours() % 12 || 12) : 0;
  const [h1, h2] = pad(h);
  const [m1, m2] = pad(now?.getMinutes() ?? 0);
  const [s1, s2] = pad(now?.getSeconds() ?? 0);
  const style = {
    '--size': s.size, '--gap': `${s.gap}em`, '--tilt': `${s.tilt}deg`, '--sw': `${s.sw}px`,
    ...Object.fromEntries(s.colors.map((c, i) => [`--c${i}`, c])),
  } as CSSProperties;

  return (
    <main id="stage">
      <div id="clock-root" style={style} aria-label="Current Time"
        className={`layout-${s.layout}${CIRCLES.includes(s.layout) ? ' is-circle' : ''} treatment-${s.treatment}${s.grad ? ' grad' : ''}${s.perdigit ? ' perdigit' : ''}`}>
        <div className="time-core">
          <CircleArt layout={s.layout} now={now} />
          <span className="orbit" aria-hidden="true" style={{ '--sec': `${(now?.getSeconds() ?? 0) * 6}deg` } as CSSProperties} />
          <div className="time-group hours-group" id="hours-group">
            <Digit id="d-h1" value={h1} motion={s.motion} />
            <Digit id="d-h2" value={h2} motion={s.motion} />
          </div>
          <span className={`separator${(now?.getSeconds() ?? 0) % 2 ? ' blink' : ''}`} id="time-sep">:</span>
          <div className="time-group minutes-group" id="minutes-group">
            <Digit id="d-m1" value={m1} motion={s.motion} />
            <Digit id="d-m2" value={m2} motion={s.motion} />
          </div>
        </div>
        <div className="seconds-badge" id="seconds-wrap">
          <small className="sec-label">SEC</small>
          <Digit id="d-s1" value={s1} motion={s.motion} wrap={false} />
          <Digit id="d-s2" value={s2} motion={s.motion} wrap={false} />
        </div>
        <div className="corner-meta">{now?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
      </div>
    </main>
  );
}
