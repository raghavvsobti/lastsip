import { Redirect, router } from 'expo-router';
import { useEffect, useState, type ComponentType } from 'react';
import { View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TopBar } from '@/components/screen';
import { app } from '@/content';
import { fill } from '@/logic/copy';
import { dayStatus, type ProgramDay } from '@/logic/program';
import { useNow } from '@/hooks/use-now';
import { getState, useApp } from '@/store';
import { actions } from '@/store/actions';
import { programState } from '@/store/derived';
import { spacing, useColors } from '@/theme';

import { Audit, ContactForm, Mood, NumbersForm, Result, Safety, Welcome, Why } from './day0-steps';
import { Breathing, Calculator, Cards, DayComplete, Facts, Goal, Myths, Record, SayNo, Situations, Triggers, VideoStep, Worry } from './day-steps';
import { BeforeStart, Celebration, GetReady, PromiseStep, Reasons, StaySafe, Tonight } from './day7-steps';
import { Diary } from './diary-step';
import { FirstWeeks, GiveUp, MedicineHelps, ScaleDay2, TryWords, WhyAsk } from './v3-steps';
import { DiarySetup, Importance, ReadyCheck, TriggerMap } from '../exercises/day0-1';
import { BeliefTest, BodyPeople } from '../exercises/day2-3';
import { AlcoholFreeHome, IfThen } from '../exercises/day4-5';
import { Day0Words, DoctorCardStep, FirstEvening, Plan24 } from '../exercises/day6-7';
import { TaskCheck } from '../exercises/task-check';
import { Day7Closed } from './day7-closed';
import { StepTrack } from './step-track';
import { lessonContext } from './context';
import { activeSteps, resumeIndex, type StepKind } from './steps';
import type { StepProps } from './types';

/** Placeholder for a version 3 hook step that is not built yet. It never shows (HOOK_STEPS), and moves on if reached. */
function HookStub({ onNext }: StepProps) {
  useEffect(() => onNext(), [onNext]);
  return null;
}

const STEP_COMPONENTS: Record<StepKind, ComponentType<StepProps>> = {
  welcome: Welcome,
  audit: Audit,
  safety: Safety,
  mood: Mood,
  diary: Diary,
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
  importance: Importance,
  diarySetup: DiarySetup,
  readyCheck: ReadyCheck,
  taskCheck: TaskCheck,
  triggerMap: TriggerMap,
  beliefTest: BeliefTest,
  bodyPeople: BodyPeople,
  alcoholFreeHome: AlcoholFreeHome,
  ifThen: IfThen,
  firstEvening: FirstEvening,
  day0Words: Day0Words,
  plan24: Plan24,
  doctorCard: DoctorCardStep,
  scaleDay2: ScaleDay2,
  tryWords: TryWords,
  whyAsk: WhyAsk,
  giveUp: GiveUp,
  firstWeeks: FirstWeeks,
  medicineHelps: MedicineHelps,
  // Version 3 hooks (docs/V3_HANDOFF.md): hidden until HOOK_STEPS marks them built.
  auditResult: HookStub,
  normsCard: HookStub,
  pickDay7: HookStub,
  healthNumbers: HookStub,
  confirmDay7: HookStub,
};

/** Every lesson step component, for standalone use ("Skipped. Do it later."). */
export { STEP_COMPONENTS };

/**
 * Runs one program day, step by step. Progress is saved after every step so
 * "Keep going" resumes where the user stopped. Reaching a day's completion
 * screen marks the day done (Day 7 is done after "Tonight").
 */
export function LessonRunner({ day }: { day: ProgramDay }) {
  const now = useNow();
  const c = useColors();
  const insets = useSafeAreaInsets();
  const status = useApp((s) => dayStatus(day, programState(s), now));
  const [index, setIndex] = useState(() => {
    const state = getState();
    const saved = resumeIndex(day, state.program.stepReached[day], lessonContext(state));
    // A partial restore may contain a valid step number without the preceding answers.
    // Never resume past the audit or the safety check without their answers.
    if (day === 0) {
      const list = activeSteps(0, lessonContext(state));
      const auditAt = list.findIndex((st) => st.kind === 'audit');
      const safetyAt = list.findIndex((st) => st.kind === 'safety');
      const answers = state.audit?.answers;
      const auditOk = (Array.isArray(answers) && answers.length === 3 && answers.every((a) => Number.isInteger(a) && a >= 0 && a <= 4)) || (state.alreadyStopped && state.stopDate);
      if (saved > auditAt && !auditOk) return auditAt;
      if (saved > safetyAt && !state.safety) return safetyAt;
    }
    return saved;
  });
  const ctx = useApp((s) => lessonContext(s));
  const steps = activeSteps(day, ctx);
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
  const done = status.kind === 'done' ? steps.length : index;
  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <View style={{ paddingTop: insets.top }}>
        <TopBar mode="close" label={fill(app.homeProgram.header, { 'current day': day })} onLeave={exit} />
        <View style={{ paddingHorizontal: spacing.lg, paddingBottom: spacing.sm }}>
          <StepTrack done={done} total={steps.length} active={done < steps.length} />
        </View>
      </View>
      <StepComponent key={step.id} day={day} step={step} onNext={next} onExit={exit} />
    </View>
  );
}
