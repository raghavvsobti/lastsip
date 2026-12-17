import { Art } from '@/illustrations';

/** Use the local SVG for web design reviews without requiring CanvasKit. */
export function HeroArt({ height = 140 }: { height?: number }) {
  return <Art name="welcome" style={{ height, aspectRatio: undefined, overflow: 'hidden' }} />;
}
