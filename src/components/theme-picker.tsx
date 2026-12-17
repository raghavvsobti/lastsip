import { useState } from 'react';
import { useWindowDimensions, View } from 'react-native';

import { days } from '@/content';
import { pending } from '@/content/app-strings';
import { haptics } from '@/lib/haptics';
import { setThemeId, spacing, themes, typography, useColors, useThemeId, type ThemeId } from '@/theme';

import { Button } from './button';
import { Icon } from './icon';
import { PressableScale } from './pressable-scale';
import { Sheet } from './sheet';
import { Txt } from './text';
import { ThemeLogo } from './theme-logo';

const copy = pending.theme;
const options = Object.keys(themes) as ThemeId[];

function Swatches({ id }: { id: ThemeId }) {
  const c = themes[id];
  const { radius } = typography[id];
  return (
    <View style={{ flexDirection: 'row' }}>
      {[c.primary, c.win, c.primaryTint].map((color, index) => (
        <View
          key={index}
          style={{
            width: 20, height: 20, marginLeft: -4, borderRadius: radius.full,
            borderWidth: 2, borderColor: c.background, backgroundColor: color,
          }}
        />
      ))}
    </View>
  );
}

/** Changes take effect immediately, so a user can compare several designs in one visit. */
export function ThemePicker({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const current = useThemeId();
  const c = useColors();
  const { radius } = typography[current];
  const { width, fontScale } = useWindowDimensions();
  const showSwatches = width >= 350 && fontScale < 1.25;
  const close = () => setOpen(false);
  return (
    <>
      <PressableScale
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={copy.label}
        accessibilityValue={{ text: copy.names[current] }}
        onPress={() => setOpen(true)}
        style={{
          flexDirection: 'row', alignItems: 'center', gap: compact ? spacing.xs : spacing.sm,
          minHeight: compact ? 48 : 64, paddingVertical: spacing.xs, paddingHorizontal: spacing.md,
          borderRadius: compact ? radius.full : radius.lg, backgroundColor: c.surface, borderWidth: 1, borderColor: c.border,
        }}
      >
        {compact ? (
          <Txt variant="label" tone="primary">{copy.label}</Txt>
        ) : (
          <>
            <ThemeLogo id={current} size={32} />
            <View style={{ flex: 1 }}>
              <Txt variant="caption" tone="soft">{copy.label}</Txt>
              <Txt variant="bodyStrong">{copy.names[current]}</Txt>
            </View>
            {showSwatches ? <Swatches id={current} /> : null}
          </>
        )}
        <Icon name="chevronRight" size={18} color={c.primary} />
      </PressableScale>
      <Sheet visible={open} onClose={close} title={copy.title}>
        <View accessibilityRole="radiogroup" style={{ gap: spacing.xs }}>
          {options.map((id) => {
            const selected = current === id;
            const preview = themes[id];
            return (
              <PressableScale
                key={id}
                accessibilityRole="radio"
                accessibilityLabel={copy.names[id]}
                accessibilityState={{ checked: selected }}
                onPress={() => {
                  // Tapping the automatic default pins it across system changes.
                  if (!selected) haptics.select();
                  setThemeId(id);
                }}
                style={{
                  flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
                  minHeight: 64, padding: spacing.sm, borderRadius: typography[id].radius.md,
                  backgroundColor: preview.background, borderWidth: 2, borderColor: selected ? c.primary : c.border,
                }}
              >
                <ThemeLogo id={id} size={32} />
                <Txt variant="bodyStrong" style={{ flex: 1, fontFamily: typography[id].fonts.headingBold, color: preview.text }}>
                  {copy.names[id]}
                </Txt>
                {showSwatches ? <Swatches id={id} /> : null}
                <View
                  style={{
                    width: 24, height: 24, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center',
                    borderWidth: 2, borderColor: preview.primary, backgroundColor: selected ? preview.primary : preview.background,
                  }}
                >
                  {selected ? <Icon name="check" size={16} color={preview.onPrimary} strokeWidth={3} /> : null}
                </View>
              </PressableScale>
            );
          })}
        </View>
        <Button title={days.VIDEO_DONE} onPress={close} size="md" />
      </Sheet>
    </>
  );
}
