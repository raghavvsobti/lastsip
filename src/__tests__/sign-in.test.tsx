import { fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import SignIn from '@/app/auth';
import { pending } from '@/content/app-strings';
import { setAuthForTest } from '@/services/auth';
import { passAgeCheck, resetAgeCheck } from '@/store/age-gate';
import { resetState } from '@/store';

jest.mock('@/config/env', () => ({ env: { supabaseUrl: '', supabaseAnonKey: '', googleWebClientId: '', googleIosClientId: '', privacyUrl: 'https://example.com/privacy', termsUrl: '', devTools: false, smokeSeed: false } }));
const mockEnv = (jest.requireMock('@/config/env') as { env: Record<string, unknown> }).env;
const mockSignIn = jest.fn();
jest.mock('@/services/auth', () => {
  const actual = jest.requireActual('@/services/auth');
  return { ...actual, signInWithGoogle: (...a: unknown[]) => mockSignIn(...a) };
});
jest.mock('expo-router', () => ({ router: { replace: jest.fn() }, Redirect: ({ href }: { href: string }) => { const { Text } = jest.requireActual('react-native'); return <Text>{`redirect:${href}`}</Text>; } }));

const A = pending.auth;

beforeEach(() => {
  jest.clearAllMocks();
  resetState();
  resetAgeCheck();
  passAgeCheck();
  Object.assign(mockEnv, { supabaseUrl: '', supabaseAnonKey: '', devTools: false });
  setAuthForTest({ status: 'signedOut', user: null, skipped: false });
});

it('sends someone without an age check back to the age check', async () => {
  resetAgeCheck();
  await render(<SignIn />);
  expect(screen.getByText('redirect:/age')).toBeTruthy();
});

it('shows one Google button, the privacy line and the links when set up', async () => {
  Object.assign(mockEnv, { supabaseUrl: 'https://x.supabase.co', supabaseAnonKey: 'key' });
  await render(<SignIn />);
  expect(screen.getByText(A.title)).toBeTruthy();
  expect(screen.getByText(A.button)).toBeTruthy();
  expect(screen.getByText(A.privacy)).toBeTruthy();
  expect(screen.getByText(A.privacyLink)).toBeTruthy();
  expect(screen.queryByText(A.termsLink)).toBeNull();
  expect(screen.queryByText(A.continueWithout)).toBeNull();
});

it('shows a plain error and a retry button when sign-in fails', async () => {
  Object.assign(mockEnv, { supabaseUrl: 'https://x.supabase.co', supabaseAnonKey: 'key' });
  mockSignIn.mockResolvedValueOnce({ ok: false, reason: 'network' });
  await render(<SignIn />);
  await fireEvent.press(screen.getByText(A.button));
  expect(await screen.findByText(A.errors.network)).toBeTruthy();
  expect(screen.getByText(A.retry)).toBeTruthy();
});

it('a production build with no setup says so and offers no way in', async () => {
  await render(<SignIn />);
  expect(screen.getByText(A.notSetUp)).toBeTruthy();
  expect(screen.queryByText(A.button)).toBeNull();
  expect(screen.queryByText(A.continueWithout)).toBeNull();
});

it('a test build with no setup offers "Continue without account"', async () => {
  Object.assign(mockEnv, { devTools: true });
  await render(<SignIn />);
  expect(screen.getByText(A.notSetUp)).toBeTruthy();
  await fireEvent.press(screen.getByText(A.continueWithout));
  expect(router.replace).toHaveBeenCalledWith('/consent');
});

it('moves on to consent after sign-in', async () => {
  Object.assign(mockEnv, { supabaseUrl: 'https://x.supabase.co', supabaseAnonKey: 'key' });
  setAuthForTest({ status: 'signedIn', user: { id: 'u', email: 'a@b.c', name: null } });
  await render(<SignIn />);
  expect(router.replace).toHaveBeenCalledWith('/consent');
});
