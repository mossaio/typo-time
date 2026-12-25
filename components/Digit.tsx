'use client';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { MOTIONS } from '@/lib/constants';
import type { Settings } from '@/lib/types';

interface Props { id: string; value: string; motion: Settings['motion']; wrap?: boolean }

export default function Digit({ id, value, motion, wrap = true }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionRef = useRef(motion);
  useEffect(() => { motionRef.current = motion; }, [motion]);

  // Restart the animation only when the digit changes.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.classList.remove(...MOTIONS.map((m) => `anim-${m}`));
    if (motionRef.current === 'off') return;
    void el.offsetWidth;
    el.classList.add(`anim-${motionRef.current}`);
  }, [value]);

  if (!wrap) return <span id={id} ref={ref}>{value}</span>;
  return <span className="digit-wrap" ref={ref}><span className="digit" id={id}>{value}</span></span>;
}
