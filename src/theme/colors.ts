/**
 * Brand palette from the design canvas. Deep teal is the action colour,
 * apricot is for wins only, warm sand is the background, and red is only for
 * SOS and emergency. Each token has a light and a dark value.
 */
import { useColorScheme } from 'react-native';

export const palette = {
  light: {
    background: '#F5EFE6',
    surface: '#FFFCF7',
    surfaceSunk: '#EEE5D8',
    border: 'rgba(23,48,46,0.12)',
    text: '#17302E',
    textSoft: '#4A5A57',
    textMuted: '#5F6A67',
    primary: '#0F5E5B',
    primaryPressed: '#0A3F3C',
    onPrimary: '#FFFFFF',
    primaryTint: '#DCEBE6',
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
    onHero: '#FFFCF7',
    overlay: 'rgba(10,30,28,0.55)',
  },
  dark: {
    background: '#0F1F1E',
    surface: '#17302E',
    surfaceSunk: '#1F3B38',
    border: 'rgba(245,239,230,0.14)',
    text: '#F5EFE6',
    textSoft: '#CBD5D1',
    textMuted: '#A7B5B1',
    primary: '#9CC2B8',
    primaryPressed: '#B9D6CF',
    onPrimary: '#0A3F3C',
    primaryTint: '#1F4A46',
    onPrimaryTint: '#DCEBE6',
    win: '#F0A35E',
    winSoft: '#3B2410',
    onWinSoft: '#F7C99A',
    winIcon: '#F0A35E',
    sos: '#C2412D',
    sosPressed: '#9E2F20',
    onSos: '#FFFFFF',
    sosSoft: '#3A1B16',
    onSosSoft: '#F9E3DE',
    hero: '#0A3F3C',
    onHero: '#FFFCF7',
    overlay: 'rgba(0,0,0,0.6)',
  },
} as const;

export type Colors = { [K in keyof (typeof palette)['light']]: string };

export function useColors(): Colors {
  const scheme = useColorScheme();
  return palette[scheme === 'dark' ? 'dark' : 'light'];
}
