/**
 * Body healing timeline and badges.
 *
 * Health wins unlock by days free. After a slip, wins already reached stay reached
 * (they follow the best run), and the countdown to the next one starts again from
 * the current run ("In [N] days").
 */
export interface WinLike {
  days: number;
}

export type WinState = { reached: true } | { reached: false; inDays: number };

export function winState(win: WinLike, best: number, current: number): WinState {
  if (win.days <= best) return { reached: true };
  return { reached: false, inDays: Math.max(1, win.days - current) };
}

export function nextWin<T extends WinLike>(wins: readonly T[], best: number, current: number): { win: T; inDays: number } | null {
  const sorted = [...wins].sort((a, b) => a.days - b.days);
  const next = sorted.find((w) => w.days > best);
  return next ? { win: next, inDays: Math.max(1, next.days - current) } : null;
}

/**
 * Wins grouped by their "When" label, newest group first
 * ("Wins grouped by time ... newest group at the top").
 */
export function groupWins<T extends WinLike & { when: string }>(wins: readonly T[]): { when: string; days: number; wins: T[] }[] {
  const groups = new Map<string, { when: string; days: number; wins: T[] }>();
  for (const w of wins) {
    const g = groups.get(w.when) ?? { when: w.when, days: w.days, wins: [] };
    g.wins.push(w);
    groups.set(w.when, g);
  }
  return [...groups.values()].sort((a, b) => a.days - b.days);
}

export const MILESTONE_DAYS = [1, 3, 7, 14, 30, 60, 90, 180, 270, 365, 730, 1095, 1825] as const;
/** Total-free-days milestones (users with a slip). Stored in `milestonesSeen` as the negative number. */
export const TOTAL_MILESTONE_DAYS = [100, 365] as const;

/** Program badges come from finished days; milestone badges from the best run. */
export function earnedBadges(
  badges: readonly { id: string; group: 'program' | 'milestone'; day: number; total?: boolean }[],
  completedDays: readonly number[],
  best: number,
  totals?: { total: number; slipped: boolean },
): Set<string> {
  const done = new Set(completedDays);
  return new Set(
    badges
      .filter((b) => (b.group === 'program' ? done.has(b.day) : b.total ? Boolean(totals?.slipped) && (totals?.total ?? 0) >= b.day : best >= b.day))
      .map((b) => b.id),
  );
}

/** Milestones reached but not yet shown ("Each opens the first time the app is opened after the milestone"). */
export function pendingMilestones(best: number, seen: readonly number[], totals?: { total: number; slipped: boolean }): number[] {
  const days: number[] = [...MILESTONE_DAYS];
  // Each year after 5.
  for (let y = 6; y * 365 <= best; y++) days.push(y * 365);
  const out = days.filter((d) => best >= d && !seen.includes(d));
  if (totals?.slipped) out.push(...TOTAL_MILESTONE_DAYS.filter((d) => totals.total >= d && !seen.includes(-d)).map((d) => -d));
  return out;
}
