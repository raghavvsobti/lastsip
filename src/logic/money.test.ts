import { isDrinkingDay, costPerDrinkOf, drinksNotTakenOnDrinkDays, drinksPerWeekOf, moneySavedV3 } from './money';

describe('0.6 real pour sizes', () => {
  it('works out drinks per week from servings (halves allowed), rounded', () => {
    expect(drinksPerWeekOf({ pint: 3, wineBottle: 1 })).toBe(14); // 6 + 7.5 = 13.5
    expect(drinksPerWeekOf({ beerSmall: 0.5, shot: 2 })).toBe(3); // 0.65 + 2
    expect(drinksPerWeekOf({ spiritsBottle: 1 })).toBe(22);
    expect(drinksPerWeekOf({})).toBe(0);
  });
  it('works out cost per drink from the weekly spend, 0 with no drinks', () => {
    expect(costPerDrinkOf(70, 14)).toBe(5);
    expect(costPerDrinkOf(70, 0)).toBe(0);
  });
});

describe('Progress counts only drinking days (version 3)', () => {
  const sat = new Date(2026, 11, 19, 12).getTime(); // a Saturday
  it('adds drinks per week / ticked days on each free drinking day', () => {
    // Fri and Sat ticked, 7 days free back from Saturday: one Friday and one Saturday.
    expect(drinksNotTakenOnDrinkDays(14, [5, 6], 7, sat)).toBe(14);
    expect(drinksNotTakenOnDrinkDays(14, [5, 6], 1, sat)).toBe(7);
  });
  it('falls back to every day for "It changes" and older saves', () => {
    expect(drinksNotTakenOnDrinkDays(14, 'varies', 3, sat)).toBe(6);
    expect(drinksNotTakenOnDrinkDays(14, undefined, 3, sat)).toBe(6);
  });
  it('adds the 4.1 extras to money saved', () => {
    expect(moneySavedV3({ drinksPerWeek: 14, costPerDrink: 5, drinkDays: 'varies', extrasPerWeek: 70, freeDays: 7, now: sat })).toBe(14 * 5 + 70);
  });
});

describe('drinking days', () => {
  it('follows the ticked days, else every day to Day 30 then Thursday to Saturday', () => {
    expect(isDrinkingDay([5, 6], 5, 40)).toBe(true);
    expect(isDrinkingDay([5, 6], 1, 2)).toBe(false);
    expect(isDrinkingDay('varies', 1, 10)).toBe(true);
    expect(isDrinkingDay(undefined, 1, 31)).toBe(false);
    expect(isDrinkingDay(undefined, 4, 31)).toBe(true);
  });
});
