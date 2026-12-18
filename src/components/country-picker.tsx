import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Choice } from '@/components/controls';
import { Icon } from '@/components/icon';
import { Sheet } from '@/components/sheet';
import { Txt } from '@/components/text';
import { pending } from '@/content/app-strings';
import { fill } from '@/logic/copy';
import { DIAL_CODES, type Dial } from '@/logic/phone';
import { haptics } from '@/lib/haptics';
import { spacing, useColors, useTypography } from '@/theme';

/** A tile that shows the chosen country code and opens a list of countries. */
export function CountryPicker({ value, onChange }: { value: Dial; onChange: (d: Dial) => void }) {
  const L = pending.community;
  const { radius } = useTypography();
  const c = useColors();
  const [open, setOpen] = useState(false);
  const sorted = [...DIAL_CODES].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <View style={{ gap: 6 }}>
      <Txt variant="label">{L.countryLabel}</Txt>
      <Pressable
        onPress={() => {
          haptics.select();
          setOpen(true);
        }}
        accessibilityRole="button"
        accessibilityLabel={fill(L.countryChosen, { code: `+${value.dial}`, country: value.name })}
        style={{ minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.md, borderWidth: 1.5, borderColor: c.textMuted, backgroundColor: c.surface }}
      >
        <Txt variant="bodyStrong" style={{ flex: 1 }}>{`+${value.dial}  ${value.name}`}</Txt>
        <Icon name="chevronRight" size={18} color={c.textMuted} />
      </Pressable>
      <Sheet visible={open} onClose={() => setOpen(false)} title={L.countryPick}>
        <View style={{ gap: spacing.xs }}>
          {sorted.map((d) => (
            <Choice
              key={d.iso}
              label={`+${d.dial}  ${d.name}`}
              selected={d.iso === value.iso}
              onPress={() => {
                onChange(d);
                setOpen(false);
              }}
            />
          ))}
        </View>
      </Sheet>
    </View>
  );
}
