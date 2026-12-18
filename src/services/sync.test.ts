import type { AppStateStatus } from 'react-native';

import { buildRequest, type JoinRequest } from '@/logic/community-signup';
import { getState, replaceState, resetState, setState } from '@/store';
import { initialState, type AppState } from '@/store/state';
import { loadMeta, resetMetaCache } from '@/store/sync-meta';
import { syncStorage } from '@/store/sync-storage';

import { communityRequests } from './community-requests';
import { createSyncEngine, PUSH_DELAY_MS } from './sync';
import type { Remote, RemoteRow } from './sync-remote';

const USER = { id: 'user-1', email: 'a@b.c', name: 'A' };
let nowMs = 1_000_000;

class FakeRemote implements Remote {
  row: RemoteRow | null = null;
  requests: JoinRequest[] = [];
  pushes = 0;
  fetches = 0;
  offline = false;
  profiles = 0;
  async fetchState() {
    this.fetches++;
    if (this.offline) throw new Error('network');
    return this.row;
  }
  async pushState(_: string, row: { state: AppState; updatedAt: number; deviceId: string }) {
    if (this.offline) throw new Error('network');
    this.pushes++;
    this.row = { state: JSON.parse(JSON.stringify(row.state)), schemaVersion: 1, updatedAt: row.updatedAt, deviceId: row.deviceId };
  }
  async pushRequests(_: string, requests: readonly JoinRequest[]) {
    if (this.offline) throw new Error('network');
    this.requests.push(...requests);
  }
  async saveProfile() {
    this.profiles++;
  }
}

let remote: FakeRemote;
let appStateListener: ((s: AppStateStatus) => void) | undefined;

function engine() {
  return createSyncEngine({
    remote,
    now: () => nowMs,
    onAppState: (l) => {
      appStateListener = l;
      return () => {
        appStateListener = undefined;
      };
    },
  });
}

const progress = (patch: Partial<AppState> = {}): AppState => ({
  ...initialState(),
  consentAt: 5,
  program: { completedAt: { 0: 1, 1: 2 }, stepReached: {} },
  ...patch,
});
const diary = (id: string) => ({ id, loggedAt: 10, drank: false });
const seedRemote = (state: AppState, updatedAt = 500_000) => {
  remote.row = { state: JSON.parse(JSON.stringify(state)), schemaVersion: 1, updatedAt, deviceId: 'other' };
};
const settle = async () => {
  for (let i = 0; i < 10; i++) await Promise.resolve();
};

beforeEach(() => {
  jest.useFakeTimers();
  remote = new FakeRemote();
  syncStorage.clear();
  resetMetaCache();
  resetState();
  nowMs = 1_000_000;
});
afterEach(() => {
  jest.useRealTimers();
});

describe('on sign-in', () => {
  it('a new phone with no progress takes the account copy', async () => {
    seedRemote(progress({ firstName: 'Sam', diary: [diary('d1')] }));
    const sync = engine();
    const r = await sync.onSignedIn(USER);
    expect(r.action).toBe('take_remote');
    expect(getState().firstName).toBe('Sam');
    expect(getState().diary).toHaveLength(1);
    expect(loadMeta().userId).toBe(USER.id);
    expect(sync.backups()).toHaveLength(0);
    await settle();
    expect(remote.pushes).toBe(0);
    sync.stop();
  });

  it('progress on both: keeps the bigger copy, saves the other as a backup, merges diary entries', async () => {
    seedRemote(progress({ program: { completedAt: { 0: 1, 1: 1, 2: 1, 3: 1 }, stepReached: {} }, diary: [diary('theirs')], firstName: 'Theirs' }));
    replaceState(progress({ diary: [diary('mine')], firstName: 'Mine' }));
    const sync = engine();
    const r = await sync.onSignedIn(USER);
    expect(r.action).toBe('merge');
    expect(getState().firstName).toBe('Theirs');
    expect(getState().diary.map((d) => d.id).sort()).toEqual(['mine', 'theirs']);
    expect(sync.backups()).toHaveLength(1);
    expect(JSON.parse(sync.backups()[0].state).firstName).toBe('Mine');
    await settle();
    expect(remote.pushes).toBe(1);
    expect(remote.row?.state.diary).toHaveLength(2);
    sync.stop();
  });

  it('the developer panel restores a saved copy', async () => {
    seedRemote(progress({ program: { completedAt: { 0: 1, 1: 1, 2: 1, 3: 1 }, stepReached: {} }, firstName: 'Theirs' }));
    replaceState(progress({ firstName: 'Mine' }));
    const sync = engine();
    await sync.onSignedIn(USER);
    expect(sync.restoreBackup(0)).toBe(true);
    expect(getState().firstName).toBe('Mine');
    expect(sync.restoreBackup(5)).toBe(false);
    sync.stop();
  });

  it('an empty account gets this phone', async () => {
    replaceState(progress({ firstName: 'Mine' }));
    const sync = engine();
    expect((await sync.onSignedIn(USER)).action).toBe('push_local');
    await settle();
    expect(remote.row?.state.firstName).toBe('Mine');
    expect(remote.profiles).toBe(1);
    sync.stop();
  });

  it('fails without internet and changes nothing', async () => {
    replaceState(progress({ firstName: 'Mine' }));
    remote.offline = true;
    const sync = engine();
    await expect(sync.onSignedIn(USER)).rejects.toThrow();
    expect(getState().firstName).toBe('Mine');
    expect(loadMeta().userId).toBeUndefined();
  });

  it('never sends another account\'s data to this account', async () => {
    replaceState(progress({ firstName: 'Old account' }));
    const sync = engine();
    await sync.onSignedIn(USER);
    await settle();
    sync.stop();
    remote = new FakeRemote();
    const sync2 = engine();
    await sync2.onSignedIn({ id: 'user-2', email: 'x@y.z', name: null });
    await settle();
    expect(remote.pushes).toBe(0);
    expect(getState().firstName).toBeUndefined();
    expect(sync2.backups()).toHaveLength(1);
    sync2.stop();
  });
});

describe('after sign-in', () => {
  it('pushes about 5 seconds after the last change, not before', async () => {
    seedRemote(progress(), 400_000);
    replaceState(progress());
    const sync = engine();
    await sync.onSignedIn(USER);
    await settle();
    const base = remote.pushes;
    nowMs += 1000;
    setState({ firstName: 'A' });
    jest.advanceTimersByTime(PUSH_DELAY_MS - 100);
    setState({ firstName: 'AB' });
    jest.advanceTimersByTime(PUSH_DELAY_MS - 100);
    await settle();
    expect(remote.pushes).toBe(base);
    jest.advanceTimersByTime(200);
    await settle();
    expect(remote.pushes).toBe(base + 1);
    expect(remote.row?.state.firstName).toBe('AB');
    expect(sync.hasUnsaved()).toBe(false);
    sync.stop();
  });

  it('pushes when the app goes to the background', async () => {
    replaceState(progress());
    const sync = engine();
    await sync.onSignedIn(USER);
    await settle();
    const base = remote.pushes;
    setState({ firstName: 'Quick' });
    appStateListener?.('background');
    await settle();
    expect(remote.pushes).toBe(base + 1);
    expect(remote.row?.state.firstName).toBe('Quick');
    sync.stop();
  });

  it('pulls a change from another phone when the app comes to the front', async () => {
    replaceState(progress({ firstName: 'Mine' }));
    const sync = engine();
    await sync.onSignedIn(USER);
    await settle();
    seedRemote(progress({ firstName: 'From phone two', diary: [diary('p2')] }), nowMs + 60_000);
    appStateListener?.('active');
    await settle();
    expect(getState().firstName).toBe('From phone two');
    expect(getState().diary.map((d) => d.id)).toContain('p2');
    sync.stop();
  });

  it('works offline and retries later without losing the change', async () => {
    replaceState(progress());
    const sync = engine();
    await sync.onSignedIn(USER);
    await settle();
    remote.offline = true;
    setState({ firstName: 'Offline' });
    jest.advanceTimersByTime(PUSH_DELAY_MS + 10);
    await settle();
    expect(sync.getStatus().state).toBe('waiting');
    expect(sync.hasUnsaved()).toBe(true);
    expect(getState().firstName).toBe('Offline');
    remote.offline = false;
    jest.advanceTimersByTime(20_000);
    await settle();
    expect(remote.row?.state.firstName).toBe('Offline');
    expect(sync.hasUnsaved()).toBe(false);
    sync.stop();
  });

  it('flush tells the caller when changes are still unsaved', async () => {
    replaceState(progress());
    const sync = engine();
    await sync.onSignedIn(USER);
    await settle();
    remote.offline = true;
    setState({ firstName: 'Lost?' });
    expect(await sync.flush()).toBe(false);
    remote.offline = false;
    expect(await sync.flush()).toBe(true);
    sync.stop();
  });

  it('sends community requests to the account and marks them synced', async () => {
    replaceState(progress());
    const sync = engine();
    await sync.onSignedIn(USER);
    await settle();
    communityRequests.save(buildRequest({ id: 'req-1', name: 'Sam', phone: '+971501234567', country: 'ae', group: 'mixed', now: nowMs }));
    jest.advanceTimersByTime(PUSH_DELAY_MS + 10);
    await settle();
    expect(remote.requests.map((r) => r.id)).toEqual(['req-1']);
    expect(communityRequests.unsynced()).toHaveLength(0);
    expect(remote.row?.state.communityRequests?.[0].syncedAt).not.toBeNull();
    sync.stop();
  });

  it('does not push before the user agreed', async () => {
    const sync = engine();
    await sync.onSignedIn(USER);
    await settle();
    expect(remote.pushes).toBe(0);
    sync.stop();
  });

  it('stops listening after sign-out and keeps nothing', async () => {
    replaceState(progress());
    const sync = engine();
    await sync.onSignedIn(USER);
    await settle();
    sync.forget();
    expect(appStateListener).toBeUndefined();
    setState({ firstName: 'After' });
    jest.advanceTimersByTime(PUSH_DELAY_MS * 3);
    await settle();
    expect(remote.row?.state.firstName).not.toBe('After');
    resetMetaCache();
    expect(loadMeta().userId).toBeUndefined();
    expect(loadMeta().backups).toEqual([]);
  });

  it('stops when the account copy is from a newer app version', async () => {
    replaceState(progress());
    remote.row = { state: progress(), schemaVersion: 99, updatedAt: 5, deviceId: null };
    const sync = engine();
    await expect(sync.onSignedIn(USER)).rejects.toThrow();
  });
});
