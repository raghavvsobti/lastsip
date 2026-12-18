import { router } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { FirstWeeksCards } from '@/screens/lesson/v3-steps';

/** Tools: The first few weeks, honestly. The same cards as the Day 2 to 6 lesson step. */
export default function ToolsCards() {
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar onLeave={back} />}>
      <FirstWeeksCards onDone={back} />
    </Screen>
  );
}
