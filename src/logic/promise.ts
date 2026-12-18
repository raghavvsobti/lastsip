/**
 * 7.4 My promise, 7.4a Start with 30 days and "Your 30 days". Pure, tested.
 *
 * The promise has five lines, each editable (120 characters). The slip line (index 3) is
 * required: an empty slip line gets the default back. An empty first line gets its default so
 * the promise stays valid. `promise.lines` always has five entries ('' for a line the user cleared).
 */
import { addDays } from './day7';
import { localDateKey } from './time';

export const PROMISE_MAX = 120;
export const SLIP_LINE = 3;

export interface PromiseFallbacks {
  reasonLine: string;
  plan: string;
  support: string;
}

export interface PromiseVars {
  reason?: string;
  time?: string;
  plan?: string;
  support?: string;
}

/** The five pre-filled lines (7.4 dev note fallbacks). `fill` is `fill()` from ./copy. */
export function defaultPromiseLines(
  text: readonly string[],
  fb: PromiseFallbacks,
  v: PromiseVars,
  fill: (t: string, vars: Record<string, string>) => string,
  thirty = false,
  thirtyLine = '',
): string[] {
  return [
    thirty ? thirtyLine : text[0],
    v.reason ? fill(text[1], { 'reason 1': v.reason }) : fb.reasonLine,
    fill(text[2], { 'usual drinking time': v.time ?? '', 'my plan': v.plan || fb.plan }),
    fill(text[3], { 'support name': v.support || fb.support }),
    text[4],
  ];
}

export interface ResolvedPromise {
  lines: string[];
  /** The user emptied the slip line: the default came back and the "Keep a slip plan" line shows. */
  slipRestored: boolean;
}

export function resolvePromise(edited: readonly string[], defaults: readonly string[]): ResolvedPromise {
  const lines = defaults.map((d, i) => (edited[i] ?? d).trim().slice(0, PROMISE_MAX));
  if (!lines[0]) lines[0] = defaults[0];
  const slipRestored = !lines[SLIP_LINE];
  if (slipRestored) lines[SLIP_LINE] = defaults[SLIP_LINE];
  return { lines, slipRestored };
}

/** 7.4 link "I'm not sure about forever" shows only with `feature.thirtyDayPromise`, and not once the promise is 30 days. */
export const showsThirtyLink = (flagOn: boolean) => flagOn;

/** [Day 30 date]: 30 days after the signing day (YYYY-MM-DD). */
export const day30DateOf = (signedAt: number) => addDays(localDateKey(signedAt), 30);

/** "Your 30 days" shows on the Day 30 milestone for `promise.length = 30`, with the flag on. */
export function showsYourThirtyDays(flagOn: boolean, p: { length?: string } | undefined, day: number): boolean {
  return flagOn && day === 30 && p?.length === '30';
}

export const MAX_THIRTY_REPEATS = 2;
export const canRepeatThirty = (repeats: number | undefined) => (repeats ?? 0) < MAX_THIRTY_REPEATS;
