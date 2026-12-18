/**
 * Sync rules for the account copy of the app state. Pure functions: no network, no storage.
 * The engine in src/services/sync.ts calls these and does the reading and writing.
 *
 * Rules:
 * - New phone, nothing done here yet: take the account copy.
 * - Progress on both sides: keep the one with more progress (newer on a tie), save the other as a
 *   backup on the phone, and still merge the append-only lists by id so no diary entry is lost.
 * - After that: last write wins for everything else, by `updatedAt`.
 */
import type { AppState } from '@/store/state';

/** Bumped when the stored shape changes in a way an older app cannot read. */
export const STATE_SCHEMA_VERSION = 1;

export interface Snapshot {
  state: AppState;
  /** When the state last changed (ms). */
  updatedAt: number;
}

/** Counts what the user has done. Zero means a fresh install, even after consent. */
export function progressScore(s: AppState): number {
  const days = Object.values(s.program?.completedAt ?? {}).filter((v) => v !== undefined).length;
  const reached = Object.keys(s.program?.stepReached ?? {}).length;
  return (
    days * 1000 +
    reached * 10 +
    (s.diary?.length ?? 0) * 5 +
    (s.checkIns?.length ?? 0) * 5 +
    (s.slips?.length ?? 0) * 5 +
    (s.audit ? 1 : 0) +
    (s.safety ? 1 : 0) +
    (s.mood ? 1 : 0) +
    ((s.reasons?.length ?? 0) > 0 ? 1 : 0) +
    (s.numbers ? 1 : 0) +
    (s.promise ? 1 : 0)
  );
}

export const hasProgress = (s: AppState | undefined): boolean => Boolean(s) && progressScore(s as AppState) > 0;

/** Ids that exist on both sides are the same record. The newer state wins the record. */
function unionBy<T>(newer: readonly T[] | undefined, older: readonly T[] | undefined, key: (item: T) => string | number | undefined, prefer?: (a: T, b: T) => T): T[] {
  const out = new Map<string | number, T>();
  const loose: T[] = [];
  for (const item of [...(older ?? []), ...(newer ?? [])]) {
    const k = key(item);
    if (k === undefined) {
      loose.push(item);
      continue;
    }
    const had = out.get(k);
    out.set(k, had !== undefined && prefer ? prefer(had, item) : item);
  }
  return [...out.values(), ...loose];
}

/** A request that reached the account (syncedAt set) never goes back to "not synced". */
const preferSynced = <T extends { syncedAt?: number | null }>(older: T, newer: T): T => {
  if (older.syncedAt != null && newer.syncedAt == null) return { ...newer, syncedAt: older.syncedAt };
  return newer;
};

/** Append-only lists, merged by id. Never drops a record. */
export function mergeAppendOnly(newer: AppState, older: AppState): Partial<AppState> {
  const byTime = <T extends { loggedAt?: number; at?: number }>(list: T[]) => [...list].sort((a, b) => (a.loggedAt ?? a.at ?? 0) - (b.loggedAt ?? b.at ?? 0));
  const diary = byTime(unionBy(newer.diary, older.diary, (d) => d.id));
  const slips = byTime(unionBy(newer.slips, older.slips, (x) => x.at));
  const checkIns = unionBy(newer.checkIns, older.checkIns, (c) => c.date).sort((a, b) => a.date.localeCompare(b.date));
  const communityRequests = unionBy(newer.communityRequests, older.communityRequests, (r) => r.id, preferSynced).sort((a, b) => a.requestedAt - b.requestedAt);
  const milestonesSeen = [...new Set([...(older.milestonesSeen ?? []), ...(newer.milestonesSeen ?? [])])].sort((a, b) => a - b);
  const crisisOpenedAt = [...new Set([...(older.crisisOpenedAt ?? []), ...(newer.crisisOpenedAt ?? [])])].sort((a, b) => a - b);
  return { diary, slips, checkIns, communityRequests, milestonesSeen, crisisOpenedAt };
}

/** Last write wins for the whole state, then the append-only lists are merged in. */
export function mergeSnapshots(a: Snapshot, b: Snapshot): AppState {
  const [newer, older] = a.updatedAt >= b.updatedAt ? [a, b] : [b, a];
  return { ...newer.state, ...mergeAppendOnly(newer.state, older.state) };
}

/** Picks the side to keep when both have progress: more progress first, newer on a tie. */
export function moreProgress(a: Snapshot, b: Snapshot): Snapshot {
  const pa = progressScore(a.state);
  const pb = progressScore(b.state);
  if (pa !== pb) return pa > pb ? a : b;
  return a.updatedAt >= b.updatedAt ? a : b;
}

export type SignInAction = 'push_local' | 'take_remote' | 'merge' | 'nothing';

export interface SignInDecision {
  action: SignInAction;
  /** The state the phone ends up with. */
  next: AppState | undefined;
  /** The side that lost, kept on the phone so the developer panel (or support) restores it. */
  backup?: AppState;
  /** True when the account copy must be written. */
  push: boolean;
}

/** What to do right after sign-in, with the account copy and the phone copy in hand. */
export function decideOnSignIn(local: Snapshot | undefined, remote: Snapshot | undefined): SignInDecision {
  const localHas = local ? hasProgress(local.state) : false;
  const remoteHas = remote ? hasProgress(remote.state) : false;
  if (!remote) {
    return local && local.state.consentAt !== undefined ? { action: 'push_local', next: local.state, push: true } : { action: 'nothing', next: local?.state, push: false };
  }
  if (!localHas) return { action: 'take_remote', next: remote.state, push: false };
  if (!remoteHas) {
    // The account copy is empty: keep the phone, but never lose list entries that exist there.
    return { action: 'push_local', next: mergeSnapshots(local as Snapshot, remote), push: true };
  }
  const keep = moreProgress(local as Snapshot, remote);
  const lose = keep === remote ? (local as Snapshot) : remote;
  const next = { ...keep.state, ...mergeAppendOnly(keep.state, lose.state) };
  return { action: 'merge', next, backup: lose.state, push: true };
}

export type RoutineAction = 'push' | 'pull' | 'merge' | 'none';

export interface RoutineDecision {
  action: RoutineAction;
  next: AppState | undefined;
  push: boolean;
}

/**
 * Routine sync (start, foreground, after changes).
 * `serverSeenAt` is the account copy's updated_at the last time this phone read or wrote it.
 */
export function decideRoutine(input: { local: Snapshot; dirty: boolean; remote: Snapshot | undefined; serverSeenAt: number | undefined }): RoutineDecision {
  const { local, dirty, remote, serverSeenAt } = input;
  if (!remote) return { action: local.state.consentAt !== undefined ? 'push' : 'none', next: undefined, push: local.state.consentAt !== undefined };
  const remoteChanged = serverSeenAt === undefined || remote.updatedAt !== serverSeenAt;
  if (!remoteChanged) return dirty ? { action: 'push', next: undefined, push: true } : { action: 'none', next: undefined, push: false };
  if (!dirty) {
    // Another phone wrote. Take it, but keep any list entry only this phone has.
    const next = { ...remote.state, ...mergeAppendOnly(remote.state, local.state) };
    return { action: 'pull', next, push: !sameState(next, remote.state) };
  }
  return { action: 'merge', next: mergeSnapshots(local, remote), push: true };
}

/** Deep, order-stable equality for plain JSON values (used to skip needless writes). */
export function sameState(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

/** Retry wait after a failed sync: 15 s, doubling, up to 5 minutes. */
export function retryDelayMs(failures: number): number {
  return Math.min(5 * 60_000, 15_000 * 2 ** Math.max(0, failures - 1));
}
