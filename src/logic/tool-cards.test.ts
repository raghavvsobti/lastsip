import { toolCardsSeen } from './tool-cards';

describe('Tools rows for the Day 5 and Day 6 cards', () => {
  it('hides every row before the cards have shown', () => {
    expect(toolCardsSeen({ program: { completedAt: { 4: 1 } } })).toEqual({ myLines: false, firstWeeks: false, medicine: false });
  });
  it('shows a row once its card has shown, or its day is done', () => {
    expect(toolCardsSeen({ seenCards: { firstWeeks: 5 }, program: { completedAt: {} } })).toEqual({ myLines: false, firstWeeks: true, medicine: false });
    expect(toolCardsSeen({ program: { completedAt: { 5: 1, 6: 2 } } })).toEqual({ myLines: true, firstWeeks: true, medicine: true });
  });
});
