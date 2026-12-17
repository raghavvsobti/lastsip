import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { SayNo } from '@/screens/lesson/day-steps';
import { DAYS } from '@/screens/lesson/steps';

/** "My no line", Change: the 5.2 practice. */
export default function NoLine() {
  const step = DAYS[5].find((s) => s.kind === 'sayNo')!;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar />}>
      <SayNo day={5} step={step} onNext={back} onExit={back} />
    </Screen>
  );
}
