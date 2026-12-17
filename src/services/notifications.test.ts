import * as Notifications from 'expo-notifications';

import { initialState } from '@/store/state';

import { cancelAll, reschedule } from './notifications';

it('deletion invalidates a plan waiting on native permission', async () => {
  const state = initialState();
  state.program.completedAt[0] = Date.now();
  jest.mocked(Notifications.getPermissionsAsync).mockResolvedValueOnce({ granted: true } as Notifications.NotificationPermissionsStatus);
  await Promise.all([reschedule(state), cancelAll()]);
  expect(Notifications.scheduleNotificationAsync).not.toHaveBeenCalled();
  expect(Notifications.cancelAllScheduledNotificationsAsync).toHaveBeenCalledTimes(1);
  expect(Notifications.dismissAllNotificationsAsync).toHaveBeenCalledTimes(1);
});

it('deletion runs after a native write in flight and stops subsequent writes', async () => {
  const state = initialState();
  state.program.completedAt[0] = Date.now();
  jest.mocked(Notifications.getPermissionsAsync).mockResolvedValueOnce({ granted: true } as Notifications.NotificationPermissionsStatus);
  const writes: string[] = [];
  let deletion: Promise<void> | undefined;
  jest.mocked(Notifications.cancelAllScheduledNotificationsAsync).mockImplementation(async () => { writes.push('clear'); });
  jest.mocked(Notifications.scheduleNotificationAsync).mockImplementationOnce(async () => {
    deletion = cancelAll();
    await Promise.resolve();
    writes.push('scheduled');
    return 'id';
  });
  await reschedule(state);
  await deletion;
  expect(writes).toEqual(['clear', 'scheduled', 'clear']);
  expect(Notifications.scheduleNotificationAsync).toHaveBeenCalledTimes(1);
});
