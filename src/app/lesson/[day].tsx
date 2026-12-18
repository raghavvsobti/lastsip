import { Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { courseFinished } from '@/logic/course';
import { PROGRAM_DAYS } from '@/logic/program';
import { LessonRunner } from '@/screens/lesson';
import { getState } from '@/store';

export default function LessonRoute() {
  const { day } = useLocalSearchParams<{ day: string }>();
  const n = PROGRAM_DAYS.find((d) => String(d) === day);
  // After Day 7 the course is not visible. Decided once on entry, so finishing Day 7 inside the
  // lesson (Tonight) is not cut short; a slip redo clears Day 7, so it still opens.
  const [closed] = useState(() => courseFinished(getState().program));
  if (n === undefined || closed) return <Redirect href="/" />;
  return <LessonRunner key={n} day={n} />;
}
