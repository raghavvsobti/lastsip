/** Alcohol-free beer, wine and spirits chips: below the other chips, never first; saving one shows the card once. */
export const isAfChip = (label: string) => /alcohol-free/i.test(label);

/** Moves the alcohol-free chips below the others ("Other" stays last). */
export function afLast<T extends string>(chips: readonly T[]): T[] {
  const other = chips.filter((c) => /^other$/i.test(c));
  const rest = chips.filter((c) => !/^other$/i.test(c));
  return [...rest.filter((c) => !isAfChip(c)), ...rest.filter(isAfChip), ...other];
}

export const showsAfCard = (chosen: readonly string[], seen: boolean | undefined) => !seen && chosen.some(isAfChip);
