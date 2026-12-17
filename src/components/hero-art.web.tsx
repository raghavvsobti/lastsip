import { useThemeId } from '@/theme';

import { ThemeArt } from './theme-art';

/** No CanvasKit download needed on web. */
export function HeroArt({ height = 140 }: { height?: number }) {
  const id = useThemeId();
  return <ThemeArt name={id === 'harbour' ? 'start' : 'wave'} style={{ height, width: '100%' }} />;
}
