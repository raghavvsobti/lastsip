import { bookReminderAt, bpLevel, formatBp, healthTopLine, parseBp } from './health';

describe('0.6e health numbers', () => {
  it('reads blood pressure from two numbers', () => {
    expect(parseBp('120/80')).toEqual([120, 80]);
    expect(parseBp(' 135 / 85 ')).toEqual([135, 85]);
    expect(parseBp('120')).toBeNull();
    expect(parseBp(undefined)).toBeNull();
    expect(formatBp(' 120', '80 ')).toBe('120/80');
  });

  it('flags 140/90 and 180/120, either number counts', () => {
    expect(bpLevel('139/89')).toBe('none');
    expect(bpLevel('140/80')).toBe('high');
    expect(bpLevel('120/90')).toBe('high');
    expect(bpLevel('179/119')).toBe('high');
    expect(bpLevel('180/80')).toBe('urgent');
    expect(bpLevel('150/120')).toBe('urgent');
    expect(bpLevel(undefined)).toBe('none');
  });

  it('picks the top line by flag first, then route', () => {
    expect(healthTopLine('safe', 'none')).toBeNull();
    expect(healthTopLine('withdrawal', 'none')).toBe('doctor');
    expect(healthTopLine('medicine', 'bf_dependent')).toBe('doctor');
    expect(healthTopLine('withdrawal', 'pregnant_dependent')).toBe('pregnant');
    expect(healthTopLine('safe', 'pregnant_stop_now')).toBe('pregnant');
  });

  it('reminds tomorrow, 2 hours after wake-up time', () => {
    const now = new Date(2026, 11, 10, 21, 30).getTime();
    expect(bookReminderAt(now, '06:30')).toBe(new Date(2026, 11, 11, 8, 30).getTime());
    expect(bookReminderAt(now, undefined)).toBe(new Date(2026, 11, 11, 9, 0).getTime());
  });
});
