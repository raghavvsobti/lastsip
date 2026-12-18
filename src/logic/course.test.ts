import { courseFinished, courseFinishedAtFor, courseRouteOpen, visibleTabs } from './course';
import { redoDays6And7 } from './program';

const before = {};
const after = { courseFinishedAt: 4 };

it('hides Progress and Tools until Day 7 has been completed', () => {
  expect(courseFinished(before)).toBe(false);
  expect(visibleTabs(before)).toEqual(['index', 'community', 'profile']);
  expect(courseFinished(after)).toBe(true);
  expect(visibleTabs(after)).toEqual(['index', 'progress', 'community', 'tools', 'profile']);
});

it('stays finished through a slip redo of Day 6 and Day 7 (once done, it is done)', () => {
  const redo = redoDays6And7({ completedAt: { 0: 1, 6: 3, 7: 4 }, stepReached: {} } as never, Date.now());
  expect(redo.completedAt[7]).toBeUndefined();
  expect(courseFinished({ courseFinishedAt: 4 })).toBe(true);
  expect(visibleTabs({ courseFinishedAt: 4 })).toHaveLength(5);
});

describe('courseFinishedAtFor (old saves)', () => {
  it('keeps a stored value', () => expect(courseFinishedAtFor({ courseFinishedAt: 9, completedAt: { 7: 5 } }, 3)).toBe(9));
  it('uses completedAt[7] when it exists', () => expect(courseFinishedAtFor({ completedAt: { 7: 5 } }, 3)).toBe(5));
  it('uses freeSince when Day 7 was cleared by a redo', () => expect(courseFinishedAtFor({ completedAt: { 0: 1 } }, 3)).toBe(3));
  it('stays unset before Day 7', () => expect(courseFinishedAtFor({ completedAt: { 0: 1, 6: 2 } }, undefined)).toBeUndefined());
  it('ignores junk values', () => expect(courseFinishedAtFor({ courseFinishedAt: 'x', completedAt: {} }, Number.NaN)).toBeUndefined());
});

describe('courseRouteOpen', () => {
  it('opens every day before the course is finished', () => {
    for (const d of [0, 1, 6, 7]) expect(courseRouteOpen({}, d, false)).toBe(true);
  });
  it('closes every day after it, with no redo', () => {
    for (const d of [0, 1, 5, 6, 7]) expect(courseRouteOpen(after, d, false)).toBe(false);
  });
  it('opens only Days 6 and 7 during a redo', () => {
    expect(courseRouteOpen(after, 6, true)).toBe(true);
    expect(courseRouteOpen(after, 7, true)).toBe(true);
    for (const d of [0, 1, 5]) expect(courseRouteOpen(after, d, true)).toBe(false);
  });
});
