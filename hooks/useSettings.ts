'use client';
import { useCallback, useEffect, useState } from 'react';
import { FONTS, LAYOUTS, STORAGE_KEY, THEMES, TREATMENTS } from '@/lib/constants';
import type { Settings, Update } from '@/lib/types';

const DEFAULTS: Settings = {
  treatment: 'bold', layout: 'horizontal', theme: 'paper', motion: 'morph', font: FONTS[0][0], face: 'ring',
  is24h: true, analog: false, auto: false, perdigit: false, grad: false, bggrad: false, grain: false,
  custom: {}, colors: ['#e6261f', '#0038ff', '#0a8f5a', '#d97a00'], size: 1, gap: 0, tilt: 0, sw: 3,
};
const initial = (): Settings => ({ ...DEFAULTS, motion: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'morph' });
const pick = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)];

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULTS);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let saved: Partial<Settings> = {};
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}') ?? {}; } catch {}
    setSettings({ ...initial(), ...saved });
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); } catch {}
  }, [settings, ready]);

  const update: Update = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), []);
  const randomize = useCallback(() => update({
    layout: pick(LAYOUTS)[0], treatment: pick(TREATMENTS)[0], font: pick(FONTS)[0],
    theme: pick(THEMES)[0], face: pick(['ring', 'minimal', 'numeral', 'arc'] as const), custom: {}, perdigit: false,
  }), [update]);
  const reset = useCallback(() => setSettings(initial()), []);
  const toggleAuto = useCallback(() => {
    if (!settings.auto) randomize();
    update({ auto: !settings.auto });
  }, [settings.auto, randomize, update]);
  useEffect(() => {
    if (!settings.auto) return;
    const id = setInterval(randomize, 8000);
    return () => clearInterval(id);
  }, [settings.auto, randomize]);

  return { settings, update, randomize, reset, toggleAuto };
}
