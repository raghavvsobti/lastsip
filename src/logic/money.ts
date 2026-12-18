/**
 * Money maths (screen 4.1 and the Progress tab).
 *  - Money per year = drinks per week x cost per drink x 52.14
 *  - Money in 10 years = money per year x 10
 *  - Hours per year = (drinks per week x 52 x 0.5) + (hangover mornings per month x 12 x 4)
 *    (0.5 h per drink and 4 h per hangover morning are team estimates; shown with "about")
 *  - Example total = example price x 3 x 365
 *  - Drinks not taken = drinks per week / 7 x days free, rounded down
 *  - Money saved = drinks not taken x cost per drink
 */
export const WEEKS_PER_YEAR = 52.14;

/**
 * Mornings per month for each answer to "How many mornings a month do you wake up
 * feeling rough after drinking?" (0 / 1 to 3 / 4 to 8 / 9 to 15 / More than 15).
 * Midpoints of each range; "More than 15" counts as 20. Team estimate.
 */
export const HANGOVER_MORNINGS = [0, 2, 6, 12, 20] as const;

export function moneyPerYear(drinksPerWeek: number, costPerDrink: number): number {
  return drinksPerWeek * costPerDrink * WEEKS_PER_YEAR;
}

export function moneyInTenYears(drinksPerWeek: number, costPerDrink: number): number {
  return moneyPerYear(drinksPerWeek, costPerDrink) * 10;
}

export function hoursPerYear(drinksPerWeek: number, hangoverAnswer: number | undefined): number {
  const mornings = hangoverAnswer === undefined ? 0 : (HANGOVER_MORNINGS[hangoverAnswer] ?? 0);
  return drinksPerWeek * 52 * 0.5 + mornings * 12 * 4;
}

export function daysPerYear(hours: number): number {
  return Math.round(hours / 24);
}

export function exampleTotal(examplePrice: number): number {
  return examplePrice * 3 * 365;
}

export function drinksNotTaken(drinksPerWeek: number, daysFree: number): number {
  return Math.floor((drinksPerWeek / 7) * daysFree);
}

export function moneySaved(drinksPerWeek: number, costPerDrink: number, daysFree: number): number {
  return drinksNotTaken(drinksPerWeek, daysFree) * costPerDrink;
}

export type GoalState =
  | { kind: 'none' }
  | { kind: 'noPrice' }
  | { kind: 'progress'; percent: number }
  | { kind: 'reached' };

export function goalState(goal: { text: string; price?: number } | undefined, saved: number): GoalState {
  if (!goal?.text) return { kind: 'none' };
  if (!goal.price || goal.price <= 0) return { kind: 'noPrice' };
  if (saved >= goal.price) return { kind: 'reached' };
  return { kind: 'progress', percent: Math.floor((saved / goal.price) * 100) };
}

export function formatMoney(amount: number, currency: string, locale?: string): string {
  try {
    return new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return `${Math.round(amount).toLocaleString(locale)} ${currency}`;
  }
}

/**
 * 0.6 field 2 stepper values (standard 10 g drinks per serving), in the order of the copy:
 * small beer 330 ml, pint, strong beer 500 ml 8%, wine 175 ml, wine 250 ml, wine bottle,
 * spirits shot, spirits bottle, other. `[advisor]` per launch country.
 */
export const SERVING_IDS = ['beerSmall', 'pint', 'strongBeer', 'wineGlass', 'wineLarge', 'wineBottle', 'shot', 'spiritsBottle', 'other'] as const;
export type ServingId = (typeof SERVING_IDS)[number];
export const SERVING_DRINKS: Readonly<Record<ServingId, number>> = {
  beerSmall: 1.3,
  pint: 2,
  strongBeer: 3,
  wineGlass: 1.8,
  wineLarge: 2.5,
  wineBottle: 7.5,
  shot: 1,
  spiritsBottle: 22,
  other: 1,
};

/** `drinks per week` = sum of servings x values, rounded. */
export function drinksPerWeekOf(servings: Partial<Record<string, number>>): number {
  return Math.round(SERVING_IDS.reduce((sum, id) => sum + (servings[id] ?? 0) * SERVING_DRINKS[id], 0));
}

/** `cost per drink` = weekly spend / drinks per week (0 when there are no drinks: money lines hide). */
export function costPerDrinkOf(weeklySpend: number, drinksPerWeek: number): number {
  return drinksPerWeek > 0 && Number.isFinite(weeklySpend) ? weeklySpend / drinksPerWeek : 0;
}

/**
 * Version 3 Progress formula: each free day that falls on a ticked drinking day adds
 * drinks per week / number of ticked days. "It changes" (or no days, older saves) adds
 * drinks per week / 7 every day. Free days are counted back from `now`. Rounded down.
 */
export function drinksNotTakenOnDrinkDays(drinksPerWeek: number, drinkDays: readonly number[] | 'varies' | undefined, freeDays: number, now: number): number {
  if (drinkDays === undefined || drinkDays === 'varies' || drinkDays.length === 0) return drinksNotTaken(drinksPerWeek, freeDays);
  const perDay = drinksPerWeek / drinkDays.length;
  let total = 0;
  const d = new Date(now);
  for (let i = 0; i < Math.floor(freeDays); i++) {
    if (drinkDays.includes(d.getDay())) total += perDay;
    d.setDate(d.getDate() - 1);
  }
  return Math.floor(total);
}

/** Money saved = drinks not taken x cost per drink, plus the weekly extras from 4.1. */
export function moneySavedV3(opts: { drinksPerWeek: number; costPerDrink: number; drinkDays?: readonly number[] | 'varies'; extrasPerWeek?: number; freeDays: number; now: number }): number {
  const drinks = drinksNotTakenOnDrinkDays(opts.drinksPerWeek, opts.drinkDays, opts.freeDays, opts.now);
  return drinks * opts.costPerDrink + ((opts.extrasPerWeek ?? 0) / 7) * opts.freeDays;
}

/**
 * Drinking days from 0.6 (before-trigger pushes, the evening card). With "It changes", or
 * for saves from before the field: every day until Day 30, then Thursday to Saturday.
 */
export function isDrinkingDay(drinkDays: readonly number[] | 'varies' | undefined, weekday: number, dayFree: number): boolean {
  if (drinkDays === undefined || drinkDays === 'varies' || drinkDays.length === 0) return dayFree < 30 || weekday >= 4;
  return drinkDays.includes(weekday);
}
