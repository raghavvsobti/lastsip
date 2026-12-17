// Web build (design screenshots only): keep the state in localStorage.
const KEY = 'lastsip.state.v1';

export const storage = {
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
