import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { BackHandler, useWindowDimensions, View } from 'react-native';

import { Button } from '@/components/button';
import { Reply } from '@/components/controls';
import { HeroArt } from '@/components/hero-art';
import { PickerField } from '@/components/picker-field';
import { Screen } from '@/components/screen';
import { Txt } from '@/components/text';
import { ThemeWordmark } from '@/components/theme-logo';
import { ThemePicker } from '@/components/theme-picker';
import { day0 } from '@/content';
import { pending } from '@/content/app-strings';
import { isAdult } from '@/logic/audit';
import { passAgeCheck, resetAgeCheck } from '@/store/age-gate';
import { spacing, useTypography } from '@/theme';

/** 0.0a Age check. The date stays local to this screen and is never persisted. */
export default function AgeCheck() {
  const { radius } = useTypography();
  const { height } = useWindowDimensions();
  const [dob, setDob] = useState<Date | null>(null);
  const [state, setState] = useState<'form' | 'invalid' | 'under18'>('form');
  const { ageCheck } = day0;

  useEffect(() => {
    resetAgeCheck();
  }, []);

  const next = () => {
    if (!dob) return;
    setDob(null);
    try {
      if (!isAdult({ day: dob.getDate(), month: dob.getMonth() + 1, year: dob.getFullYear() }, new Date())) {
        setState('under18');
        return;
      }
    } catch {
      // The system clock may change while the picker is open.
      setState('invalid');
      return;
    }
    passAgeCheck();
    router.replace('/consent');
  };

  return (
    <Screen
      contentStyle={{ gap: spacing.lg }}
      footer={
        state === 'under18' ? (
          <Button
            title={ageCheck.underAgeButton}
            variant="secondary"
            onPress={() => {
              if (process.env.EXPO_OS === 'android') BackHandler.exitApp();
              setState('form');
            }}
          />
        ) : (
          <Button title={ageCheck.button} onPress={next} disabled={!dob} />
        )
      }
    >
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: spacing.xs }}>
        <ThemeWordmark />
        {state !== 'under18' ? <ThemePicker compact /> : null}
      </View>
      <View style={{ borderRadius: radius.xl, borderCurve: 'continuous', overflow: 'hidden' }}>
        <HeroArt height={Math.min(260, Math.round(height * 0.29))} />
      </View>
      {state === 'under18' ? (
        <Reply text={ageCheck.underAgeReply} />
      ) : (
        <>
          <Txt variant="display" accessibilityRole="header">{ageCheck.title}</Txt>
          <PickerField
            label={ageCheck.field}
            mode="date"
            value={dob}
            display={dob ? new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'long', year: 'numeric' }).format(dob) : ''}
            placeholder="DD / MM / YYYY"
            onChange={(date) => {
              const valid = Number.isFinite(date.getTime());
              setState(valid ? 'form' : 'invalid');
              setDob(valid ? date : null);
            }}
            maximumDate={new Date()}
          />
          {state === 'invalid' ? <Reply text={pending.validation.dob} /> : null}
        </>
      )}
    </Screen>
  );
}
