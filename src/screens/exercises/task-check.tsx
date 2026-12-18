/**
 * "Yesterday's task" check-in: after the drink diary on Days 1 to 7, and before
 * Question 1 of the first daily check-in on Day 8. Never blocks the lesson.
 */
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Reply, Segmented } from '@/components/controls';
import { StepLayout } from '@/components/step-layout';
import { Title, Txt } from '@/components/text';
import { exercises } from '@/content';
import { pending } from '@/content/app-strings';
import { fill } from '@/logic/copy';
import { morningTestReply, yesterdaysTask } from '@/logic/exercises';
import { localDateKey } from '@/logic/time';
import { getState } from '@/store';
import { exercise } from '@/store/actions';
import type { TaskStatus } from '@/store/state';
import { spacing } from '@/theme';

import type { StepProps } from '../lesson/types';
import { exerciseVars, usePregnancy } from './common';

const K = exercises.taskCheck;
type Answer = 'yes' | 'partly' | 'not_yet';

export function TaskCheckBody({ day, onNext }: { day: number; onNext: () => void }) {
  const { pregnancy } = usePregnancy();
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [after, setAfter] = useState<'carried' | 'skipped' | null>(null);
  const [today] = useState(() => localDateKey(Date.now()));
  const t = yesterdaysTask(day);
  if (!t) return null;
  const s = getState();
  const vars = exerciseVars(s);
  const T = exercises.tasks;
  const task = T[t.id];
  const shown = 'shown' in task ? task.shown : task.title;

  const record = (status: TaskStatus, carried = false) => exercise.answerTask(t.day, t.id, status, carried);

  let reply: string | null = null;
  let results: string[] | null = null;
  if (answer) {
    if (t.id === 'morning_test') {
      const b = s.beliefTest;
      const todays = s.diary.filter((e) => localDateKey(e.loggedAt) === today);
      const drank = todays.length ? todays[todays.length - 1].drank : true;
      if (b && (b.predict1h !== undefined || b.predictMorning !== undefined)) {
        const show = (v: number | null | undefined) => (v === null || v === undefined ? pending.fallbacks.notLogged : v);
        results = T.morning_test.results.map((r) =>
          fill(r, { 'prediction 1 hour': show(b.predict1h), 'prediction morning': show(b.predictMorning), 'actual 1 hour': show(b.actual1h), 'actual morning': show(b.actualMorning) }),
        );
      }
      reply = T.morning_test.replies[morningTestReply(answer, { drank, actual1h: b?.actual1h, actualMorning: b?.actualMorning })];
    } else {
      const replies = task.replies as Record<string, string>;
      const key = answer === 'not_yet' ? (t.id === 'count_tonight' && pregnancy !== 'none' ? 'notYetPregnant' : 'notYet') : answer;
      reply = fill(replies[key], vars);
    }
  }
  const leftPlace = t.id === 'first_24h' && s.plan24 ? s.homePlaces?.places.find((p) => !p.cleared)?.label : undefined;
  const canGoOn = answer !== null && (answer !== 'not_yet' || after !== null);

  return (
    <StepLayout
      footer={
        answer === 'not_yet' && !after ? (
          <>
            {t.id === 'tell_one' ? <Button title={T.tell_one.coach} icon="message" variant="secondary" onPress={() => router.push('/coach')} /> : null}
            <Button
              title={K.doToday}
              onPress={() => {
                record('not_yet', true);
                setAfter('carried');
              }}
            />
            <Button
              title={K.skipIt}
              variant="secondary"
              onPress={() => {
                record('skipped');
                setAfter('skipped');
              }}
            />
          </>
        ) : (
          <Button title={K.button} disabled={!canGoOn} onPress={onNext} />
        )
      }
    >
      <Title>{K.title}</Title>
      <Card tone="tint">
        <Txt variant="heading">{shown}</Txt>
      </Card>
      <Txt variant="heading">{K.question}</Txt>
      <Segmented
        options={[
          { id: 'yes' as const, label: K.options.yes },
          { id: 'partly' as const, label: K.options.partly },
          { id: 'not_yet' as const, label: K.options.notYet },
        ]}
        value={answer}
        onChange={(v) => {
          setAnswer(v);
          setAfter(null);
          if (v !== 'not_yet') record(v);
        }}
      />
      {results ? (
        <Card style={{ gap: spacing.xs }}>
          {results.map((r) => (
            <Txt key={r} variant="body">
              {r}
            </Txt>
          ))}
        </Card>
      ) : null}
      {reply ? (
        <View style={{ gap: spacing.sm }}>
          <Reply tone={answer === 'yes' ? 'win' : 'tint'} text={reply} />
          {leftPlace ? <Reply text={fill(T.first_24h.extraPlaces, { place: leftPlace })} /> : null}
        </View>
      ) : null}
    </StepLayout>
  );
}

export function TaskCheck({ day, onNext }: StepProps) {
  return <TaskCheckBody day={day} onNext={onNext} />;
}
