import { Image } from 'expo-image';
import { type ImageStyle } from 'react-native';

import { type ThemeId, useThemeId } from '@/theme';

// Static requires let Metro include the artwork in offline builds. Each cell is
// bundled separately so an icon never has to decode its original 4 x 4 sheet.
const art = {
  harbour: {
    start: require('@/assets/themes/harbour/start.jpg'),
    guide: require('@/assets/themes/harbour/guide.jpg'),
    flower: require('@/assets/themes/harbour/flower.jpg'),
    home: require('@/assets/themes/harbour/home.jpg'),
    liver: require('@/assets/themes/harbour/liver.jpg'),
    heart: require('@/assets/themes/harbour/heart.jpg'),
    brain: require('@/assets/themes/harbour/brain.jpg'),
    stomach: require('@/assets/themes/harbour/stomach.jpg'),
    wave: require('@/assets/themes/harbour/wave.jpg'),
    moon: require('@/assets/themes/harbour/moon.jpg'),
    award: require('@/assets/themes/harbour/award.jpg'),
    savings: require('@/assets/themes/harbour/savings.jpg'),
  },
  sienna: {
    start: require('@/assets/themes/sienna/start.jpg'),
    guide: require('@/assets/themes/sienna/guide.jpg'),
    flower: require('@/assets/themes/sienna/flower.jpg'),
    home: require('@/assets/themes/sienna/home.jpg'),
    liver: require('@/assets/themes/sienna/liver.jpg'),
    heart: require('@/assets/themes/sienna/heart.jpg'),
    brain: require('@/assets/themes/sienna/brain.jpg'),
    stomach: require('@/assets/themes/sienna/stomach.jpg'),
    wave: require('@/assets/themes/sienna/wave.jpg'),
    moon: require('@/assets/themes/sienna/moon.jpg'),
    award: require('@/assets/themes/sienna/award.jpg'),
    savings: require('@/assets/themes/sienna/savings.jpg'),
  },
  nocturne: {
    start: require('@/assets/themes/nocturne/start.jpg'),
    guide: require('@/assets/themes/nocturne/guide.jpg'),
    flower: require('@/assets/themes/nocturne/flower.jpg'),
    home: require('@/assets/themes/nocturne/home.jpg'),
    liver: require('@/assets/themes/nocturne/liver.jpg'),
    heart: require('@/assets/themes/nocturne/heart.jpg'),
    brain: require('@/assets/themes/nocturne/brain.jpg'),
    stomach: require('@/assets/themes/nocturne/stomach.jpg'),
    wave: require('@/assets/themes/nocturne/wave.jpg'),
    moon: require('@/assets/themes/nocturne/moon.jpg'),
    award: require('@/assets/themes/nocturne/award.jpg'),
    savings: require('@/assets/themes/nocturne/savings.jpg'),
  },
  pulse: {
    start: require('@/assets/themes/pulse/start.jpg'),
    guide: require('@/assets/themes/pulse/guide.jpg'),
    flower: require('@/assets/themes/pulse/flower.jpg'),
    home: require('@/assets/themes/pulse/home.jpg'),
    liver: require('@/assets/themes/pulse/liver.jpg'),
    heart: require('@/assets/themes/pulse/heart.jpg'),
    brain: require('@/assets/themes/pulse/brain.jpg'),
    stomach: require('@/assets/themes/pulse/stomach.jpg'),
    wave: require('@/assets/themes/pulse/wave.jpg'),
    moon: require('@/assets/themes/pulse/moon.jpg'),
    award: require('@/assets/themes/pulse/award.jpg'),
    savings: require('@/assets/themes/pulse/savings.jpg'),
  },
  bloom: {
    start: require('@/assets/themes/bloom/start.jpg'),
    guide: require('@/assets/themes/bloom/guide.jpg'),
    flower: require('@/assets/themes/bloom/flower.jpg'),
    home: require('@/assets/themes/bloom/home.jpg'),
    liver: require('@/assets/themes/bloom/liver.jpg'),
    heart: require('@/assets/themes/bloom/heart.jpg'),
    brain: require('@/assets/themes/bloom/brain.jpg'),
    stomach: require('@/assets/themes/bloom/stomach.jpg'),
    wave: require('@/assets/themes/bloom/wave.jpg'),
    moon: require('@/assets/themes/bloom/moon.jpg'),
    award: require('@/assets/themes/bloom/award.jpg'),
    savings: require('@/assets/themes/bloom/savings.jpg'),
  },
  grove: {
    start: require('@/assets/themes/grove/start.jpg'),
    guide: require('@/assets/themes/grove/guide.jpg'),
    flower: require('@/assets/themes/grove/flower.jpg'),
    home: require('@/assets/themes/grove/home.jpg'),
    liver: require('@/assets/themes/grove/liver.jpg'),
    heart: require('@/assets/themes/grove/heart.jpg'),
    brain: require('@/assets/themes/grove/brain.jpg'),
    stomach: require('@/assets/themes/grove/stomach.jpg'),
    wave: require('@/assets/themes/grove/wave.jpg'),
    moon: require('@/assets/themes/grove/moon.jpg'),
    award: require('@/assets/themes/grove/award.jpg'),
    savings: require('@/assets/themes/grove/savings.jpg'),
  },
} satisfies Record<ThemeId, Record<string, number>>;

export type ArtKey = keyof (typeof art)[ThemeId];

export function ThemeArt({ name, style }: { name: ArtKey; style: ImageStyle }) {
  const id = useThemeId();
  return (
    <Image
      accessible={false}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      source={art[id][name]}
      contentFit="cover"
      style={style}
    />
  );
}

export const healthArt: Partial<Record<string, ArtKey>> = {
  Liver: 'liver', Heart: 'heart', Brain: 'brain', Stomach: 'stomach',
  Moon: 'moon', Calendar: 'savings', Ribbon: 'award',
};
