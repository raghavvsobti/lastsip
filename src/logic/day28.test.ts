import { asksSuicide, drinkingAnswers, drinkingReply, drinkingScore, earlierCheck, opensSlipFlow, resultsColumns, showsDoctorLine, showsMoodLine } from './day28';

describe('Day 28 check', () => {
  it('Q5 Never zeroes Q6 and Q7', () => {
    expect(drinkingAnswers(0, 3, 4)).toEqual([0, 0, 0]);
    expect(drinkingScore(drinkingAnswers(2, 1, 0))).toBe(3);
  });
  it('opens the Slip flow at 2 to 3 times a week or once-a-week binges', () => {
    expect(opensSlipFlow(3, null)).toBe(true);
    expect(opensSlipFlow(2, 3)).toBe(true);
    expect(opensSlipFlow(2, 2)).toBe(false);
    expect(opensSlipFlow(0, null)).toBe(false);
  });
  it('asks the suicide question when Q1 + Q2 >= 3', () => {
    expect(asksSuicide([1, 2, 0, 0])).toBe(true);
    expect(asksSuicide([1, 1, 3, 3])).toBe(false);
  });
  it('mood line and doctor line', () => {
    expect(showsMoodLine(2, 3)).toBe(true);
    expect(showsMoodLine(2, 2)).toBe(false);
    expect(showsDoctorLine(3, 0, false)).toBe(true);
    expect(showsDoctorLine(3, 0, true)).toBe(false);
  });
  it('results columns with Day 0 not asked and an 84-day Day 28 column', () => {
    const c = resultsColumns({ kind: 84, day0: { audit: 7 }, day28: { audit: 2, phq2: 1, gad2: 0 }, today: { audit: 0, phq2: 0, gad2: 0 }, notAsked: 'Not asked' });
    expect(c.audit).toEqual({ day0: '7', day28: '2', today: '0' });
    expect(c.phq2.day0).toBe('Not asked');
    expect(resultsColumns({ kind: 28, day0: {}, today: { audit: 1, phq2: 1, gad2: 1 }, notAsked: 'x' }).audit.day28).toBeUndefined();
  });
  it('reply and earlier check', () => {
    expect(drinkingReply(0)).toBe('zero');
    expect(drinkingReply(2)).toBe('some');
    expect(earlierCheck([{ phq2: 1, gad2: 2, auditC: 3, source: 'day28' }])).toEqual({ audit: 3, phq2: 1, gad2: 2 });
    expect(earlierCheck([])).toBeUndefined();
  });
});
