/** Read-only values computed from the stored state. */
import { currentRegion } from '@/config/countries';
import { after, days, generated } from '@/content';
import { drinksNotTakenOnDrinkDays, formatMoney, moneySavedV3 } from '@/logic/money';
import { courseFinished } from '@/logic/course';
import { devToolsEnabled } from '@/logic/dev-unlock';
import { daysBetween } from '@/logic/day7';
import { taperActive, type VideoContext } from '@/logic/videos';
import { babyFlag, derivedFlags, emptyAnswers, routeFor, type SafetyInput } from '@/logic/safety';
import { localDateKey } from '@/logic/time';
import { currentDay, daysDone, programComplete, type ProgramState } from '@/logic/program';
import { bestStreak, daysFree, hoursFree, totalFreeDays } from '@/logic/streak';
import { earnedBadges, nextWin } from '@/logic/timeline';

import type { AppState } from './state';

/** Whole days since `stopDate`, or undefined. */
export function stopDaysAgo(s: Pick<AppState, 'stopDate'>, now = Date.now()): number | undefined {
  return s.stopDate ? daysBetween(s.stopDate, localDateKey(now)) : undefined;
}

/** Safety input from the stored answers (version 3). Undefined until 0.3 is answered. */
export function safetyInputOf(s: AppState, now = Date.now()): SafetyInput | undefined {
  if (!s.safety) return undefined;
  return {
    audit: s.audit?.answers,
    answers: { ...emptyAnswers(), ...s.safety.answers },
    alreadyStopped: s.alreadyStopped,
    stopDaysAgo: stopDaysAgo(s, now),
    diaryEscalated: s.diaryEscalated,
    slipEscalated: s.slipEscalated,
    legacyDependence: s.safety.legacyDependence,
  };
}

/** Facts that pick a video variant (src/logic/videos.ts). */
export function videoContextOf(s: AppState, now = Date.now()): VideoContext {
  return {
    input: safetyInputOf(s, now),
    redo: Boolean(s.slipRedo),
    taper: taperActive(s.doctorPlan, localDateKey(now)),
  };
}

export function programState(s: AppState): ProgramState {
  const input = safetyInputOf(s);
  const route = input ? routeFor(input) : undefined;
  return {
    route,
    pregnancy: input ? babyFlag(input) : undefined,
    alreadyStopped: s.alreadyStopped,
    liver: input?.answers.s6.includes('liver'),
    epilepsyCheck: route === 'check' && Boolean(input?.answers.s6.includes('epilepsy')),
    doctorPlan: s.doctorPlan,
    day7Date: s.plan.day7Date,
    redo: s.slipRedo,
    completedAt: s.program.completedAt,
    day6ReopenedAt: s.program.day6ReopenedAt,
    // Ignored unless this build has developer tools on (never in production builds).
    devOpened: devToolsEnabled(process.env.EXPO_PUBLIC_DEV_TOOLS) ? s.program.devOpened : undefined,
  };
}

/** Derived Day 0 flags (most days, binge...) for slip routing and screens. */
export function safetyFlags(s: AppState) {
  const input = safetyInputOf(s);
  return input ? derivedFlags(input) : undefined;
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
  const saved = moneySavedV3({ drinksPerWeek: dpw, costPerDrink: cost, drinkDays: s.numbers?.drinkDays, extrasPerWeek: s.cost?.extrasPerWeek, freeDays: total, now });
  const completedDays = Object.keys(s.program.completedAt).map(Number);
  return {
    program,
    region,
    current: currentDay(program),
    complete: programComplete(program),
    afterMode: courseFinished(s.program),
    daysDone: daysDone(program),
    daysFree: free,
    hoursFree: hoursFree(streak, now),
    totalFreeDays: total,
    bestStreak: best,
    hasSlipped: s.slips.length > 0,
    saved,
    savedText: formatMoney(saved, region.currency, region.locale),
    drinksNotTaken: drinksNotTakenOnDrinkDays(dpw, s.numbers?.drinkDays, total, now),
    nextWin: nextWin(after.healthWins, best, free),
    earned: earnedBadges(generated.badges, completedDays, best, { total, slipped: s.slips.length > 0 }),
    // Default line is "No thanks, I don't drink." ("I'm driving tonight" is never the default).
    noLine: s.noLine ?? days.day5.sayNo.lines[0],
  };
}

export const money = (amount: number) => {
  const r = currentRegion();
  return formatMoney(amount, r.currency, r.locale);
};

/** The Today card line, with the "fresh start" variant on a redo after a slip or with a pregnancy flag. */
export function dayLine(card: { line: string; freshStartLine?: string }, s: AppState): string {
  if (!card.freshStartLine) return card.line;
  const input = safetyInputOf(s);
  return s.slipRedo || (input !== undefined && (babyFlag(input) !== 'none' || Boolean(s.alreadyStopped))) ? card.freshStartLine : card.line;
}
