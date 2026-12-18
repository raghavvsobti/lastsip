import { afLast, isAfChip, showsAfCard } from './af-drinks';

it('puts alcohol-free chips below the others, Other last', () => {
  expect(afLast(['Sparkling water', 'Alcohol-free beer or wine', 'Juice', 'Other'])).toEqual(['Sparkling water', 'Juice', 'Alcohol-free beer or wine', 'Other']);
  expect(isAfChip('Alcohol-free beer or wine')).toBe(true);
});
it('shows the card once, when one of these chips is saved', () => {
  expect(showsAfCard(['Juice'], false)).toBe(false);
  expect(showsAfCard(['Alcohol-free beer or wine'], false)).toBe(true);
  expect(showsAfCard(['Alcohol-free beer or wine'], true)).toBe(false);
});
