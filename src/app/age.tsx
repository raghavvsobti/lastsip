import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { BackHandler, useColorScheme, View } from 'react-native';

import { Button } from '@/components/button';
import { Field, Reply } from '@/components/controls';
import { Screen } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { day0 } from '@/content';
import { pending } from '@/content/app-strings';
import { isAdult } from '@/logic/audit';
import { spacing } from '@/theme';

/** 0.0a Age check. Nothing is stored for users under 18, and the date of birth is never stored. */
export default function AgeCheck() {
  const scheme = useColorScheme();
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [state, setState] = useState<'form' | 'invalid' | 'under18'>('form');
  const { ageCheck } = day0;

  const next = () => {
    try {
      const adult = isAdult({ day: Number(day), month: Number(month), year: Number(year) }, new Date());
      if (!adult) {
        setState('under18');
        return;
      }
      router.replace('/consent');
    } catch {
      setState('invalid');
    }
  };

  return (
    <Screen
      footer={
        state === 'under18' ? (
          <Button
            title={ageCheck.underAgeButton}
            variant="secondary"
            onPress={() => {
              // Android can close the app; iOS apps cannot quit themselves, so the form resets.
              if (process.env.EXPO_OS === 'android') BackHandler.exitApp();
              setDay('');
              setMonth('');
              setYear('');
              setState('form');
            }}
          />
        ) : (
          <Button title={ageCheck.button} onPress={next} disabled={!day || !month || year.length !== 4} />
        )
      }
    >
      <Image
        source={scheme === 'dark' ? require('@/assets/images/logo-dark.png') : require('@/assets/images/logo.png')}
        style={{ width: 131, height: 32 }}
        contentFit="contain"
        accessibilityLabel="LastSip"
      />
      <Title style={{ marginTop: spacing.lg }}>{ageCheck.title}</Title>
      <Txt variant="label">{ageCheck.field}</Txt>
      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <View style={{ flex: 1 }}>
          <Field value={day} onChangeText={(t) => setDay(t.replace(/\D/g, '').slice(0, 2))} keyboardType="number-pad" placeholder="DD" accessibilityLabel={ageCheck.field} />
        </View>
        <View style={{ flex: 1 }}>
          <Field value={month} onChangeText={(t) => setMonth(t.replace(/\D/g, '').slice(0, 2))} keyboardType="number-pad" placeholder="MM" accessibilityLabel={ageCheck.field} />
        </View>
        <View style={{ flex: 1.4 }}>
          <Field value={year} onChangeText={(t) => setYear(t.replace(/\D/g, '').slice(0, 4))} keyboardType="number-pad" placeholder="YYYY" accessibilityLabel={ageCheck.field} />
        </View>
      </View>
      {state === 'invalid' ? <Reply tone="sos" text={pending.validation.dob} /> : null}
      {state === 'under18' ? <Reply text={ageCheck.underAgeReply} /> : null}
    </Screen>
  );
}
