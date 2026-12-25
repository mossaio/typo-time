import type { ReactNode } from 'react';

interface Props<T extends string> {
  title: string; value: T; onChange: (v: T) => void; cols?: string;
  options: readonly (readonly [T, ReactNode])[];
}

export default function OptionGroup<T extends string>({ title, value, onChange, options, cols = 'grid-cols-2' }: Props<T>) {
  return (
    <section>
      <h3 className="meta-label mb-2.5">{title}</h3>
      <div className={`grid ${cols} gap-2`}>
        {options.map(([v, label]) => (
          <button key={v} onClick={() => onChange(v)} className={`ctrl-btn px-3 py-2 rounded-xl text-xs text-left${v === value ? ' active' : ''}`}>{label}</button>
        ))}
      </div>
    </section>
  );
}
