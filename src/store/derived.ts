/** Read-only values computed from the stored state. */
import { currentRegion } from '@/config/countries';
import { after, days, generated } from '@/content';
import { formatMoney, drinksNotTaken, moneySaved } from '@/logic/money';
import { currentDay, daysDone, programComplete, type ProgramState } from '@/logic/program';
import { bestStreak, daysFree, hoursFree, totalFreeDays } from '@/logic/streak';
import { earnedBadges, nextWin } from '@/logic/timeline';

import type { AppState } from './state';

export function programState(s: AppState): ProgramState {
  return {
    completedAt: s.program.completedAt,
    route: s.route,
    doctorPlanConfirmed: s.doctor.planConfirmedAt !== undefined,
    day6ReopenedAt: s.program.day6ReopenedAt,
    devOpened: s.program.devOpened,
  };
}

export function derive(s: AppState, now: number) {
  const program = programState(s);
  const region = currentRegion();
  const streak = { freeSince: s.freeSince, bankedFreeDays: s.bankedFreeDays, bestStreakDays: s.bestStreakDays };
  const free = daysFree(streak, now);
  const total = totalFreeDays(streak, now);
  const best = bestStreak(streak, now);
  const dpw = s.numbers?.drinksPerWeek ?? 0;
  const cost = s.numbers?.costPerDrink ?? 0;
  // Money and drinks count every alcohol-free day so far, slips included ("saved so far").
  const saved = moneySaved(dpw, cost, total);
  const completedDays = Object.keys(s.program.completedAt).map(Number);
  return {
    program,
    region,
    current: currentDay(program),
    complete: programComplete(program),
    afterMode: s.program.completedAt[7] !== undefined,
    daysDone: daysDone(program),
    daysFree: free,
    hoursFree: hoursFree(streak, now),
    totalFreeDays: total,
    bestStreak: best,
    hasSlipped: s.slips.length > 0,
    saved,
    savedText: formatMoney(saved, region.currency, region.locale),
    drinksNotTaken: drinksNotTaken(dpw, total),
    nextWin: nextWin(after.healthWins, best, free),
    earned: earnedBadges(generated.badges, completedDays, best),
    // Default line is "No thanks, I don't drink." ("I'm driving tonight" is never the default).
    noLine: s.noLine ?? days.day5.sayNo.lines[0],
  };
}

export const money = (amount: number) => {
  const r = currentRegion();
  return formatMoney(amount, r.currency, r.locale);
};
