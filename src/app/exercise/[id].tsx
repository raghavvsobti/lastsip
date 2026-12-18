import { Redirect, router, useLocalSearchParams } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { STEP_COMPONENTS } from '@/screens/lesson';
import { DAYS, SKIPPABLE } from '@/screens/lesson/steps';
import type { ProgramDay } from '@/logic/program';

/** A skipped lesson exercise, opened from the lesson list ("Skipped. Do it later."). */
export default function SkippedExercise() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const found = (Object.entries(DAYS) as unknown as [string, (typeof DAYS)[ProgramDay]][])
    .flatMap(([d, steps]) => steps.map((step) => ({ day: Number(d) as ProgramDay, step })))
    .find((x) => x.step.id === id && SKIPPABLE.includes(x.step.kind));
  if (!found) return <Redirect href="/" />;
  const Step = STEP_COMPONENTS[found.step.kind];
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar mode="close" onLeave={back} />}>
      <Step day={found.day} step={found.step} onNext={back} onExit={back} />
    </Screen>
  );
}
