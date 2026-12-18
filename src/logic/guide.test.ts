import { checkInsInLast, guideInviteDue, mentorInviteDue } from './guide';
import { DAY, localDateKey } from './time';

const now = new Date(2026, 5, 1, 9).getTime();
const dates = (n: number) => Array.from({ length: n }, (_, i) => localDateKey(now - (i + 1) * DAY));

describe('guide invite', () => {
  const base = { freeDays: 180, checkInDates: dates(12), now, alreadyGuide: false };
  it('needs 180 days and 10 check-ins in the last 60 days', () => {
    expect(guideInviteDue(base)).toBe(true);
    expect(guideInviteDue({ ...base, freeDays: 179 })).toBe(false);
    expect(guideInviteDue({ ...base, checkInDates: dates(9) })).toBe(false);
    expect(checkInsInLast(dates(70), now)).toBe(60);
  });
  it('not after a crisis card in the last 90 days', () => {
    expect(guideInviteDue({ ...base, crisisOpenedAt: [now - 30 * DAY] })).toBe(false);
    expect(guideInviteDue({ ...base, crisisOpenedAt: [now - 95 * DAY] })).toBe(true);
  });
  it('shows again once, 30 days after Not now', () => {
    const inv = { shownAt: now - 40 * DAY, notNowAt: now - 29 * DAY, count: 1 };
    expect(guideInviteDue({ ...base, invite: inv })).toBe(false);
    expect(guideInviteDue({ ...base, invite: { ...inv, notNowAt: now - 31 * DAY } })).toBe(true);
    expect(guideInviteDue({ ...base, invite: { ...inv, notNowAt: now - 31 * DAY, count: 2 } })).toBe(false);
  });
  it('mentor invite at a year', () => {
    expect(mentorInviteDue({ freeDays: 365, checkInDates: dates(10), now })).toBe(true);
    expect(mentorInviteDue({ freeDays: 364, checkInDates: dates(10), now })).toBe(false);
  });
});
