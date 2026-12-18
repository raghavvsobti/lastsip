/**
 * Sync engine: keeps the app state on the phone and the copy in the user's account the same.
 * Offline first. The app never waits for the network. Changes are pushed about 5 s after the last
 * one and when the app goes to the background. The account copy is read at start, on sign-in and
 * when the app comes back to the front. A failed attempt retries later. The rules are in
 * src/logic/sync.ts.
 */
import { AppState as RNAppState, type AppStateStatus } from 'react-native';
import { useSyncExternalStore } from 'react';

import { decideOnSignIn, decideRoutine, STATE_SCHEMA_VERSION, retryDelayMs, type Snapshot } from '@/logic/sync';
import { getState, normalizeState, replaceState, subscribeStore } from '@/store';
import { initialState, type AppState } from '@/store/state';
import { clearMeta, loadMeta, updateMeta, type SyncBackup } from '@/store/sync-meta';

import { communityRequests } from './community-requests';
import { supabaseRemote, type Remote } from './sync-remote';

export const PUSH_DELAY_MS = 5000;
const MAX_BACKUPS = 3;

export type SyncState = 'off' | 'idle' | 'syncing' | 'waiting' | 'update_needed';

export interface SyncStatus {
  state: SyncState;
  /** Changes on this phone that are not saved to the account yet. */
  unsaved: boolean;
  lastSyncedAt?: number;
}

export interface SyncDeps {
  remote: Remote;
  now: () => number;
  /** Calls back with the app state ('active', 'background'). Returns the unsubscribe. */
  onAppState: (listener: (s: AppStateStatus) => void) => () => void;
}

export interface SignedInUser {
  id: string;
  email: string | null;
  name: string | null;
}

export function createSyncEngine(deps: SyncDeps) {
  let userId: string | undefined;
  let applying = false;
  let counter = 0;
  let failures = 0;
  let pushTimer: ReturnType<typeof setTimeout> | undefined;
  let retryTimer: ReturnType<typeof setTimeout> | undefined;
  let inflight: Promise<boolean> | undefined;
  let again = false;
  let unsubscribers: (() => void)[] = [];
  let status: SyncStatus = { state: 'off', unsaved: false };
  const listeners = new Set<() => void>();

  const setStatus = (patch: Partial<SyncStatus>) => {
    status = { ...status, ...patch };
    listeners.forEach((l) => l());
  };

  /** Writes a state that came from the account. It is not a change made by the user. */
  function apply(next: AppState) {
    applying = true;
    try {
      replaceState(next);
    } finally {
      applying = false;
    }
  }

  const snapshotOfLocal = (): Snapshot => ({ state: getState(), updatedAt: loadMeta().updatedAt || deps.now() });

  function toRemoteSnapshot(row: Awaited<ReturnType<Remote['fetchState']>>): Snapshot | undefined {
    if (!row) return undefined;
    return { state: normalizeState(row.state), updatedAt: row.updatedAt };
  }

  function saveBackup(state: AppState, reason: SyncBackup['reason']) {
    const backups = [{ at: deps.now(), reason, state: JSON.stringify(state) }, ...loadMeta().backups].slice(0, MAX_BACKUPS);
    updateMeta({ backups });
  }

  function onChange() {
    if (applying || !userId) return;
    counter++;
    updateMeta({ updatedAt: deps.now(), dirty: true });
    setStatus({ unsaved: true });
    schedulePush(PUSH_DELAY_MS);
  }

  function schedulePush(delay: number) {
    if (!userId) return;
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(() => void syncNow(), delay);
  }

  /** Sends join requests that are not in the account yet, then marks them. Runs before the state push. */
  async function sendRequests(uid: string): Promise<boolean> {
    const waiting = communityRequests.unsynced();
    if (waiting.length === 0) return false;
    await deps.remote.pushRequests(uid, waiting);
    applying = true;
    try {
      communityRequests.markSynced(waiting.map((r) => r.id), deps.now());
    } finally {
      applying = false;
    }
    return true;
  }

  async function pushNow(uid: string, remoteAt: number | undefined): Promise<void> {
    const seen = counter;
    const at = Math.max(deps.now(), (remoteAt ?? 0) + 1);
    const state = getState();
    await deps.remote.pushState(uid, { state, updatedAt: at, deviceId: loadMeta().deviceId });
    const unchanged = counter === seen;
    updateMeta({ serverSeenAt: at, lastSyncedAt: deps.now(), dirty: !unchanged, ...(unchanged ? { updatedAt: at } : {}) });
  }

  async function runOnce(): Promise<void> {
    const uid = userId;
    if (!uid) return;
    const remoteRow = await deps.remote.fetchState(uid);
    if (remoteRow && remoteRow.schemaVersion > STATE_SCHEMA_VERSION) {
      setStatus({ state: 'update_needed' });
      return;
    }
    const meta = loadMeta();
    const remote = toRemoteSnapshot(remoteRow);
    const decision = decideRoutine({ local: snapshotOfLocal(), dirty: meta.dirty, remote, serverSeenAt: meta.serverSeenAt });
    if (decision.next) {
      apply(decision.next);
      updateMeta({ updatedAt: remote?.updatedAt ?? meta.updatedAt });
    }
    const sent = await sendRequests(uid);
    if (decision.push || sent) await pushNow(uid, remote?.updatedAt);
    else updateMeta({ serverSeenAt: remote?.updatedAt ?? meta.serverSeenAt, lastSyncedAt: deps.now() });
    const after = loadMeta();
    setStatus({ state: 'idle', unsaved: after.dirty, lastSyncedAt: after.lastSyncedAt });
  }

  /** One sync at a time. A call during a sync asks for one more run after it. */
  function syncNow(): Promise<boolean> {
    if (!userId) return Promise.resolve(false);
    if (inflight) {
      again = true;
      return inflight;
    }
    if (pushTimer) clearTimeout(pushTimer);
    if (retryTimer) clearTimeout(retryTimer);
    setStatus({ state: 'syncing' });
    inflight = (async () => {
      try {
        await runOnce();
        failures = 0;
        return true;
      } catch {
        failures++;
        setStatus({ state: 'waiting', unsaved: loadMeta().dirty });
        retryTimer = setTimeout(() => void syncNow(), retryDelayMs(failures));
        return false;
      } finally {
        inflight = undefined;
        if (again) {
          again = false;
          if (userId) schedulePush(0);
        }
      }
    })();
    return inflight;
  }

  function onApp(next: AppStateStatus) {
    if (!userId) return;
    if (next === 'active') void syncNow();
    else if (loadMeta().dirty) void syncNow();
  }

  function start(id: string) {
    stop();
    userId = id;
    const meta = loadMeta();
    if (meta.userId !== id) updateMeta({ userId: id });
    unsubscribers = [subscribeStore(onChange), deps.onAppState(onApp)];
    setStatus({ state: 'idle', unsaved: meta.dirty, lastSyncedAt: meta.lastSyncedAt });
    void syncNow();
  }

  function stop() {
    userId = undefined;
    if (pushTimer) clearTimeout(pushTimer);
    if (retryTimer) clearTimeout(retryTimer);
    pushTimer = retryTimer = undefined;
    unsubscribers.forEach((u) => u());
    unsubscribers = [];
    status = { state: 'off', unsaved: false };
    listeners.forEach((l) => l());
  }

  /**
   * Right after a new sign-in on this phone. Reads the account copy and settles which side to keep.
   * Throws when the account copy cannot be read (no internet): the caller shows the error and signs out.
   */
  async function onSignedIn(user: SignedInUser): Promise<{ action: ReturnType<typeof decideOnSignIn>['action'] | 'same_user' }> {
    const meta = loadMeta();
    const remoteRow = await deps.remote.fetchState(user.id);
    if (remoteRow && remoteRow.schemaVersion > STATE_SCHEMA_VERSION) {
      throw Object.assign(new Error('update needed'), { code: 'UPDATE_NEEDED' });
    }
    const remote = toRemoteSnapshot(remoteRow);
    let action: ReturnType<typeof decideOnSignIn>['action'] | 'same_user';
    if (meta.userId === user.id) {
      // The same person signing in again on this phone: the routine rules cover it.
      action = 'same_user';
    } else if (meta.userId) {
      // Another account's data is on this phone. Never send it to this account.
      saveBackup(getState(), 'from_phone');
      apply(remote ? remote.state : initialState());
      updateMeta({ userId: user.id, updatedAt: remote?.updatedAt ?? 0, serverSeenAt: remote?.updatedAt, dirty: false });
      action = remote ? 'take_remote' : 'nothing';
    } else {
      const local: Snapshot = { state: getState(), updatedAt: meta.updatedAt || deps.now() };
      const decision = decideOnSignIn(local, remote);
      if (decision.backup) saveBackup(decision.backup, remote && decision.backup === remote.state ? 'from_account' : 'from_phone');
      if (decision.next && decision.next !== local.state) apply(decision.next);
      updateMeta({
        userId: user.id,
        serverSeenAt: remote?.updatedAt,
        dirty: decision.push,
        updatedAt: decision.action === 'take_remote' ? remote!.updatedAt : meta.updatedAt || deps.now(),
      });
      action = decision.action;
    }
    // Best effort: the profile row for the owner's dashboard.
    void deps.remote.saveProfile(user).catch(() => undefined);
    start(user.id);
    return { action };
  }

  /** Sends what is waiting now. True when nothing is left unsaved. */
  async function flush(): Promise<boolean> {
    if (!userId) return true;
    const ok = await syncNow();
    return ok && !loadMeta().dirty;
  }

  const api = {
    start,
    stop,
    onSignedIn,
    syncNow,
    flush,
    getStatus: () => status,
    subscribe: (l: () => void) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    hasUnsaved: () => loadMeta().dirty,
    backups: (): SyncBackup[] => loadMeta().backups,
    /** Developer panel: put a saved copy back as the current state. It counts as a change and syncs. */
    restoreBackup(index: number): boolean {
      const b = loadMeta().backups[index];
      if (!b) return false;
      replaceState(normalizeState(JSON.parse(b.state) as Partial<AppState>));
      return true;
    },
    /** Sign-out and delete: stop, and keep nothing about the account or the user on the phone. */
    forget() {
      stop();
      clearMeta();
    },
    /** A test build went on without an account. */
    skipAccount() {
      updateMeta({ skipAuth: true });
    },
    skippedAccount: () => loadMeta().skipAuth === true,
  };
  return api;
}

export const sync = createSyncEngine({
  remote: supabaseRemote,
  now: () => Date.now(),
  onAppState: (listener) => {
    const sub = RNAppState.addEventListener('change', listener);
    return () => sub.remove();
  },
});

export function useSyncStatus(): SyncStatus {
  return useSyncExternalStore(sync.subscribe, sync.getStatus, sync.getStatus);
}
