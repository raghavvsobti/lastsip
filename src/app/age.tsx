import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { BackHandler, useColorScheme, View } from 'react-native';

import { Button } from '@/components/button';
import { Reply } from '@/components/controls';
import { PickerField } from '@/components/picker-field';
import { StepLayout } from '@/components/step-layout';
import { Title } from '@/components/text';
import { day0 } from '@/content';
import { isAdult } from '@/logic/audit';
import { spacing, useColors } from '@/theme';

/** 0.0a Age check. Nothing is stored for users under 18, and the date of birth is never stored. */
export default function AgeCheck() {
  const scheme = useColorScheme();
  const c = useColors();
  const [dob, setDob] = useState<Date | null>(null);
  const [under18, setUnder18] = useState(false);
  const { ageCheck } = day0;

  const next = () => {
    if (!dob) return;
    if (!isAdult({ day: dob.getDate(), month: dob.getMonth() + 1, year: dob.getFullYear() }, new Date())) {
      setUnder18(true);
      return;
    }
    router.replace('/consent');
  };

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <StepLayout
        illustration="welcome"
        footer={
          under18 ? (
            <Button
              title={ageCheck.underAgeButton}
              variant="secondary"
              onPress={() => {
                // Android can close the app; iOS apps cannot quit themselves, so the form resets.
                if (process.env.EXPO_OS === 'android') BackHandler.exitApp();
                setDob(null);
                setUnder18(false);
              }}
            />
          ) : (
            <Button title={ageCheck.button} onPress={next} disabled={!dob} />
          )
        }
      >
        <Image
          source={scheme === 'dark' ? require('@/assets/images/logo-dark.png') : require('@/assets/images/logo.png')}
          style={{ width: 115, height: 28, marginBottom: spacing.xs }}
          contentFit="contain"
          accessibilityLabel="LastSip"
        />
        <Title>{ageCheck.title}</Title>
        <PickerField
          label={ageCheck.field}
          mode="date"
          value={dob}
          display={dob ? new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'long', year: 'numeric' }).format(dob) : ''}
          placeholder="DD / MM / YYYY"
          onChange={(d) => {
            setUnder18(false);
            setDob(d);
          }}
          maximumDate={new Date()}
        />
        {under18 ? <Reply tone="win" text={ageCheck.underAgeReply} /> : null}
      </StepLayout>
    </View>
  );
}
