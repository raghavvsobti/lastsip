import { useColorScheme } from 'react-native';

import { getState, setState, useStoredThemeId } from '@/store';

import type { ThemeId } from './colors';

export function resolveTheme(value: unknown, scheme?: ReturnType<typeof useColorScheme>): ThemeId {
  if (value === undefined && scheme === 'dark') return 'nocturne';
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
  return resolveTheme(useStoredThemeId(), useColorScheme());
}

export function setThemeId(id: ThemeId) {
  if (id !== getState().themeId) setState({ themeId: id });
}
