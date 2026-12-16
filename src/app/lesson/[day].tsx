import { Redirect, useLocalSearchParams } from 'expo-router';

import { PROGRAM_DAYS, type ProgramDay } from '@/logic/program';
import { LessonRunner } from '@/screens/lesson';

export default function LessonRoute() {
  const { day } = useLocalSearchParams<{ day: string }>();
  const n = Number(day) as ProgramDay;
  if (!PROGRAM_DAYS.includes(n)) return <Redirect href="/" />;
  return <LessonRunner key={n} day={n} />;
}
