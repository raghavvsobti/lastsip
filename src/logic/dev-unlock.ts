/**
 * Developer shortcut (only when EXPO_PUBLIC_DEV_TOOLS is "true"): tapping the
 * same locked item 5 times within 3 seconds triggers it.
 */
export const DEV_TAPS = 5;
export const DEV_WINDOW_MS = 3000;

/** Adds a tap and reports whether the last 5 taps fall within 3 seconds. */
export function registerTap(previous: readonly number[], now: number): { taps: number[]; triggered: boolean } {
  const taps = [...previous, now].filter((t) => now - t <= DEV_WINDOW_MS).slice(-DEV_TAPS);
  const triggered = taps.length >= DEV_TAPS;
  return { taps: triggered ? [] : taps, triggered };
}

export function devToolsEnabled(flag: string | undefined): boolean {
  return (flag ?? '').trim().toLowerCase() === 'true';
}
