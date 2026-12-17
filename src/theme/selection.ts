import { getState, setState, useStoredThemeId } from '@/store';

import type { ThemeId } from './colors';

export function resolveTheme(value: unknown): ThemeId {
  switch (value) {
    case 'sienna':
    case 'pulse':
    case 'nocturne':
    case 'grove':
    case 'bloom':
    case 'harbour':
      return value;
    default:
      return 'harbour';
  }
}

export function useThemeId(): ThemeId {
  return resolveTheme(useStoredThemeId());
}

export function setThemeId(id: ThemeId) {
  if (id !== getState().themeId) setState({ themeId: id });
}
