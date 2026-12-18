import { costPerDrinkOf, drinksPerWeekOf } from './money';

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
