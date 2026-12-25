'use client';
import { useMemo, useState } from 'react';
import AnalogRing from './AnalogRing';
import Clock from './Clock';
import ControlsDrawer from './ControlsDrawer';
import Footer from './Footer';
import Header from './Header';
import { useBodyStyle } from '@/hooks/useBodyStyle';
import { useNow } from '@/hooks/useNow';
import { useSettings } from '@/hooks/useSettings';
import { toggleFullscreen, useShortcuts } from '@/hooks/useShortcuts';
import { LAYOUTS } from '@/lib/constants';

export default function TypoClock() {
  const { settings: s, update, randomize, reset, toggleAuto } = useSettings();
  const now = useNow();
  const colors = useBodyStyle(s, now?.getHours() ?? 12);
  const [open, setOpen] = useState(false);

  useShortcuts(useMemo(() => ({
    KeyR: randomize,
    KeyC: () => setOpen((o) => !o),
    KeyF: toggleFullscreen,
    KeyA: toggleAuto,
    Escape: () => setOpen(false),
  }), [randomize, toggleAuto]));

  const index = LAYOUTS.findIndex(([id]) => id === s.layout);
  const edition = index < 0 ? 'TYPO EDITION' : `EDITION ${String(index + 1).padStart(2, '0')} — ${LAYOUTS[index][1].toUpperCase()}`;
  const date = now?.toLocaleDateString('en-US', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' }).replace(/,/g, '').toUpperCase() ?? '';
  const ampm = !s.is24h && now ? (now.getHours() >= 12 ? 'PM' : 'AM') : '';

  return (
    <>
      <div className="swiss-grid-lines" aria-hidden="true" />
      <AnalogRing active={s.analog} face={s.face} now={now} />
      <Header edition={edition} onRandom={randomize} onOpen={() => setOpen(true)} />
      <Clock s={s} now={now} />
      <Footer date={date} ampm={ampm} auto={s.auto} />
      <ControlsDrawer open={open} onClose={() => setOpen(false)} s={s} update={update} colors={colors}
        onRandom={randomize} onAuto={toggleAuto} onReset={reset} />
    </>
  );
}
