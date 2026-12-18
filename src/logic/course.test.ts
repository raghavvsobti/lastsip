import { courseFinished, visibleTabs } from './course';
import { redoDays6And7 } from './program';

const before = { completedAt: { 0: 1, 1: 2, 6: 3 } };
const after = { completedAt: { 0: 1, 6: 3, 7: 4 } };

it('hides Progress and Tools until Day 7 is complete', () => {
  expect(courseFinished(before)).toBe(false);
  expect(visibleTabs(before)).toEqual(['index', 'community', 'profile']);
  expect(courseFinished(after)).toBe(true);
  expect(visibleTabs(after)).toEqual(['index', 'progress', 'community', 'tools', 'profile']);
});

it('opens the course again on a slip redo of Day 6 and Day 7', () => {
  const redo = redoDays6And7({ ...after, stepReached: {} } as never, Date.now());
  expect(courseFinished(redo)).toBe(false);
});
