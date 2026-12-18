import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Button } from '@/components/button';
import { Card } from '@/components/card';
import { Icon, type IconName } from '@/components/icon';
import { Screen, TopBar } from '@/components/screen';
import { Title, Txt } from '@/components/text';
import { app, exercises } from '@/content';
import { diaryLabel, pending } from '@/content/app-strings';
import { useNow } from '@/hooks/use-now';
import { fill } from '@/logic/copy';
import { courseRouteOpen } from '@/logic/course';
import { dayStatus, PROGRAM_DAYS, type ProgramDay } from '@/logic/program';
import { StepTrack } from '@/screens/lesson/step-track';
import { lessonContext } from '@/screens/lesson/context';
import { activeSteps, resumeIndex, type Step, type StepType } from '@/screens/lesson/steps';
import { getState, useApp } from '@/store';
import { dayLine, programState } from '@/store/derived';
import { spacing, useColors, useTypography } from '@/theme';

const icons: Record<StepType, IconName> = {
  video: 'play', read: 'leaf', quiz: 'bulb', writeIn: 'pen', facts: 'star', complete: 'award',
  diary: 'pen', slider: 'star', chips: 'bulb', rank: 'award', timer: 'clock', checklist: 'check', planner: 'calendar', guide: 'wind',
};

/** Lesson list label: the six approved labels, plus "Diary" and the exercise labels pending copy review. */
function typeLabel(type: StepType): string {
  const approved = app.lessonList.types as Record<string, string>;
  if (approved[type]) return approved[type];
  if (type === 'diary') return diaryLabel;
  return pending.stepLabels[type as keyof typeof pending.stepLabels];
}

export default function LessonList() {
  const { day: raw } = useLocalSearchParams<{ day: string }>();
  const day = PROGRAM_DAYS.find((d) => String(d) === raw);
  // After Day 7 the course is gone for good. Only Days 6 and 7 open, and only during a slip redo. Decided once on entry.
  const [closed] = useState(() => day === undefined || !courseRouteOpen(getState().program, day, getState().slipRedo));
  if (day === undefined || closed) return <Redirect href="/" />;
  return <DayOverview day={day} />;
}

function DayOverview({ day }: { day: ProgramDay }) {
  const { radius } = useTypography();
  const c = useColors();
  const now = useNow();
  const ctx = useApp((s) => lessonContext(s));
  const skipped = useApp((s) => s.skipped);
  const day7Done = useApp((s) => s.program.completedAt[7] !== undefined);
  const reached = useApp((s) => resumeIndex(day, s.program.stepReached[day], ctx));
  const status = useApp((s) => dayStatus(day, programState(s), now));
  const card = app.dayCards.find((d) => d.day === day)!;
  const line = useApp((s) => dayLine(card, s));
  const steps = activeSteps(day, ctx);
  const doneCount = status.kind === 'done' ? steps.length : reached;
  const L = app.lessonList;
  return (
    <Screen
      topBar={<TopBar label={fill(app.homeProgram.header, { 'current day': day })} />}
      footer={status.kind === 'open' || status.kind === 'doctorLocked' ? (
        <Button
          icon={status.kind === 'doctorLocked' ? 'shield' : 'play'}
          title={reached ? app.homeProgram.keepGoing : fill(app.homeProgram.start, { N: day })}
          onPress={() => router.replace(`/lesson/${day}`)}
        />
      ) : null}
    >
      <View style={{ gap: spacing.xs }}>
        <Title>{card.title}</Title>
        <Txt variant="body" tone="soft">{line}</Txt>
      </View>
      <Card style={{ backgroundColor: c.hero, gap: spacing.md, padding: spacing.lg }}>
        <Txt variant="heading" tone="onHero">{fill(L.progress, { done: doneCount, total: steps.length })}</Txt>
        <StepTrack done={doneCount} total={steps.length} active={status.kind === 'open'} inverse />
      </Card>
      <View>
        {steps.map((st, i) => {
          const done = i < doneCount;
          const next = i === doneCount && status.kind === 'open';
          const state = done ? 'done' : next ? 'next' : 'locked';
          // A skipped exercise stays open until Day 7 ends.
          const later = done && skipped.includes(st.id) && !day7Done;
          return (
            <View key={`${st.id}-${i}`} accessible={!later} style={{ flexDirection: 'row', gap: spacing.md, paddingHorizontal: spacing.sm, backgroundColor: next ? c.primaryTint : undefined, borderRadius: radius.md }}>
              <View style={{ width: 40, alignItems: 'center', justifyContent: 'center' }}>
                <View style={{ width: 2, flex: 1, minHeight: spacing.md, backgroundColor: i === 0 ? 'transparent' : c.border }} />
                <View style={{ width: 40, height: 40, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center', backgroundColor: done ? c.winSoft : next ? c.primary : c.surface }}>
                  <Icon name={done ? 'check' : next ? icons[st.type] : 'lock'} size={18} color={done ? c.winIcon : next ? c.onPrimary : c.textMuted} strokeWidth={2} />
                </View>
                <View style={{ width: 2, flex: 1, minHeight: spacing.md, backgroundColor: i === steps.length - 1 ? 'transparent' : c.border }} />
              </View>
              <View style={{ flex: 1, justifyContent: 'center', gap: spacing.xxs, paddingVertical: spacing.sm }}>
                <Txt variant="bodyStrong">{fill(L.meta, { type: typeLabel(st.type), minutes: st.minutes })}</Txt>
                <Txt variant="caption" tone={next ? 'primary' : 'soft'}>{st.id} · {later ? exercises.readiness.skipped : L.states[state]}</Txt>
                {later ? <SkippedLink step={st} /> : null}
              </View>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

function SkippedLink({ step }: { step: Step }) {
  return (
    <Button size="md" variant="secondary" icon="play" title={exercises.readiness.skipped} onPress={() => router.push(`/exercise/${step.id}`)} />
  );
}
