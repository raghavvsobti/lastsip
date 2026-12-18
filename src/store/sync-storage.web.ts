// Web build (design screenshots only): keep the sync bookkeeping in localStorage.
const KEY = 'lastsip.sync.v1';

export const syncStorage = {
  load(): string | null {
    return typeof localStorage === 'undefined' ? null : localStorage.getItem(KEY);
  },
  save(value: string) {
    if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, value);
  },
  clear() {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(KEY);
  },
};
