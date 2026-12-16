import { Redirect, router } from 'expo-router';
import { useState, type ComponentType } from 'react';
import { View } from 'react-native';

import { ProgressBar } from '@/components/controls';
import { Screen, TopBar } from '@/components/screen';
import { app } from '@/content';
import { fill } from '@/logic/copy';
import { dayStatus, type ProgramDay } from '@/logic/program';
import { useNow } from '@/hooks/use-now';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing } from '@/theme';

import { Audit, ContactForm, NumbersForm, Result, Safety, Welcome, Why } from './day0-steps';
import { Breathing, Calculator, Cards, DayComplete, Facts, Goal, Myths, Record, SayNo, Situations, Triggers, VideoStep, Worry } from './day-steps';
import { BeforeStart, Celebration, GetReady, PromiseStep, Reasons, StaySafe, Tonight } from './day7-steps';
import { Day7Closed } from './day7-closed';
import { DAYS, type StepKind } from './steps';
import type { StepProps } from './types';

const STEP_COMPONENTS: Record<StepKind, ComponentType<StepProps>> = {
  welcome: Welcome,
  audit: Audit,
  safety: Safety,
  result: Result,
  why: Why,
  numbers: NumbersForm,
  contact: ContactForm,
  video: VideoStep,
  triggers: Triggers,
  cards: Cards,
  myths: Myths,
  facts: Facts,
  worry: Worry,
  calculator: Calculator,
  goal: Goal,
  sayNo: SayNo,
  situations: Situations,
  breathing: Breathing,
  record: Record,
  complete: DayComplete,
  beforeStart: BeforeStart,
  getReady: GetReady,
  reasons: Reasons,
  promise: PromiseStep,
  celebration: Celebration,
  staySafe: StaySafe,
  tonight: Tonight,
};

/**
 * Runs one program day, step by step. Progress is saved after every step so
 * "Keep going" resumes where the user stopped. Reaching a day's completion
 * screen marks the day done (Day 7 is done after "Tonight").
 */
export function LessonRunner({ day }: { day: ProgramDay }) {
  const now = useNow();
  const status = useApp((s) => dayStatus(day, programState(s), now));
  const [index, setIndex] = useState(() => Math.min(getState().program.stepReached[day] ?? 0, DAYS[day].length - 1));
  const steps = DAYS[day];
  const step = steps[index];

  if (status.kind === 'doctorLocked') return <Day7Closed />;
  if (status.kind === 'blocked' || status.kind === 'waiting') return <Redirect href="/" />;

  const exit = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const next = () => {
    const n = index + 1;
    if (n >= steps.length) {
      exit();
      return;
    }
    if (steps[n].kind === 'complete' && day !== 7) actions.completeDay(day);
    actions.reachStep(day, n);
    setIndex(n);
  };

  const StepComponent = STEP_COMPONENTS[step.kind];
  const isVideo = step.kind === 'video';
  return (
    <Screen
      topBar={
        <View style={{ gap: spacing.xs }}>
          <TopBar mode="close" label={fill(app.homeProgram.header, { 'current day': day })} onLeave={exit} />
          <View style={{ paddingHorizontal: spacing.lg }}>
            <ProgressBar value={(index + 1) / steps.length} tone="primary" label={fill(app.lessonList.progress, { done: index, total: steps.length })} />
          </View>
        </View>
      }
      contentStyle={isVideo ? { paddingTop: spacing.md } : undefined}
    >
      <StepComponent key={step.id} day={day} step={step} onNext={next} onExit={exit} />
    </Screen>
  );
}
