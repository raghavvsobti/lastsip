import { Redirect, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { courseRouteOpen } from '@/logic/course';
import { PROGRAM_DAYS } from '@/logic/program';
import { LessonRunner } from '@/screens/lesson';
import { getState } from '@/store';

export default function LessonRoute() {
  const { day } = useLocalSearchParams<{ day: string }>();
  const n = PROGRAM_DAYS.find((d) => String(d) === day);
  // After Day 7 the course is gone for good. Only Days 6 and 7 open, and only during a slip redo.
  // Decided once on entry, so finishing Day 7 inside the lesson (Tonight) is not cut short.
  const [closed] = useState(() => n === undefined || !courseRouteOpen(getState().program, n, getState().slipRedo));
  if (n === undefined || closed) return <Redirect href="/" />;
  return <LessonRunner key={n} day={n} />;
}
