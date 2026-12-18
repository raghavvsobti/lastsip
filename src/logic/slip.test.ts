import { earnedTotalBadges, inSlipWindow, showsSlipPlan24, showsSlipResume, slipDoctorMessageShown, slipPlanLine, slipProblemText, slipThoughtChips } from './slip';
import { DAY } from './time';

describe('slip flow rules', () => {
  it('offers up to 3 saved thoughts, newest first, no repeats', () => {
    const t = [
      { thought: 'a', at: 1 },
      { thought: 'b', at: 2 },
      { thought: 'a', at: 3 },
      { thought: 'c', at: 4 },
      { thought: 'd', at: 5 },
    ];
    expect(slipThoughtChips(t)).toEqual(['d', 'c', 'a']);
    expect(slipThoughtChips([])).toEqual([]);
  });
  it('offers the newest problem that is not done', () => {
    expect(slipProblemText([{ text: 'Money', review: null }, { text: 'Work', review: 'done' }])).toBe('Money');
    expect(slipProblemText([])).toBeUndefined();
  });
  it('keeps the slip header window to 30 days', () => {
    const now = 100 * DAY;
    expect(inSlipWindow(now - 29 * DAY, now)).toBe(true);
    expect(inSlipWindow(now - 30 * DAY, now)).toBe(false);
    expect(inSlipWindow(undefined, now)).toBe(false);
  });
  it('shows the 24-hour plan for 24 hours', () => {
    expect(showsSlipPlan24(1000, 1000 + DAY - 1)).toBe(true);
    expect(showsSlipPlan24(1000, 1000 + DAY)).toBe(false);
  });
  it('shows the resume card from the next day', () => {
    const at = new Date(2026, 0, 5, 22).getTime();
    expect(showsSlipResume(at, new Date(2026, 0, 5, 23).getTime())).toBe(false);
    expect(showsSlipResume(at, new Date(2026, 0, 6, 7).getTime())).toBe(true);
    expect(showsSlipResume(undefined, at)).toBe(false);
  });
  it('knows when a doctor message showed in the slip', () => {
    expect(slipDoctorMessageShown(2, null)).toBe(true);
    expect(slipDoctorMessageShown(1, 'doctor')).toBe(true);
    expect(slipDoctorMessageShown(1, 'good')).toBe(false);
  });
  it('builds the Slip 5 plan line only when both fields exist', () => {
    const tpl = "Your plan: tell [person]. If it's two days, [field 2].";
    expect(slipPlanLine({ who: 'Sam', twoDays: 'Call my doctor' }, tpl)).toBe("Your plan: tell Sam. If it's two days, Call my doctor.");
    expect(slipPlanLine({ who: 'Sam' }, tpl)).toBeUndefined();
  });
  it('earns total free day badges', () => {
    expect(earnedTotalBadges(120, true)).toEqual([100]);
    expect(earnedTotalBadges(400, true)).toEqual([100, 365]);
    expect(earnedTotalBadges(400, false)).toEqual([]);
  });
});
