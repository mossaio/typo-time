'use client';
import { useEffect, useState } from 'react';

/** Device time. Null on the server, to avoid hydration mismatches. */
export function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 250);
    return () => clearInterval(id);
  }, []);
  return now;
}
