/**
 * "Try the words" (3.4a, 4.4a, 5.4a, 6.5a): the daily "I am becoming a non-drinker" rating, and
 * the practice sentence on the 7.4 reply. Pure functions, tested in identity.test.ts.
 */
export interface IdentityEntry {
  day: number;
  rating: number | null;
  at: number;
}

export const IDENTITY_DAYS = [3, 4, 5, 6] as const;
export type IdentityDay = (typeof IDENTITY_DAYS)[number];

/** Reply bands after saving: 0 to 3, 4 to 6, 7 to 10. */
export function identityBand(rating: number): 'low' | 'mid' | 'high' {
  return rating <= 3 ? 'low' : rating <= 6 ? 'mid' : 'high';
}

/** The rating the user gave on the day before, or null when that day was skipped or never done. */
export function lastRating(entries: readonly IdentityEntry[], day: number): number | null {
  const e = entries.find((x) => x.day === day - 1);
  return e && e.rating !== null ? e.rating : null;
}

/** Day 4 onward: the extra line against the day before. Null when there is nothing to compare with. */
export function compareWithYesterday(day: number, rating: number, last: number | null): 'up' | 'same' | 'down' | null {
  if (day < 4 || last === null) return null;
  return rating > last ? 'up' : rating < last ? 'down' : 'same';
}

/** One entry per day: saving again on the same day (a redo) replaces it. */
export function recordRating(entries: readonly IdentityEntry[], day: number, rating: number | null, at: number): IdentityEntry[] {
  return [...entries.filter((e) => e.day !== day), { day, rating, at }].sort((a, b) => a.day - b.day);
}

/**
 * The 7.4 practice sentence. Hidden if fewer than 2 ratings exist or the ratings went down.
 * Uses the first and the last rated day (normally Day 3 and Day 6).
 */
export function practiceDays(entries: readonly IdentityEntry[]): { first: { day: number; rating: number }; last: { day: number; rating: number } } | null {
  const rated = entries
    .filter((e): e is IdentityEntry & { rating: number } => e.rating !== null && Number.isFinite(e.rating))
    .sort((a, b) => a.day - b.day);
  if (rated.length < 2) return null;
  const first = rated[0];
  const last = rated[rated.length - 1];
  if (last.rating < first.rating) return null;
  return { first: { day: first.day, rating: first.rating }, last: { day: last.day, rating: last.rating } };
}

/** Fills "Your practice: Day 3, [rating] out of 10. Day 6, [rating] out of 10." Empty string when hidden. */
export function practiceSentence(template: string, entries: readonly IdentityEntry[]): string {
  const p = practiceDays(entries);
  if (!p) return '';
  return template
    .replace('Day 3, [rating]', `Day ${p.first.day}, ${p.first.rating}`)
    .replace('Day 6, [rating]', `Day ${p.last.day}, ${p.last.rating}`);
}
