'use client';
import { useEffect, useState } from 'react';
import type { ColorKey, Settings } from '@/lib/types';

function resolveTheme(theme: Settings['theme'], hour: number) {
  if (theme !== 'daytime') return theme;
  if (hour >= 5 && hour < 8) return 'rose';
  if (hour >= 8 && hour < 17) return 'paper';
  return hour >= 17 && hour < 20 ? 'desert' : 'midnight';
}

/** Applies theme, custom colors and font to the document; returns the effective colors. */
export function useBodyStyle(s: Settings, hour: number) {
  const theme = resolveTheme(s.theme, hour);
  const [colors, setColors] = useState<Record<ColorKey, string>>({ bg: '#f4f1ea', fg: '#111111', accent: '#e6261f' });

  useEffect(() => {
    const { body, documentElement } = document;
    const st = body.style;
    const { bg, fg, accent } = s.custom;
    body.dataset.theme = theme;
    body.classList.toggle('bggrad', s.bggrad);
    body.classList.toggle('grain', s.grain);
    documentElement.style.setProperty('--font-display', s.font);
    ['--bg', '--fg', '--accent', '--stroke-color', '--muted', '--border', '--panel-bg'].forEach((p) => st.removeProperty(p));
    if (bg) { st.setProperty('--bg', bg); st.setProperty('--panel-bg', bg); }
    if (fg) {
      st.setProperty('--fg', fg);
      st.setProperty('--stroke-color', fg);
      st.setProperty('--muted', `color-mix(in srgb, ${fg} 55%, transparent)`);
      st.setProperty('--border', `color-mix(in srgb, ${fg} 17%, transparent)`);
    }
    if (accent) st.setProperty('--accent', accent);
    const cs = getComputedStyle(body);
    const read = (k: ColorKey) => cs.getPropertyValue(`--${k}`).trim().toLowerCase();
    setColors({ bg: read('bg'), fg: read('fg'), accent: read('accent') });
  }, [theme, s.custom, s.font, s.bggrad, s.grain]);

  return colors;
}
