/** Tools rows "My lines", "The first few weeks, honestly" and "Medicine helps too" show once their screens have shown (or their day is done). */
export interface ToolCardsState {
  seenCards?: { myLines?: number; firstWeeks?: number; medicine?: number };
  program: { completedAt: Partial<Record<number, number>> };
}

export function toolCardsSeen(s: ToolCardsState): { myLines: boolean; firstWeeks: boolean; medicine: boolean } {
  const done = (day: number) => s.program.completedAt[day] !== undefined;
  return {
    myLines: s.seenCards?.myLines !== undefined || done(5),
    firstWeeks: s.seenCards?.firstWeeks !== undefined || done(6),
    medicine: s.seenCards?.medicine !== undefined || done(6),
  };
}
