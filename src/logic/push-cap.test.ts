import { applyCap, inQuietHours, priorityOf } from './push-cap';
import type { PlannedNotification } from './notify-plan';

const at = (d: number, h: number, m = 0) => new Date(2026, 11, d, h, m).getTime();
const n = (id: string, when: number): PlannedNotification => ({ id, at: when, body: 'b', full: 'f', route: '/' });
const O = { wake: 7 * 60, bed: 23 * 60, day7DoneAt: at(1, 9) };
const ids = (l: PlannedNotification[]) => l.map((x) => x.id);

describe('push cap', () => {
  it('sends at most 2 a day, by priority, and the rest become Home cards', () => {
    const r = applyCap([n('morning-1', at(10, 7)), n('trigger-1', at(10, 18)), n('checkin-1', at(10, 22)), n('win-30', at(10, 12))], O);
    expect(ids(r.sent)).toEqual(['trigger-1', 'checkin-1']);
    expect(ids(r.lost)).toEqual(['morning-1', 'win-30']);
  });

  it('safety pushes always send, even over the cap, and both send on one day', () => {
    const r = applyCap([n('safety-body-12h', at(10, 7)), n('doctor-0', at(10, 7, 30)), n('trigger-1', at(10, 18)), n('checkin-1', at(10, 22))], O);
    // Safety pushes count toward the cap, so the two of them fill the day.
    expect(ids(r.sent)).toEqual(['safety-body-12h', 'doctor-0']);
    expect(ids(r.lost)).toEqual(['trigger-1', 'checkin-1']);
    const three = applyCap([n('safety-body-12h', at(10, 7)), n('doctor-0', at(10, 7, 30)), n('doctor-1', at(10, 8))], O);
    expect(ids(three.sent)).toHaveLength(3);
  });

  it('keeps 3 hours between pushes and drops pushes in quiet hours', () => {
    const r = applyCap([n('trigger-1', at(10, 18)), n('checkin-1', at(10, 20)), n('morning-1', at(10, 5))], O);
    expect(ids(r.sent)).toEqual(['trigger-1']);
    expect(ids(r.lost)).toEqual(['morning-1', 'checkin-1']);
    expect(inQuietHours(at(10, 23, 30), 7 * 60, 23 * 60)).toBe(true);
    expect(inQuietHours(at(10, 1), 7 * 60, 23 * 60)).toBe(true);
    expect(inQuietHours(at(10, 12), 7 * 60, 23 * 60)).toBe(false);
  });

  it('does not count a booked call or a real-person message', () => {
    const r = applyCap([n('coach-call', at(10, 12)), n('trigger-1', at(10, 18)), n('checkin-1', at(10, 22))], O);
    expect(ids(r.sent)).toEqual(['coach-call', 'trigger-1', 'checkin-1']);
  });

  it('a milestone waits up to 2 days for a free slot, then is lost', () => {
    const day = (d: number) => [n(`trigger-${d}`, at(d, 18)), n(`checkin-${d}`, at(d, 22))];
    const r = applyCap([n('milestone-30', at(10, 12)), ...day(10), ...day(11), ...day(12)], O);
    expect(ids(r.sent).filter((x) => x === 'milestone-30')).toEqual([]);
    expect(ids(r.lost)).toContain('milestone-30');
    const free = applyCap([n('milestone-30', at(10, 12)), ...day(10), n('trigger-11', at(11, 18))], O);
    expect(free.sent.find((x) => x.id === 'milestone-30')?.at).toBe(at(11, 12));
  });

  it('health wins and milestones never send on the day of a slip follow-up', () => {
    const r = applyCap([n('slip-1', at(10, 8)), n('win-30', at(10, 12)), n('milestone-30', at(10, 14))], O);
    expect(ids(r.sent)).toContain('slip-1');
    expect(ids(r.lost)).toContain('win-30');
    expect(r.sent.find((x) => x.id === 'milestone-30')?.at).toBe(at(11, 14));
  });

  it('priority lists: Days 0 to 7 and from Day 8; unknown ids are everything else', () => {
    expect(priorityOf('lesson-3', false)).toBeLessThan(priorityOf('day-before-7', false));
    expect(priorityOf('health-book', false)).toBeLessThan(priorityOf('something-new', false));
    expect(priorityOf('slip-1', true)).toBeLessThan(priorityOf('trigger-0', true));
    expect(priorityOf('trigger-0', true)).toBeLessThan(priorityOf('checkin-0', true));
    expect(priorityOf('checkin-0', true)).toBeLessThan(priorityOf('weekend-first', true));
    expect(priorityOf('monthly-m4', true)).toBeLessThan(priorityOf('win-30', true));
    expect(priorityOf('morning-0', true)).toBeLessThan(priorityOf('x-new', true));
  });
});
