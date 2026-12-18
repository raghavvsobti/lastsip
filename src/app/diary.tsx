import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { useNow } from '@/hooks/use-now';
import { Diary } from '@/screens/lesson/diary-step';
import { DAYS } from '@/screens/lesson/steps';
import { useApp } from '@/store';
import { derive } from '@/store/derived';

/** Home card "Log last night. 1 minute." opens the same drink diary as the lessons. */
export default function DiaryScreen() {
  const now = useNow();
  const day = useApp((s) => derive(s, now).current ?? 7);
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const step = DAYS[day === 0 ? 1 : day].find((s) => s.kind === 'diary')!;
  return (
    <Screen stepLayout topBar={<TopBar mode="close" onLeave={back} />}>
      <Diary day={day === 0 ? 1 : day} step={step} onNext={back} onExit={back} standalone />
    </Screen>
  );
}
