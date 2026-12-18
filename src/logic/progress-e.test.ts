import { goodThingsWeek, progressBigNumber, showsGoodThingsBlock } from './progress-e';
import { DAY } from './time';

const now = Date.now();
describe('progress blocks', () => {
  it('keeps the last 7 days, newest first', () => {
    const list = [{ text: 'a', at: now - 8 * DAY }, { text: 'b', at: now - 2 * DAY }, { text: 'c', at: now - DAY }, { text: '  ', at: now }];
    expect(goodThingsWeek(list, now).map((x) => x.text)).toEqual(['c', 'b']);
  });
  it('hides Block 6 when never filled and past Day 30', () => {
    expect(showsGoodThingsBlock([], 31)).toBe(false);
    expect(showsGoodThingsBlock([], 30)).toBe(true);
    expect(showsGoodThingsBlock([{}], 90)).toBe(true);
  });
  it('leads with total free days after a slip', () => {
    expect(progressBigNumber({ daysFree: 0, totalFreeDays: 31, inSlipWindow: true })).toEqual({ value: 31, slip: true });
    expect(progressBigNumber({ daysFree: 5, totalFreeDays: 31, inSlipWindow: false })).toEqual({ value: 5, slip: false });
  });
});
