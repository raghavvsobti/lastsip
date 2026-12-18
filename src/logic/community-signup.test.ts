import { buildRequest, cleanRequests, groupsOpen, REQUEST_FIELDS, startWeek, unsynced } from './community-signup';

const d = 86_400_000;

it('counts the start week', () => {
  expect(startWeek(undefined, 5)).toBe(1);
  expect(startWeek(1, 6 * d)).toBe(1);
  expect(startWeek(1, 7 * d + 1)).toBe(2);
  expect(startWeek(100, 50)).toBe(1);
});

it('builds a record with only the allowed fields and no health answers', () => {
  const r = buildRequest({ id: 'a', name: '  Sam   Lee ', phone: '+971501234567', country: 'ae', group: 'women', startedAt: 1, now: 15 * d });
  expect(Object.keys(r).sort()).toEqual([...REQUEST_FIELDS].sort());
  expect(r).toMatchObject({ name: 'Sam Lee', country: 'AE', status: 'requested', syncedAt: null, startWeek: 3, requestedAt: 15 * d });
  const text = JSON.stringify(r).toLowerCase();
  for (const bad of ['audit', 'drink', 'safety', 'mood', 'phq', 'doctor', 'diary']) expect(text).not.toContain(bad);
  expect(buildRequest({ id: 'b', name: 'x'.repeat(200), phone: '+1', country: 'US', group: 'mixed', now: 1 }).name).toHaveLength(60);
});

it('opens groups only when Day 7 is complete', () => {
  expect(groupsOpen(undefined)).toBe(false);
  expect(groupsOpen({})).toBe(false);
  expect(groupsOpen({ courseFinishedAt: 1 })).toBe(true);
});

it('cleans old and damaged lists and finds unsynced records', () => {
  expect(cleanRequests(undefined)).toEqual([]);
  expect(cleanRequests('x')).toEqual([]);
  const list = cleanRequests([null, { id: 1 }, { id: 'a', name: 'S', phone: '+1', requestedAt: 5, group: 'odd', syncedAt: 'no', status: 'odd' }, { id: 'b', name: 'T', phone: '+2', requestedAt: 6, group: 'men', startWeek: 3, country: 'AE', syncedAt: 9 }]);
  expect(list).toHaveLength(2);
  expect(list[0]).toMatchObject({ group: 'mixed', syncedAt: null, status: 'requested', startWeek: 1 });
  expect(unsynced(list).map((r) => r.id)).toEqual(['a']);
});
