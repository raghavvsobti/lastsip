import { earnedBadges, pendingMilestones } from './timeline';

describe('milestones after Day 7', () => {
  it('adds the new rows and yearly milestones after 5 years', () => {
    expect(pendingMilestones(61, [1, 3, 7, 30])).toEqual([14, 60]);
    expect(pendingMilestones(2200, [1, 3, 7, 14, 30, 60, 90, 180, 270, 365, 730, 1095, 1825])).toEqual([2190]);
  });
  it('total-free-days milestones only after a slip', () => {
    const seen = [1, 3, 7, 14, 30, 60, 90];
    expect(pendingMilestones(10, [1, 3, 7], { total: 120, slipped: true })).toEqual([-100]);
    expect(pendingMilestones(10, [1, 3, 7, -100], { total: 120, slipped: true })).toEqual([]);
    expect(pendingMilestones(10, [1, 3, 7], { total: 120, slipped: false })).toEqual([]);
    expect(seen.length).toBe(7);
  });
  it('total badges need a slip and the total', () => {
    const badges = [
      { id: 'milestone-30', group: 'milestone' as const, day: 30 },
      { id: 'milestone-total-100', group: 'milestone' as const, day: 100, total: true },
    ];
    expect([...earnedBadges(badges, [], 5, { total: 150, slipped: true })]).toEqual(['milestone-total-100']);
    expect([...earnedBadges(badges, [], 5, { total: 150, slipped: false })]).toEqual([]);
  });
});
