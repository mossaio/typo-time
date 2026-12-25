'use client';
import { useEffect, useState } from 'react';
import OptionGroup from './OptionGroup';
import ColorControls from './ColorControls';
import { toggleFullscreen } from '@/hooks/useShortcuts';
import { FACES, FONTS, LAYOUTS, MOTIONS, RANGES, THEMES, TREATMENTS } from '@/lib/constants';
import type { ColorKey, Settings, Update } from '@/lib/types';

interface Props {
  open: boolean; onClose: () => void; s: Settings; update: Update; colors: Record<ColorKey, string>;
  onRandom: () => void; onAuto: () => void; onReset: () => void;
}
const BTN = 'ctrl-btn px-3 py-2.5 rounded-xl text-xs font-medium';

export default function ControlsDrawer({ open, onClose, s, update, colors, onRandom, onAuto, onReset }: Props) {
  const [full, setFull] = useState(false);
  useEffect(() => {
    const sync = () => setFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  const themeOptions: (readonly [Settings['theme'], React.ReactNode])[] = [
    ...THEMES.map(([id, label, dot]) => [id, (
      <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full border border-black/20" style={{ background: dot }} />{label}</span>
    )] as const),
    ['daytime', '◐ Time of Day'],
  ];

  return (
    <aside id="controls-drawer" aria-label="TYPO Clock Controls"
      className={`fixed top-4 right-4 bottom-4 z-30 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border p-6 overflow-y-auto shadow-2xl flex flex-col gap-6${open ? ' open' : ''}`}>
      <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--border)' }}>
        <div>
          <h2 className="text-sm font-semibold tracking-widest uppercase">TYPO Controls</h2>
          <p className="text-[11px] mt-0.5" style={{ color: 'var(--muted)' }}>Configure the living poster</p>
        </div>
        <button onClick={onClose} className="ctrl-btn px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wider uppercase">Close</button>
      </div>
      <section className="grid grid-cols-2 gap-2">
        <button className={`${BTN}${s.auto ? ' active' : ''}`} onClick={onAuto}>Auto Typography: {s.auto ? 'ON' : 'OFF'}</button>
        <button className={BTN} onClick={onRandom}>Randomize ↻</button>
      </section>
      <OptionGroup title="Treatment" value={s.treatment} options={TREATMENTS} onChange={(treatment) => update({ treatment })} />
      <OptionGroup title="Composition" value={s.layout} options={LAYOUTS} onChange={(layout) => update({ layout })} />
      <OptionGroup title="Typeface" value={s.font} options={FONTS} onChange={(font) => update({ font })} />
      <OptionGroup title="Color Theme" value={s.theme} options={themeOptions} onChange={(theme) => update({ theme, custom: {} })} />
      <ColorControls s={s} update={update} colors={colors} />
      <section className="text-[11px] flex flex-col gap-2">
        <h3 className="meta-label">Adjust</h3>
        {RANGES.map(([k, label, min, max, step]) => (
          <label key={k}>{label}
            <input type="range" min={min} max={max} step={step} value={s[k]} onChange={(e) => update({ [k]: Number(e.target.value) })} />
          </label>
        ))}
      </section>
      <OptionGroup title="Motion Effect" cols="grid-cols-3" value={s.motion}
        options={MOTIONS.map((m) => [m, m[0].toUpperCase() + m.slice(1)] as const)} onChange={(motion) => update({ motion })} />
      <OptionGroup title="Analog Face" value={s.analog ? s.face : 'off'} options={FACES}
        onChange={(v) => update(v === 'off' ? { analog: false } : { analog: true, face: v })} />
      <section className="grid grid-cols-1 gap-2">
        <button className={BTN} onClick={() => update({ is24h: !s.is24h })}>Format: {s.is24h ? '24H' : '12H'}</button>
      </section>
      <button className="ctrl-btn py-2.5 rounded-xl text-xs" onClick={onReset}>Reset to defaults</button>
      <button onClick={toggleFullscreen} style={{ backgroundColor: 'var(--fg)', color: 'var(--bg)' }}
        className="cta w-full py-3 rounded-full text-xs font-semibold tracking-widest uppercase hover:opacity-90">
        {full ? 'Exit Fullscreen' : 'Enter Fullscreen'}
      </button>
    </aside>
  );
}
