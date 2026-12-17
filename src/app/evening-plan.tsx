import { router } from 'expo-router';
import { useState } from 'react';
import { Keyboard, View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Choice, Field, Reply } from '@/components/controls';
import { Icon } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { after, days } from '@/content';
import { fill } from '@/logic/copy';
import { getState, setState } from '@/store';
import { spacing, useColors } from '@/theme';

/** My evening plan (Tools). */
export default function EveningPlan() {
  const c = useColors();
  const E = after.eveningPlan;
  const s = getState();
  const known = (E.options as readonly string[]).includes(s.eveningPlan ?? '');
  const [pick, setPick] = useState<string | null>(s.eveningPlan && known ? s.eveningPlan : null);
  const [other, setOther] = useState(s.eveningPlan && !known ? s.eveningPlan : '');
  const [otherOn, setOtherOn] = useState(!!s.eveningPlan && !known);
  const [saved, setSaved] = useState(false);
  const value = otherOn ? other.trim() : pick;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  if (saved) {
    return (
      <Screen key="saved" topBar={<TopBar />} footer={<Button title={days.VIDEO_DONE} onPress={back} />}>
        <Title>{E.title}</Title>
        <Card>
          <Icon name="moon" color={c.primary} />
          <Txt variant="heading">{value}</Txt>
        </Card>
        <Reply text={E.reply} />
      </Screen>
    );
  }

  return (
    <Screen
      topBar={<TopBar />}
      footer={
        <Button
          title={E.button}
          disabled={!value}
          onPress={() => {
            Keyboard.dismiss();
            setState({ eveningPlan: value ?? undefined });
            setSaved(true);
          }}
        />
      }
    >
      <Title>{E.title}</Title>
      <Card tone="tint">
        <Icon name="moon" color={c.onPrimaryTint} />
        <Txt variant="heading" style={{ color: c.onPrimaryTint }}>
          {fill(E.question, { 'usual drinking time': s.numbers?.drinkingTime ?? 'your usual time' })}
        </Txt>
        <Txt variant="callout" tone="soft">{E.helper}</Txt>
      </Card>
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {E.options.map((o) => (
          <Choice
            key={o}
            label={o}
            selected={!otherOn && pick === o}
            onPress={() => {
              Keyboard.dismiss();
              setOtherOn(false);
              setPick(o);
            }}
          />
        ))}
        <Choice label={E.other} selected={otherOn} onPress={() => setOtherOn(true)} />
      </View>
      {otherOn ? <Field autoFocus placeholder={E.otherPlaceholder} value={other} onChangeText={setOther} maxLength={80} /> : null}
    </Screen>
  );
}
