/**
 * Haptics, one per user action and always paired with a visual change
 * (expo-animation skill). Silent where the platform has none.
 */
import * as Haptics from 'expo-haptics';

const safe = (p: Promise<unknown>) => void p.catch(() => undefined);
const native = process.env.EXPO_OS === 'ios' || process.env.EXPO_OS === 'android';

export const haptics = {
  /** A choice or toggle changed. */
  select: () => native && safe(Haptics.selectionAsync()),
  /** A primary button committed. */
  tap: () => native && safe(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  /** A day, a promise or a badge was completed. */
  success: () => native && safe(Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  /** A destructive or emergency action. */
  heavy: () => native && safe(Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
};
