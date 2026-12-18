import Storage from 'expo-sqlite/kv-store';

/** Sync bookkeeping lives under its own key. It is never part of the synced state. */
const KEY = 'lastsip.sync.v1';

export const syncStorage = {
  load(): string | null {
    return Storage.getItemSync(KEY);
  },
  save(value: string) {
    Storage.setItemSync(KEY, value);
  },
  clear() {
    Storage.removeItemSync(KEY);
  },
};
