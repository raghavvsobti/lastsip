import { View, type StyleProp, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { ThemeArt } from '@/components/theme-art';
import type { ProgramDay } from '@/logic/program';

import * as art from './canvas';
import type { Illustration } from './canvas';

export { art };

// Preserve the original aspect ratios so changing a design does not shift
// the lesson scroll position. Instructional scenes keep their original art.
const themedBanners: Partial<Record<keyof typeof art, 'home' | 'wave' | 'start'>> = {
  welcome: 'start',
  today: 'home',
  safe: 'start',
  myth: 'wave',
  money: 'home',
  getReady: 'start',
  sos: 'wave',
  celebration: 'home',
  lessonHeader: 'home',
};

export function Art({ name, style }: { name: Exclude<keyof typeof art, 'Illustration'>; style?: StyleProp<ViewStyle> }) {
  const banner = themedBanners[name];
  const a = art[name] as Illustration;
  const [, , w, h] = a.viewBox.split(/\s+/).map(Number);
  return (
    <View style={[{ width: '100%', aspectRatio: w / h }, style]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {banner ? (
        <ThemeArt name={banner} style={{ width: '100%', height: '100%' }} />
      ) : (
        <SvgXml xml={a.xml} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" />
      )}
    </View>
  );
}

/** The art for each program day's Today card and lesson header. */
export const DAY_ART: Record<ProgramDay, Exclude<keyof typeof art, 'Illustration'>> = {
  0: 'welcome',
  1: 'safe',
  2: 'myth',
  3: 'today',
  4: 'money',
  5: 'getReady',
  6: 'sos',
  7: 'lastSip',
};
