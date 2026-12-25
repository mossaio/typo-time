import { PALETTES } from '@/lib/constants';
import type { ColorKey, Flag, Settings, Update } from '@/lib/types';

const KEYS: [ColorKey, string][] = [['bg', 'Background'], ['fg', 'Digits'], ['accent', 'Accent']];
const FLAGS: [Flag, string][] = [['grad', 'Gradient digits'], ['bggrad', 'Gradient back'], ['grain', 'Paper grain']];

export default function ColorControls({ s, update, colors }: { s: Settings; update: Update; colors: Record<ColorKey, string> }) {
  return (
    <section>
      <h3 className="meta-label mb-2.5">Custom colors</h3>
      <p className="text-[11px] mb-2 opacity-70">Palettes (colors only, fine-tune below)</p>
      <div className="grid grid-cols-6 gap-2 mb-3">
        {PALETTES.map(([name, bg, fg, accent]) => (
          <button key={name} title={name} aria-label={name} onClick={() => update({ custom: { bg, fg, accent } })}
            aria-pressed={s.custom.bg === bg && s.custom.fg === fg && s.custom.accent === accent}
            className="swatch" style={{ background: `conic-gradient(${bg} 0 50%, ${fg} 0 78%, ${accent} 0)` }} />
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2 text-[11px]">
        {KEYS.map(([k, label]) => (
          <label key={k}>{label}
            <input type="color" value={s.custom[k] ?? colors[k]} onChange={(e) => update({ custom: { ...s.custom, [k]: e.target.value } })} />
          </label>
        ))}
      </div>
      <button className={`ctrl-btn w-full mt-2 py-2 rounded-xl text-xs${s.perdigit ? ' active' : ''}`} onClick={() => update({ perdigit: !s.perdigit })}>Color each digit</button>
      {s.perdigit && (
        <div className="grid grid-cols-4 gap-2 mt-2">
          {s.colors.map((c, i) => (
            <input key={i} type="color" aria-label={`Digit ${i + 1}`} value={c}
              onChange={(e) => update({ colors: s.colors.map((old, j) => (i === j ? e.target.value : old)) })} />
          ))}
        </div>
      )}
      <div className="grid grid-cols-3 gap-2 mt-2">
        {FLAGS.map(([f, label]) => (
          <button key={f} className={`ctrl-btn py-2 rounded-xl text-xs${s[f] ? ' active' : ''}`} onClick={() => update({ [f]: !s[f] })}>{label}</button>
        ))}
      </div>
    </section>
  );
}
