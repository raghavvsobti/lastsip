/**
 * 0.6r "Your week in numbers" (exercises_integration_v2.md section 7.7). Pure, tested.
 *
 * US drinks a week = `drinks per week` x 10 / 14 (the 2020 US survey counts 14 g drinks).
 * The percentile is the Total of the last table row whose top value is below that number.
 * The card shows only when `feature.normsCard` is on, AUDIT-C is 3 or more, the user is not
 * `already_stopped`, and the percentile is 67 or more. UAE users see no comparison until the
 * advisor gives a UAE source (hard gate, `UAE_NORMS_SOURCE`).
 */

/** Table rows as [top value of the row, Total]. "70 or more" has no top. */
export const NORMS_TABLE: readonly (readonly [number, number])[] = [
  [0, 28], [1, 58], [2, 67], [3, 72], [4, 75], [5, 78], [6, 80], [7, 82], [8, 84], [9, 86],
  [10, 87], [11, 88], [12, 89], [13, 89], [14, 90], [15, 91], [17, 92], [19, 93], [21, 94],
  [23, 94], [26, 95], [30, 96], [36, 96], [42, 97], [49, 98], [59, 98], [69, 99], [Number.POSITIVE_INFINITY, 99],
];

/** The advisor's UAE survey source. Empty until confirmed: never show a UAE comparison. */
export const UAE_NORMS_SOURCE = '';

export const usDrinksPerWeek = (drinksPerWeek: number) => (drinksPerWeek * 10) / 14;

/** "Find the last row whose top value is below the user's number." Under every row: the first row. */
export function normsPercentile(drinksPerWeek: number): number {
  const us = usDrinksPerWeek(drinksPerWeek);
  let total = NORMS_TABLE[0][1];
  for (const [top, t] of NORMS_TABLE) {
    if (top < us) total = t;
  }
  return total;
}

export interface NormsInput {
  flagOn: boolean;
  auditScore?: number;
  alreadyStopped?: boolean;
  drinksPerWeek?: number;
  /** ISO country code of the device region. */
  country?: string | null;
  uaeSource?: string;
}

export function showsNormsCard(i: NormsInput): boolean {
  if (!i.flagOn || i.alreadyStopped) return false;
  if ((i.auditScore ?? 0) < 3) return false;
  if (i.country === 'AE' && !(i.uaeSource ?? UAE_NORMS_SOURCE).trim()) return false;
  return normsPercentile(i.drinksPerWeek ?? 0) >= 67;
}
