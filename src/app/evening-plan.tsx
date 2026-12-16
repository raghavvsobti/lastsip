import { router } from 'expo-router';
import { useState } from 'react';

import { Button } from '@/components/button';
import { Choice, Field, Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { after, days } from '@/content';
import { fill } from '@/logic/copy';
import { getState, setState } from '@/store';

/** My evening plan (Tools). */
export default function EveningPlan() {
  const E = after.eveningPlan;
  const s = getState();
  const known = (E.options as readonly string[]).includes(s.eveningPlan ?? '');
  const [pick, setPick] = useState<string | null>(s.eveningPlan && known ? s.eveningPlan : null);
  const [other, setOther] = useState(s.eveningPlan && !known ? s.eveningPlan : '');
  const [otherOn, setOtherOn] = useState(!!s.eveningPlan && !known);
  const [saved, setSaved] = useState(false);
  const value = otherOn ? other.trim() : pick;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen
      topBar={<TopBar />}
      footer={
        saved ? (
          <Button title={days.VIDEO_DONE} onPress={back} />
        ) : (
          <Button
            title={E.button}
            disabled={!value}
            onPress={() => {
              setState({ eveningPlan: value ?? undefined });
              setSaved(true);
            }}
          />
        )
      }
    >
      <Title>{E.title}</Title>
      <Txt variant="bodyLarge">{fill(E.question, { 'usual drinking time': s.numbers?.drinkingTime ?? 'your usual time' })}</Txt>
      <Txt variant="callout" tone="soft">
        {E.helper}
      </Txt>
      {E.options.map((o) => (
        <Choice
          key={o}
          label={o}
          selected={!otherOn && pick === o}
          onPress={() => {
            setOtherOn(false);
            setPick(o);
          }}
        />
      ))}
      <Choice label={E.other} selected={otherOn} onPress={() => setOtherOn(true)} />
      {otherOn ? <Field placeholder={E.otherPlaceholder} value={other} onChangeText={setOther} maxLength={80} /> : null}
      {saved ? <Reply text={E.reply} /> : null}
    </Screen>
  );
}
