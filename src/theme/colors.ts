/**
 * Brand palette from the design canvas. Deep teal is the action colour,
 * apricot is for wins only, warm sand is the background, and red is only for
 * SOS and emergency. Each token has a light and a dark value.
 */
import { useColorScheme } from 'react-native';

export const palette = {
  light: {
    background: '#F8F5EE',
    surface: '#FFFDF9',
    surfaceSunk: '#ECE9E0',
    border: 'rgba(23,48,46,0.10)',
    text: '#122F2E',
    textSoft: '#4A5A57',
    textMuted: '#5F6A67',
    primary: '#08635D',
    primaryPressed: '#0A3F3C',
    onPrimary: '#FFFFFF',
    primaryTint: '#DAEEE7',
    onPrimaryTint: '#0A3F3C',
    win: '#F0A35E',
    winSoft: '#FBE6D2',
    onWinSoft: '#5C3410',
    winIcon: '#9A4F12',
    sos: '#C2412D',
    sosPressed: '#9E2F20',
    onSos: '#FFFFFF',
    sosSoft: '#F9E3DE',
    onSosSoft: '#5A1A12',
    hero: '#0A3F3C',
    onHero: '#FFFDF9',
    overlay: 'rgba(10,30,28,0.55)',
  },
  // Dark is its own palette: deep ink-teal surfaces in tonal steps, warm sand text,
  // the same apricot for wins. Not an inversion of light.
  dark: {
    background: '#0B1D1E',
    surface: '#13221F',
    surfaceSunk: '#1A2D2A',
    border: 'rgba(245,239,230,0.10)',
    text: '#F3ECE1',
    textSoft: '#C8D0CB',
    textMuted: '#93A39E',
    primary: '#9DDBCB',
    primaryPressed: '#A9D4CA',
    onPrimary: '#06302D',
    primaryTint: '#183B37',
    onPrimaryTint: '#D5EAE4',
    win: '#F0A35E',
    winSoft: '#33220F',
    onWinSoft: '#F7C99A',
    winIcon: '#F0A35E',
    sos: '#B83628',
    sosPressed: '#C2412D',
    onSos: '#FFFFFF',
    sosSoft: '#3A1A14',
    onSosSoft: '#F9DDD6',
    hero: '#0A3F3C',
    onHero: '#FFFDF9',
    overlay: 'rgba(0,0,0,0.6)',
  },
} as const;

export type Colors = { [K in keyof (typeof palette)['light']]: string };

export function useColors(): Colors {
  const scheme = useColorScheme();
  return palette[scheme === 'dark' ? 'dark' : 'light'];
}
