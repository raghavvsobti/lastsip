import { View } from 'react-native';

import { app } from '@/content';
import { fill } from '@/logic/copy';
import { spacing, useColors, useTypography } from '@/theme';

export function StepTrack({ total, done, active, inverse }: { total: number; done: number; active: boolean; inverse?: boolean }) {
  const { radius } = useTypography();
  const c = useColors();
  const ink = inverse ? c.onHero : c.primary;
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={fill(app.lessonList.progress, { done, total })}
      accessibilityValue={{ min: 0, max: total, now: done }}
      style={{ flexDirection: 'row', gap: spacing.xxs }}
    >
      {Array.from({ length: total }, (_, i) => (
        <View
          key={i}
          style={{
            flex: 1,
            height: 6,
            borderRadius: radius.full,
            backgroundColor: i < done ? ink : inverse ? 'rgba(255,255,255,0.22)' : c.border,
            borderWidth: active && i === done ? 1.5 : 0,
            borderColor: ink,
          }}
        />
      ))}
    </View>
  );
}
