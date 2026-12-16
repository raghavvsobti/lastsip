import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { app } from '@/content';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { dayStatus, PROGRAM_DAYS, type ProgramDay } from '@/logic/program';
import { DAYS } from '@/screens/lesson/steps';
import { useApp } from '@/store';
import { programState } from '@/store/derived';
import { spacing, useColors } from '@/theme';

/** Lesson list for one day: each step with its type, minutes and state. */
export default function LessonList() {
  const { day: raw } = useLocalSearchParams<{ day: string }>();
  const day = Number(raw) as ProgramDay;
  const c = useColors();
  const now = useNow();
  const reached = useApp((s) => s.program.stepReached[day] ?? 0);
  const status = useApp((s) => dayStatus(day, programState(s), now));
  if (!PROGRAM_DAYS.includes(day)) return <Redirect href="/" />;
  const card = app.dayCards.find((d) => d.day === day)!;
  const steps = DAYS[day];
  const doneCount = status.kind === 'done' ? steps.length : reached;
  const L = app.lessonList;
  return (
    <Screen
      topBar={<TopBar label={fill(app.homeProgram.header, { 'current day': day })} />}
      footer={status.kind === 'open' ? <Button title={reached ? app.homeProgram.keepGoing : fill(app.homeProgram.start, { N: day })} onPress={() => router.replace(`/lesson/${day}`)} /> : null}
    >
      <Title>{card.title}</Title>
      <Txt variant="callout" tone="soft">
        {fill(L.progress, { done: doneCount, total: steps.length })}
      </Txt>
      {steps.map((st, i) => {
        const state = i < doneCount ? 'done' : i === doneCount && status.kind === 'open' ? 'next' : 'locked';
        return (
          <Card key={st.id} tone={state === 'next' ? 'tint' : 'surface'} style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
            <View style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: state === 'done' ? c.win : c.surfaceSunk }}>
              <Icon name={state === 'done' ? 'check' : state === 'locked' ? 'lock' : 'play'} size={18} color={state === 'done' ? '#3B2410' : c.textMuted} strokeWidth={2} />
            </View>
            <View style={{ flex: 1 }}>
              <Txt variant="bodyStrong">{`${st.id} · ${L.types[st.type]}`}</Txt>
              <Txt variant="caption" tone="soft">
                {fill(L.meta, { type: L.types[st.type], minutes: st.minutes })}
              </Txt>
            </View>
            <Txt variant="caption" tone={state === 'next' ? 'primary' : 'muted'}>
              {L.states[state]}
            </Txt>
          </Card>
        );
      })}
    </Screen>
  );
}
