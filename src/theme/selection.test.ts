import { getState, resetState } from '@/store';
import { actions } from '@/store/actions';
import { storage } from '@/store/storage';

import { themes, type ThemeId } from './colors';
import { resolveTheme, setThemeId } from './selection';

afterEach(() => {
  jest.restoreAllMocks();
  resetState();
});

it.each(Object.keys(themes) as ThemeId[])('restores %s after consent and clears it with user data', (id) => {
  setThemeId(id);
  expect(storage.load()).toBeNull();
  actions.consent();
  const saved = storage.load();
  expect(saved).toBeTruthy();
  jest.isolateModules(() => {
    const local = jest.requireMock<typeof import('@/store/storage')>('@/store/storage');
    jest.spyOn(local.storage, 'load').mockReturnValueOnce(saved);
    const fresh = jest.requireActual<typeof import('@/store')>('@/store');
    expect(fresh.getState().themeId).toBe(id);
    expect(resolveTheme(fresh.getState().themeId)).toBe(id);
  });
  resetState();
  expect(storage.load()).toBeNull();
  expect(resolveTheme(getState().themeId)).toBe('harbour');
});

it.each([null, undefined, 'unknown', 'constructor', {}, 4])('defaults to Harbour for %p', (value) => {
  expect(resolveTheme(value)).toBe('harbour');
});

it('follows brightness only without a saved choice', () => {
  expect(resolveTheme(undefined, 'dark')).toBe('nocturne');
  expect(resolveTheme(undefined, 'light')).toBe('harbour');
  expect(resolveTheme('unknown', 'dark')).toBe('harbour');
  for (const id of Object.keys(themes)) {
    expect(resolveTheme(id, 'dark')).toBe(id);
    expect(resolveTheme(id, 'light')).toBe(id);
  }
});
