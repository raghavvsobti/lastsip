import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import AgeCheck from '@/app/age';
import Consent from '@/app/consent';
import { day0 } from '@/content';
import { setAuthForTest } from '@/services/auth';

import { hasPassedAgeCheck } from './age-gate';
import { resetState } from './index';
import { storage } from './storage';

jest.mock('expo-router', () => ({ router: { replace: jest.fn() }, Redirect: () => null }));

jest.mock('@react-native-community/datetimepicker', () => {
  const React = jest.requireActual('react');
  const { View } = jest.requireActual('react-native');
  return function MockPicker(props: object) {
    return React.createElement(View, { ...props, testID: 'native-picker' });
  };
});

beforeEach(() => {
  setAuthForTest({ status: 'signedOut', user: null, skipped: false });
  resetState();
  jest.clearAllMocks();
});

async function submitAge(age: number) {
  await render(<AgeCheck />);
  await fireEvent.press(screen.getByText('DD / MM / YYYY'));
  const date = new Date(new Date().getFullYear() - age, 0, 1);
  await fireEvent(screen.getByTestId('native-picker'), 'change', { type: 'set' }, date);
  if (process.env.EXPO_OS === 'ios') await fireEvent.press(screen.getByRole('button', { name: day0.auditC.button, disabled: false }));
  await fireEvent.press(screen.getByText(day0.ageCheck.button));
}

it('blocks a direct link to consent without an age check', async () => {
  await render(<Consent />);
  expect(screen.queryByText(day0.dataConsent.title)).toBeNull();
});

it('does not navigate or persist data for minors', async () => {
  await submitAge(17);
  expect(screen.getByText(day0.ageCheck.underAgeReply)).toBeTruthy();
  expect(router.replace).not.toHaveBeenCalled();
  expect(hasPassedAgeCheck()).toBe(false);
  expect(storage.load()).toBeNull();
});

it('unlocks consent in memory only and forgets the pass after deletion', async () => {
  await submitAge(18);
  // Order: age check, sign-in, consent.
  expect(router.replace).toHaveBeenCalledWith('/auth');
  await render(<Consent />);
  expect(screen.queryByText(day0.dataConsent.title)).toBeNull();
  setAuthForTest({ status: 'signedIn', user: { id: 'u1', email: 'a@b.c', name: null } });
  await render(<Consent />);
  expect(screen.getByText(day0.dataConsent.title)).toBeTruthy();
  expect(storage.load()).toBeNull();
  resetState();
  expect(hasPassedAgeCheck()).toBe(false);
});
