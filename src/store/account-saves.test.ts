import { storage } from './storage';
import { getState, normalizeState, retryStorage } from './index';
import { initialState } from './state';
import { loadMeta, resetMetaCache } from './sync-meta';
import { syncStorage } from './sync-storage';

describe('saves from before accounts', () => {
  it('an old save loads and needs no new field', () => {
    const old = { ...initialState(), consentAt: 5, firstName: 'Old', diary: [{ id: 'd', loggedAt: 1, drank: true }] } as Record<string, unknown>;
    storage.save(JSON.stringify(old));
    // A fresh read of the same save, the way the app does at start.
    retryStorage();
    const s = normalizeState(JSON.parse(storage.load()!));
    expect(s.firstName).toBe('Old');
    expect(s.diary).toHaveLength(1);
    expect(s.communityRequests).toEqual([]);
    expect(getState().version).toBe(1);
  });

  it('state from the account is cleaned like a local save', () => {
    const remote = JSON.parse(JSON.stringify({ consentAt: 9, diary: null, slips: 'bad', settings: { privateNotifications: false } }));
    const s = normalizeState(remote);
    expect(s.diary).toEqual([]);
    expect(s.slips).toEqual([]);
    expect(s.settings.privateNotifications).toBe(false);
    expect(s.settings.reminders.morning).toBe(true);
  });

  it('a state without consent comes back as a fresh one', () => {
    expect(normalizeState({}).consentAt).toBeUndefined();
  });
});

describe('sync notes', () => {
  beforeEach(() => {
    syncStorage.clear();
    resetMetaCache();
  });
  it('start empty when this phone never synced', () => {
    const m = loadMeta();
    expect(m.userId).toBeUndefined();
    expect(m.dirty).toBe(false);
    expect(m.backups).toEqual([]);
    expect(m.deviceId.length).toBeGreaterThan(5);
  });
  it('survive a damaged file', () => {
    syncStorage.save('{not json');
    resetMetaCache();
    expect(loadMeta().dirty).toBe(false);
  });
  it('keep the device id between reads', () => {
    const id = loadMeta().deviceId;
    resetMetaCache();
    expect(loadMeta().deviceId).toBe(id);
  });
});
