import Storage from 'expo-sqlite/kv-store';

const KEY = 'lastsip.state.v1';

export const storage = {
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
