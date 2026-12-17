import { Redirect, useLocalSearchParams } from 'expo-router';

import { PROGRAM_DAYS } from '@/logic/program';
import { LessonRunner } from '@/screens/lesson';

export default function LessonRoute() {
  const { day } = useLocalSearchParams<{ day: string }>();
  const n = PROGRAM_DAYS.find((d) => String(d) === day);
  if (n === undefined) return <Redirect href="/" />;
  return <LessonRunner key={n} day={n} />;
}
