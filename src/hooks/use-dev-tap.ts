import { useRef } from 'react';

import { env } from '@/config/env';
import { registerTap } from '@/logic/dev-unlock';

/**
 * Returns a tap handler that calls `onTrigger` after 5 taps within 3 seconds.
 * Does nothing unless EXPO_PUBLIC_DEV_TOOLS is "true".
 */
export function useDevTap(onTrigger: () => void) {
  const taps = useRef<number[]>([]);
  return () => {
    if (!env.devTools) return;
    const r = registerTap(taps.current, Date.now());
    taps.current = r.taps;
    if (r.triggered) onTrigger();
  };
}

/** Like useDevTap, but counts taps separately per key (e.g. per day in the day strip). */
export function useDevTapKeyed<K extends string | number>(onTrigger: (key: K) => void) {
  const taps = useRef(new Map<K, number[]>());
  return (key: K) => {
    if (!env.devTools) return;
    const r = registerTap(taps.current.get(key) ?? [], Date.now());
    taps.current.set(key, r.taps);
    if (r.triggered) onTrigger(key);
  };
}
