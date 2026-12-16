import { Alert, Linking } from 'react-native';

import { pending } from '@/content/app-strings';
import { fill } from '@/logic/copy';

/** Opens the phone dialer with `number`. Falls back to telling the user the number. */
export async function call(number: string) {
  const url = `tel:${number.replace(/[^\d+*#]/g, '')}`;
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(number, fill(pending.calls.noDialer, { number }));
  }
}
