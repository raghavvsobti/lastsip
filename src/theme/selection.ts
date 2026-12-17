import { getState, setState, useApp } from '@/store';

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
  return useApp((s) => resolveTheme(s.themeId));
}

export function setThemeId(id: ThemeId) {
  if (id !== getState().themeId) setState({ themeId: id });
}
