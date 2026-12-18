import { router, useLocalSearchParams } from 'expo-router';
import { useEffect } from 'react';

import { Screen, TopBar } from '@/components/screen';
import { DoctorCard, type DoctorTop } from '@/screens/exercises/day6-7';
import { exercise } from '@/store/actions';

const TOPS: DoctorTop[] = ['profile', 'day7', 'sleep', 'enjoy', 'lookBack', 'worry'];

/** "When to see a doctor": Profile, and the ongoing doctor rules with their own top line. */
export default function DoctorCardScreen() {
  const { top: raw } = useLocalSearchParams<{ top?: string }>();
  const top = TOPS.find((t) => t === raw) ?? 'profile';
  useEffect(() => {
    if (top === 'profile') exercise.doctorCard({ seenProfile: true });
  }, [top]);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar onLeave={back} />}>
      <DoctorCard top={top} onDone={back} />
    </Screen>
  );
}
