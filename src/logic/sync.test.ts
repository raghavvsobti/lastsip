import { initialState, type AppState } from '@/store/state';

import { decideOnSignIn, decideRoutine, hasProgress, mergeAppendOnly, mergeSnapshots, moreProgress, progressScore, retryDelayMs } from './sync';

const diary = (id: string, at = 1000) => ({ id, loggedAt: at, drank: true });
const withProgress = (patch: Partial<AppState> = {}): AppState => ({
  ...initialState(),
  consentAt: 1,
  program: { completedAt: { 0: 5, 1: 6 }, stepReached: {} },
  ...patch,
});
const fresh = (): AppState => ({ ...initialState(), consentAt: 1 });

describe('progress', () => {
  it('a fresh install has none, even after consent', () => {
    expect(hasProgress(initialState())).toBe(false);
    expect(hasProgress(fresh())).toBe(false);
  });
  it('counts days, diary entries and answers', () => {
    expect(hasProgress(withProgress())).toBe(true);
    expect(progressScore(withProgress({ diary: [diary('a')] }))).toBeGreaterThan(progressScore(withProgress()));
    expect(hasProgress({ ...fresh(), diary: [diary('a')] })).toBe(true);
  });
});

describe('append-only merge', () => {
  it('keeps diary entries from both sides by id', () => {
    const a = withProgress({ diary: [diary('1', 10), diary('2', 20)] });
    const b = withProgress({ diary: [diary('2', 20), diary('3', 30)] });
    const merged = mergeAppendOnly(a, b);
    expect(merged.diary?.map((d) => d.id)).toEqual(['1', '2', '3']);
  });
  it('merges slips by time, check-ins by date and milestones as a set', () => {
    const a = withProgress({ slips: [{ at: 1, amount: 0, causes: [] }], checkIns: [{ date: '2026-01-01' } as never], milestonesSeen: [1, 3] });
    const b = withProgress({ slips: [{ at: 2, amount: 1, causes: [] }, { at: 1, amount: 0, causes: [] }], checkIns: [{ date: '2026-01-02' } as never], milestonesSeen: [3, 7] });
    const m = mergeAppendOnly(a, b);
    expect(m.slips?.map((s) => s.at)).toEqual([1, 2]);
    expect(m.checkIns?.map((c) => c.date)).toEqual(['2026-01-01', '2026-01-02']);
    expect(m.milestonesSeen).toEqual([1, 3, 7]);
  });
  it('a community request that reached the account stays synced', () => {
    const req = { id: 'r', name: 'A', phone: '+1', country: 'AE', group: 'mixed' as const, startWeek: 1, requestedAt: 1, status: 'requested' as const };
    const a = withProgress({ communityRequests: [{ ...req, syncedAt: null }] });
    const b = withProgress({ communityRequests: [{ ...req, syncedAt: 99 }] });
    expect(mergeAppendOnly(a, b).communityRequests?.[0].syncedAt).toBe(99);
    expect(mergeAppendOnly(b, a).communityRequests?.[0].syncedAt).toBe(99);
  });
});

describe('last write wins', () => {
  it('takes the newer state for plain fields and still merges lists', () => {
    const older = { state: withProgress({ firstName: 'Old', diary: [diary('old')] }), updatedAt: 100 };
    const newer = { state: withProgress({ firstName: 'New', diary: [diary('new')] }), updatedAt: 200 };
    const merged = mergeSnapshots(older, newer);
    expect(merged.firstName).toBe('New');
    expect(merged.diary.map((d) => d.id).sort()).toEqual(['new', 'old']);
    expect(mergeSnapshots(newer, older).firstName).toBe('New');
  });
});

describe('moreProgress', () => {
  it('prefers more progress, then the newer copy', () => {
    const big = { state: withProgress({ program: { completedAt: { 0: 1, 1: 1, 2: 1 }, stepReached: {} } }), updatedAt: 1 };
    const small = { state: withProgress(), updatedAt: 999 };
    expect(moreProgress(big, small)).toBe(big);
    const same = { state: withProgress(), updatedAt: 5 };
    expect(moreProgress(small, same)).toBe(small);
  });
});

describe('decision on sign-in', () => {
  const local = (state: AppState, updatedAt = 100) => ({ state, updatedAt });
  it('account empty: push this phone', () => {
    const d = decideOnSignIn(local(withProgress()), undefined);
    expect(d.action).toBe('push_local');
    expect(d.push).toBe(true);
  });
  it('account empty and nothing agreed yet: do nothing', () => {
    const d = decideOnSignIn(local(initialState()), undefined);
    expect(d.action).toBe('nothing');
    expect(d.push).toBe(false);
  });
  it('new phone with no progress: take the account copy', () => {
    const remote = local(withProgress({ firstName: 'Sam' }), 500);
    const d = decideOnSignIn(local(fresh()), remote);
    expect(d.action).toBe('take_remote');
    expect(d.next).toBe(remote.state);
    expect(d.push).toBe(false);
    expect(d.backup).toBeUndefined();
  });
  it('no state at all on the phone: take the account copy', () => {
    const remote = local(withProgress(), 500);
    expect(decideOnSignIn(undefined, remote).action).toBe('take_remote');
  });
  it('progress on both: keep the bigger one, back up the other and merge diary entries', () => {
    const mine = local(withProgress({ diary: [diary('mine')], firstName: 'Mine' }), 100);
    const theirs = local(withProgress({ program: { completedAt: { 0: 1, 1: 1, 2: 1, 3: 1 }, stepReached: {} }, diary: [diary('theirs')], firstName: 'Theirs' }), 50);
    const d = decideOnSignIn(mine, theirs);
    expect(d.action).toBe('merge');
    expect(d.next?.firstName).toBe('Theirs');
    expect(d.next?.diary.map((x) => x.id).sort()).toEqual(['mine', 'theirs']);
    expect(d.backup).toBe(mine.state);
    expect(d.push).toBe(true);
  });
  it('equal progress: the newer copy wins', () => {
    const mine = local(withProgress({ firstName: 'Mine' }), 900);
    const theirs = local(withProgress({ firstName: 'Theirs' }), 100);
    const d = decideOnSignIn(mine, theirs);
    expect(d.next?.firstName).toBe('Mine');
    expect(d.backup).toBe(theirs.state);
  });
  it('account copy has no progress but the phone does: keep the phone', () => {
    const d = decideOnSignIn(local(withProgress({ diary: [diary('a')] })), local(fresh(), 10));
    expect(d.action).toBe('push_local');
    expect(d.push).toBe(true);
  });
});

describe('routine decision', () => {
  const snap = (state: AppState, updatedAt: number) => ({ state, updatedAt });
  it('pushes when only this phone changed', () => {
    const s = snap(withProgress(), 100);
    const d = decideRoutine({ local: s, dirty: true, remote: snap(withProgress(), 50), serverSeenAt: 50 });
    expect(d.action).toBe('push');
  });
  it('does nothing when nothing changed anywhere', () => {
    expect(decideRoutine({ local: snap(withProgress(), 50), dirty: false, remote: snap(withProgress(), 50), serverSeenAt: 50 }).action).toBe('none');
  });
  it('pulls when another phone wrote and this phone has no changes', () => {
    const remote = snap(withProgress({ firstName: 'Other' }), 300);
    const d = decideRoutine({ local: snap(withProgress({ firstName: 'Me' }), 50), dirty: false, remote, serverSeenAt: 50 });
    expect(d.action).toBe('pull');
    expect(d.next?.firstName).toBe('Other');
  });
  it('pull keeps a diary entry only this phone has and sends it', () => {
    const remote = snap(withProgress({ diary: [diary('x')] }), 300);
    const d = decideRoutine({ local: snap(withProgress({ diary: [diary('y')] }), 50), dirty: false, remote, serverSeenAt: 50 });
    expect(d.next?.diary.map((e) => e.id).sort()).toEqual(['x', 'y']);
    expect(d.push).toBe(true);
  });
  it('merges when both changed: newer plain fields win, diary from both', () => {
    const local = snap(withProgress({ firstName: 'Me', diary: [diary('a')] }), 400);
    const remote = snap(withProgress({ firstName: 'Other', diary: [diary('b')] }), 300);
    const d = decideRoutine({ local, dirty: true, remote, serverSeenAt: 50 });
    expect(d.action).toBe('merge');
    expect(d.next?.firstName).toBe('Me');
    expect(d.next?.diary).toHaveLength(2);
    expect(d.push).toBe(true);
  });
  it('pushes when the account has no copy yet (and the user agreed)', () => {
    expect(decideRoutine({ local: snap(withProgress(), 1), dirty: false, remote: undefined, serverSeenAt: undefined }).push).toBe(true);
    expect(decideRoutine({ local: snap(initialState(), 1), dirty: false, remote: undefined, serverSeenAt: undefined }).push).toBe(false);
  });
});

it('retry waits grow and stop at 5 minutes', () => {
  expect(retryDelayMs(1)).toBe(15_000);
  expect(retryDelayMs(2)).toBe(30_000);
  expect(retryDelayMs(20)).toBe(300_000);
});
