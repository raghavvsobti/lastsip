import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Button } from '@/components/button';
import { Choice, Reply } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { after, days } from '@/content';
import { useNow } from '@/hooks/use-now';
import { checkInOutcome, showsUnwellLink, type CheckInAnswers, type Cravings, type Mood, type Sleep } from '@/logic/checkin';
import { fill } from '@/logic/copy';
import { localDateKey } from '@/logic/time';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { derive } from '@/store/derived';
import { spacing, useColors } from '@/theme';

const MOODS: Mood[] = ['great', 'ok', 'hard'];
const SLEEPS: Sleep[] = ['well', 'ok', 'badly'];
const CRAVINGS: Cravings[] = ['none', 'few', 'strong'];

/** Daily check-in: four quick taps, one per screen. The first matching rule picks the reply. */
export default function CheckIn() {
  const C = after.checkIn;
  const c = useColors();
  const now = useNow();
  const daysFree = useApp((s) => derive(s, now).daysFree);
  const [q, setQ] = useState(0);
  const [a, setA] = useState<number[]>([]);
  const [outcome, setOutcome] = useState<ReturnType<typeof checkInOutcome> | null>(null);
  const close = () => (router.canGoBack() ? router.back() : router.replace('/'));
  // Program day = days free + 7 (Day 8 is the first full day after Day 7).
  const unwellLink = showsUnwellLink(daysFree + 7);

  const submit = (answers: number[]) => {
    const value: CheckInAnswers = {
      mood: MOODS[answers[0]],
      sleep: SLEEPS[answers[1]],
      cravings: CRAVINGS[answers[2]],
      drank: answers[3] === 1,
    };
    const result = checkInOutcome(value, getState().checkIns, localDateKey(now));
    actions.logCheckIn(value);
    if (result === 'slip') {
      router.replace('/slip');
      return;
    }
    setOutcome(result);
  };

  if (outcome) {
    return (
      <Screen topBar={<TopBar mode="close" onLeave={close} />}>
        <Title>{C.title}</Title>
        {outcome === 'sos' ? (
          <>
            <Reply text={C.replies.hard} />
            <Button title={after.tools.rows.sos.action} icon="play" onPress={() => router.replace('/sos')} />
          </>
        ) : outcome === 'badNights' ? (
          <>
            <Reply text={days.day6.sleep.badNights} />
            <Button title={days.day6.sleep.badNightsButtons.doctor} onPress={() => router.replace('/clinics')} />
            <Button title={days.day6.sleep.badNightsButtons.notNow} variant="secondary" onPress={close} />
          </>
        ) : (
          <>
            <Reply tone="win" text={outcome === 'fewCravings' ? C.replies.aFew : fill(C.replies.default, { 'day X': daysFree })} />
            <Button title={C.button} onPress={close} />
          </>
        )}
      </Screen>
    );
  }

  const question = C.questions[q];
  return (
    <Screen
      topBar={<TopBar mode="close" onLeave={close} />}
      footer={
        unwellLink ? (
          <Pressable onPress={() => router.push('/unwell')} accessibilityRole="link" style={{ minHeight: 44, justifyContent: 'center' }}>
            <Txt variant="label" style={{ color: c.sos, textAlign: 'center' }}>
              {C.unwellLink}
            </Txt>
          </Pressable>
        ) : null
      }
    >
      <Title>{C.title}</Title>
      {q === 0 ? (
        <Txt variant="callout" tone="soft">
          {C.intro}
        </Txt>
      ) : null}
      <Txt variant="caption" tone="muted">{`${q + 1} / 4`}</Txt>
      <Txt variant="heading">{question.text}</Txt>
      <View accessibilityRole="radiogroup" style={{ gap: spacing.sm }}>
        {question.options.map((o, i) => (
          <Choice
            key={o}
            label={o}
            selected={a[q] === i}
            onPress={() => {
              const next = [...a.slice(0, q), i];
              setA(next);
              if (q < 3) setQ(q + 1);
              else submit(next);
            }}
          />
        ))}
      </View>
    </Screen>
  );
}
