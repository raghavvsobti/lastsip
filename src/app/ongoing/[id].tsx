import { Redirect, router, useLocalSearchParams } from 'expo-router';

import { Screen, TopBar } from '@/components/screen';
import { ONGOING_SCREENS } from '@/screens/ongoing';

/** The 8 ongoing exercises and their follow-up screens (morning log, reviews). */
export default function Ongoing() {
  const { id, item } = useLocalSearchParams<{ id: string; item?: string }>();
  const Body = ONGOING_SCREENS[id ?? ''];
  if (!Body) return <Redirect href="/" />;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Screen stepLayout topBar={<TopBar mode="close" onLeave={back} />}>
      <Body key={`${id}-${item ?? ''}`} onDone={back} itemId={item} />
    </Screen>
  );
}
