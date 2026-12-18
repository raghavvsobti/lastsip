/**
 * Sync bookkeeping kept on the phone, apart from the app state: who the data belongs to, when it
 * changed, and the copy saved when two phones disagreed. Never synced.
 */
import { syncStorage } from './sync-storage';

export interface SyncBackup {
  at: number;
  /** Where the saved copy came from: this phone, or the account. */
  reason: 'from_phone' | 'from_account';
  /** The AppState as JSON. */
  state: string;
}

export interface SyncMeta {
  deviceId: string;
  /** The account this phone's data is synced with. */
  userId?: string;
  /** When the state last changed on this phone (ms). */
  updatedAt: number;
  /** The account copy's updated_at (ms) the last time this phone read or wrote it. */
  serverSeenAt?: number;
  /** Changes not yet saved to the account. */
  dirty: boolean;
  lastSyncedAt?: number;
  backups: SyncBackup[];
  /** A test build went on without an account. */
  skipAuth?: boolean;
}

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;

let cache: SyncMeta | undefined;

export function loadMeta(): SyncMeta {
  if (cache) return cache;
  let parsed: Partial<SyncMeta> = {};
  try {
    const raw = syncStorage.load();
    if (raw) parsed = JSON.parse(raw) as Partial<SyncMeta>;
  } catch {
    parsed = {};
  }
  cache = {
    deviceId: typeof parsed.deviceId === 'string' && parsed.deviceId ? parsed.deviceId : uid(),
    userId: typeof parsed.userId === 'string' ? parsed.userId : undefined,
    updatedAt: Number.isFinite(parsed.updatedAt) ? parsed.updatedAt! : 0,
    serverSeenAt: Number.isFinite(parsed.serverSeenAt) ? parsed.serverSeenAt : undefined,
    dirty: parsed.dirty === true,
    lastSyncedAt: Number.isFinite(parsed.lastSyncedAt) ? parsed.lastSyncedAt : undefined,
    backups: Array.isArray(parsed.backups) ? parsed.backups.filter((b) => b && typeof b.state === 'string') : [],
    skipAuth: parsed.skipAuth === true ? true : undefined,
  };
  if (typeof parsed.deviceId !== 'string' || !parsed.deviceId) {
    try {
      syncStorage.save(JSON.stringify(cache));
    } catch {
      // The id is made again next time.
    }
  }
  return cache;
}

export function updateMeta(patch: Partial<SyncMeta>): SyncMeta {
  cache = { ...loadMeta(), ...patch };
  try {
    syncStorage.save(JSON.stringify(cache));
  } catch {
    // Bookkeeping is best effort. The next change writes it again.
  }
  return cache;
}

/** Sign-out and account deletion: nothing about the user stays. A new device id is made on next use. */
export function clearMeta() {
  cache = undefined;
  try {
    syncStorage.clear();
  } catch {
    // Nothing more to do.
  }
}

/** Test helper: forget the in-memory copy so the next read goes to storage. */
export function resetMetaCache() {
  cache = undefined;
}
