/** The Day 2 and Day 6 scale question (2.2a, 6.0). */
export const SCALE_IDS = ['takes', 'even', 'gives', 'unsure'] as const;
export type ScaleAnswer = (typeof SCALE_IDS)[number];

/** Order for "moved toward": gives < unsure = even < takes. */
const RANK: Record<ScaleAnswer, number> = { gives: 0, unsure: 1, even: 1, takes: 2 };

/** Which 6.0 reply shows. With no Day 2 answer, any answer counts as "stayed the same". */
export function scaleMovement(day2: ScaleAnswer | undefined, day6: ScaleAnswer): 'takes' | 'same' | 'gives' {
  if (!day2) return 'same';
  const d = RANK[day6] - RANK[day2];
  return d > 0 ? 'takes' : d < 0 ? 'gives' : 'same';
}

/** 6.5d and 7.4 users who saw medicine screens: AUDIT-C 5 or more, route `withdrawal` or `medicine`, or D.5 seen. */
export function showsMedicineHelps(opts: { auditScore?: number; route?: string; d5Shown?: boolean }): boolean {
  return (opts.auditScore ?? 0) >= 5 || opts.route === 'withdrawal' || opts.route === 'medicine' || Boolean(opts.d5Shown);
}

/** The 2.2d picture: three fixed small things on the left (weight 1 each). */
export const LEFT_PAN_WEIGHT = 3;

/** Beam tilt in steps from -3 (left pan down) to 3 (right pan down): the user's total weight against the fixed left pan. */
export function scaleTilt(weights: readonly number[]): number {
  const right = weights.reduce((a, b) => a + b, 0);
  return Math.max(-3, Math.min(3, Math.round((right - LEFT_PAN_WEIGHT) / 2)));
}
