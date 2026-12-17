import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { NumbersForm } from '@/screens/lesson/day0-steps';
import { DAYS } from '@/screens/lesson/steps';

/** Edit from Profile (or the Emergency screen), reusing the Day 0 screen. */
export default function EditNumbersForm() {
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar />}>
      <NumbersForm day={0} step={DAYS[0][0]} onNext={back} onExit={back} />
    </Screen>
  );
}
