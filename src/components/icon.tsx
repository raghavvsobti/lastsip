import Svg, { Circle, Path, Rect } from 'react-native-svg';

/** Stroke icons (lucide style, ISC licence), matching the design canvas. */
const PATHS = {
  home: ['M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8', 'M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'],
  check: ['M20 6 9 17l-5-5'],
  chevronRight: ['m9 18 6-6-6-6'],
  chevronLeft: ['m15 18-6-6 6-6'],
  close: ['M18 6 6 18', 'm6 6 12 12'],
  play: ['M6 3l14 9-14 9V3z'],
  mic: ['M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z', 'M19 10v2a7 7 0 0 1-14 0v-2', 'M12 19v3'],
  phone: [
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
  ],
  share: ['M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8', 'M16 6l-4-4-4 4', 'M12 2v13'],
  alert: ['m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z', 'M12 9v4', 'M12 17h.01'],
  droplet: ['M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z'],
  shield: [
    'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
  ],
  moon: ['M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z'],
  heart: [
    'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z',
  ],
  liver: ['M3 9c0-3 3-5 7-5h6c3 0 5 2 5 4 0 4-5 6-9 8l-4 3c-1 .7-2 0-2-1v-3C4 14 3 12 3 9z'],
  leaf: ['M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z', 'M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12'],
  smile: ['M8 14s1.5 2 4 2 4-2 4-2', 'M9 9h.01', 'M15 9h.01'],
  bulb: ['M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5', 'M9 18h6', 'M10 22h4'],
  calendar: ['M8 2v4', 'M16 2v4', 'M3 10h18'],
  award: ['M15.477 12.89 17 22l-5-3-5 3 1.523-9.11'],
  wind: ['M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2', 'M9.6 4.6A2 2 0 1 1 11 8H2', 'M12.6 19.4A2 2 0 1 0 14 16H2'],
  message: ['M7.9 20A9 9 0 1 0 4 16.1L2 22Z'],
  star: [
    'M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z',
  ],
  lock: ['M7 11V7a5 5 0 0 1 10 0v4'],
  clock: ['M12 6v6l4 2'],
  lifebuoy: ['m4.93 4.93 4.24 4.24', 'm14.83 9.17 4.24-4.24', 'm14.83 14.83 4.24 4.24', 'm9.17 14.83-4.24 4.24'],
  bed: ['M2 4v16', 'M2 8h18a2 2 0 0 1 2 2v10', 'M2 17h20', 'M6 8v9'],
  glass: ['M5 2h14l-2 18a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z', 'M6 9h12'],
  plus: ['M5 12h14', 'M12 5v14'],
  wifiOff: ['M12 20h.01', 'M8.5 16.4a5 5 0 0 1 7 0', 'M2 8.8a15 15 0 0 1 4.2-2.8', 'M22 8.8a15 15 0 0 0-11.3-3.7', 'M5 12.9a10 10 0 0 1 5.2-2.8', 'M19 12.9a10 10 0 0 0-2.3-1.6', 'm2 2 20 20'],
  pen: ['M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z'],
  user: ['M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2'],
} as const;

export type IconName = keyof typeof PATHS | 'pause' | 'stop' | 'sos';

export function Icon({ name, size = 24, color, strokeWidth = 1.75 }: { name: IconName; size?: number; color: string; strokeWidth?: number }) {
  const common = { stroke: color, strokeWidth, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {name === 'pause' ? (
        <>
          <Rect x={6} y={4} width={4} height={16} rx={1} {...common} />
          <Rect x={14} y={4} width={4} height={16} rx={1} {...common} />
        </>
      ) : name === 'stop' ? (
        <Rect x={5} y={5} width={14} height={14} rx={2} {...common} />
      ) : name === 'sos' ? (
        <>
          <Circle cx={12} cy={12} r={10} {...common} />
          <Circle cx={12} cy={12} r={4} {...common} />
          {PATHS.lifebuoy.map((d) => (
            <Path key={d} d={d} {...common} />
          ))}
        </>
      ) : (
        <>
          {name === 'smile' || name === 'clock' || name === 'lifebuoy' ? <Circle cx={12} cy={12} r={10} {...common} /> : null}
          {name === 'calendar' ? <Rect x={3} y={4} width={18} height={18} rx={2} {...common} /> : null}
          {name === 'award' ? <Circle cx={12} cy={8} r={6} {...common} /> : null}
          {name === 'lock' ? <Rect x={3} y={11} width={18} height={11} rx={2} {...common} /> : null}
          {name === 'user' ? <Circle cx={12} cy={7} r={4} {...common} /> : null}
          {PATHS[name].map((d) => (
            <Path key={d} d={d} {...common} />
          ))}
        </>
      )}
    </Svg>
  );
}

/** Timeline icon names from the approved copy ("Water drop", "Shield", ...). */
export const TIMELINE_ICONS: Record<string, IconName> = {
  'Water drop': 'droplet',
  Shield: 'shield',
  Moon: 'moon',
  Drop: 'droplet',
  Liver: 'liver',
  Heart: 'heart',
  Stomach: 'leaf',
  Smile: 'smile',
  Brain: 'bulb',
  Calendar: 'calendar',
  Ribbon: 'award',
};
