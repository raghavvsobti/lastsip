/**
 * Day 7 lock, open time and version (exercises_integration_v2.md 7.2 and 7.3),
 * the 0.4b-plan outcomes and the Day 7 date pickers. Pure functions, tested.
 *
 * Open time: 00:00 on `plan.day7Date`, never sooner than 12 hours after Day 6 is
 * done. V-1 fallback: with no date, 12 hours after Day 6. A lock that names an
 * event ("I've talked to a doctor", "I'm home") opens at the later of the two.
 * A slip redo opens 12 hours after the redo of Day 6, whatever the date.
 */
import { isDependentFlag, type BabyFlag, type Route } from './safety';
import { DAY, HOUR } from './time';

export const DAY7_GAP_MS = 12 * HOUR;

/** 0.4b-plan options 1 to 6. */
export type DoctorOutcome = 'medicine' | 'clinic' | 'taper' | 'safeAlone' | 'noPlan' | 'notSeen';
export const DOCTOR_OUTCOMES: readonly DoctorOutcome[] = ['medicine', 'clinic', 'taper', 'safeAlone', 'noPlan', 'notSeen'];

/** Stored as `doctorPlan`. */
export interface DoctorPlan {
  outcome?: DoctorOutcome;
  /** YYYY-MM-DD, or null for "I don't know yet". */
  date?: string | null;
  /** "I'm home" tapped (option 2). */
  home?: boolean;
  homeAt?: number;
  /** When the user first chose an outcome other than "I haven't talked to a doctor yet". */
  talkedAt?: number;
  at?: number;
}

export interface Day7Context {
  route: Route;
  baby: BabyFlag;
  alreadyStopped?: boolean;
  /** S6 liver problems. */
  liver?: boolean;
  /** `check` route with epilepsy (worked case 12b, advisor). */
  epilepsyCheck?: boolean;
  doctorPlan?: DoctorPlan;
  /** `plan.day7Date`, YYYY-MM-DD. */
  day7Date?: string | null;
  day6DoneAt?: number;
  /** A redo of Day 6 and Day 7 after a slip. */
  redo?: boolean;
  /** "Do it without a drink", "I don't have a drink", or a 7.0 answer that forces no drink. */
  chosenNoDrink?: boolean;
}

/** Local midnight of a YYYY-MM-DD date. */
export function dateStart(date: string): number {
  const [y, m, d] = date.split('-').map(Number);
  return new Date(y, m - 1, d).getTime();
}

export function addDays(date: string, n: number): string {
  const [y, m, d] = date.split('-').map(Number);
  const x = new Date(y, m - 1, d + n);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
}

/** Whole calendar days from `from` to `to` (YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  return Math.round((dateStart(to) - dateStart(from)) / DAY);
}

export const routeLocks = (route: Route) => route === 'withdrawal' || route === 'medicine';

/** What still keeps Day 7 closed, or 'none'. */
export type Day7Lock = 'none' | 'doctorPlan' | 'setStopDay' | 'setClinicDay' | 'imHome' | 'talkedToDoctor';

export function day7Lock(ctx: Day7Context): Day7Lock {
  const p = ctx.doctorPlan ?? {};
  if (routeLocks(ctx.route) || isDependentFlag(ctx.baby)) {
    switch (p.outcome) {
      case 'safeAlone':
        return 'none';
      case 'medicine':
      case 'taper':
        return p.date ? 'none' : 'setStopDay';
      case 'clinic':
        return p.home ? 'none' : p.date ? 'imHome' : 'setClinicDay';
      default:
        return 'doctorPlan';
    }
  }
  if (ctx.baby === 'pregnant_stop_now' && p.talkedAt === undefined) return 'talkedToDoctor';
  return 'none';
}

/** When Day 7 opens, or null while Day 6 is not done. Locks are separate (`day7Lock`). */
export function day7OpensAt(ctx: Day7Context): number | null {
  if (ctx.day6DoneAt === undefined) return null;
  const times = [ctx.day6DoneAt + DAY7_GAP_MS];
  if (ctx.redo) return times[0];
  if (ctx.day7Date) times.push(dateStart(ctx.day7Date));
  const p = ctx.doctorPlan;
  if (p?.outcome === 'clinic' && p.homeAt !== undefined) times.push(p.homeAt);
  if (ctx.baby === 'pregnant_stop_now' && p?.talkedAt !== undefined) times.push(p.talkedAt);
  return Math.max(...times);
}

export type Day7Status = { kind: 'blocked' } | { kind: 'locked'; lock: Exclude<Day7Lock, 'none'> } | { kind: 'waiting'; opensAt: number } | { kind: 'open'; since: number };

export function day7Status(ctx: Day7Context, now: number): Day7Status {
  const lock = day7Lock(ctx);
  const at = day7OpensAt(ctx);
  if (at === null) return { kind: 'blocked' };
  if (lock !== 'none') return { kind: 'locked', lock };
  return at <= now ? { kind: 'open', since: at } : { kind: 'waiting', opensAt: at };
}

/** Day 7 uses the no-drink version: baby flags, `already_stopped`, `medicine`, the liver flag, outcomes 1 to 3, a redo, or the user's choice. */
export function day7NoDrink(ctx: Day7Context): boolean {
  const o = ctx.doctorPlan?.outcome;
  return (
    ctx.baby !== 'none' ||
    Boolean(ctx.alreadyStopped) ||
    ctx.route === 'medicine' ||
    Boolean(ctx.liver) ||
    Boolean(ctx.epilepsyCheck) ||
    o === 'medicine' || o === 'clinic' || o === 'taper' ||
    Boolean(ctx.redo) ||
    Boolean(ctx.chosenNoDrink)
  );
}

/** 0.6d, 6.5d and 7.1a: `safe` and `check` users with no baby flag, and `already_stopped`. 6.5d and 7.1a also for option 4. */
export function showsDay7DatePicker(ctx: Pick<Day7Context, 'route' | 'baby' | 'alreadyStopped' | 'redo' | 'doctorPlan'>, screen: '0.6d' | '6.5d' | '7.1a'): boolean {
  if (ctx.redo || ctx.baby !== 'none') return false;
  if (!routeLocks(ctx.route)) return true;
  if (screen === '0.6d') return false;
  return ctx.doctorPlan?.outcome === 'safeAlone';
}

/** 7.0 drink buttons on a doctor's plan show only for option 4 without a baby flag, `medicine` or liver. */
export const showsDrinkButtons = (ctx: Day7Context) => !day7NoDrink(ctx);

/* ---------------------------------------------------------------- Date ranges */

export interface DateRange {
  earliest: string;
  latest: string;
}

/** 0.6d: Day 0 + 4 to Day 0 + 14. */
export const pickDay7Range = (day0: string): DateRange => ({ earliest: addDays(day0, 4), latest: addDays(day0, 14) });

/**
 * 0.6d suggested date: the first ticked drinking day on or after Day 0 + 7 days
 * ("It changes" or no days: Day 0 + 7). Days are 0 = Sunday ... 6 = Saturday.
 */
export function suggestedDay7(day0: string, drinkDays: readonly number[] | 'varies'): string {
  const start = addDays(day0, 7);
  if (drinkDays === 'varies' || drinkDays.length === 0) return start;
  for (let i = 0; i < 7; i++) {
    const d = addDays(start, i);
    if (drinkDays.includes(new Date(dateStart(d)).getDay())) return d;
  }
  return start;
}

/** 6.5d (and 7.1a "Move Day 7"): tomorrow to Day 6 done + 7 days. */
export const confirmDay7Range = (today: string, day6Done: string): DateRange => ({ earliest: addDays(today, 1), latest: addDays(day6Done, 7) });

/** 0.4b-plan pickers: today to today + 60. */
export const doctorPlanRange = (today: string): DateRange => ({ earliest: today, latest: addDays(today, 60) });

export const inRange = (date: string, r: DateRange) => date >= r.earliest && date <= r.latest;

/** 6.5d first button reads "Tomorrow" when the stored date is earlier than Day 6 done + 12 hours. */
export const day7DateTooEarly = (day7Date: string, day6DoneAt: number) => dateStart(day7Date) < day6DoneAt + DAY7_GAP_MS;

/** Home "Your stop day has passed. Set a new one?": an outcome 1 or 3 date has passed and Day 6 is not done. */
export function stopDayPassed(ctx: Pick<Day7Context, 'doctorPlan' | 'day6DoneAt'>, today: string): boolean {
  const p = ctx.doctorPlan;
  return (p?.outcome === 'medicine' || p?.outcome === 'taper') && Boolean(p.date) && p.date! < today && ctx.day6DoneAt === undefined;
}

/** Home "Move your Day 7?": Day 6 not done by 8 am on the Day 7 date. */
export function moveDay7Prompt(ctx: Pick<Day7Context, 'day7Date' | 'day6DoneAt'>, now: number): boolean {
  if (!ctx.day7Date || ctx.day6DoneAt !== undefined) return false;
  return now >= dateStart(ctx.day7Date) + 8 * HOUR;
}

/** 0.4b-plan: option 6 opens 0.4b-help, every other option except it counts as "talked to a doctor". */
export const outcomeCountsAsTalked = (o: DoctorOutcome) => o !== 'notSeen';
/** Options 1 to 3 ask for a date. */
export const outcomeAsksDate = (o: DoctorOutcome) => o === 'medicine' || o === 'clinic' || o === 'taper';

/** Doctor reminder push: every 3 days for `withdrawal`, `medicine` and `trying_dependent`, daily for `pregnant_dependent` and `bf_dependent`. */
export function doctorReminderEveryDays(route: Route, baby: BabyFlag): number | null {
  if (baby === 'pregnant_dependent' || baby === 'bf_dependent') return 1;
  if (routeLocks(route) || baby === 'trying_dependent') return 3;
  return null;
}
