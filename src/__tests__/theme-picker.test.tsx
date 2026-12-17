import { fireEvent, render, screen } from '@testing-library/react-native';

import ProfileTab from '@/app/(tabs)/profile';
import AgeCheck from '@/app/age';
import { day0, days } from '@/content';
import { pending } from '@/content/app-strings';
import { getState, resetState, setState } from '@/store';
import { hasPassedAgeCheck } from '@/store/age-gate';
import { storage } from '@/store/storage';
import { themes } from '@/theme';

jest.mock('expo-router', () => ({ router: { push: jest.fn(), replace: jest.fn() } }));

const copy = pending.theme;
const trigger = () => screen.getByRole('button', { name: copy.label });

beforeEach(() => resetState());

it('previews a theme before consent without storing data or bypassing the age check', async () => {
  await render(<AgeCheck />);
  await fireEvent.press(trigger());
  await fireEvent.press(screen.getByRole('radio', { name: copy.names.pulse }));
  await fireEvent.press(screen.getByRole('button', { name: days.VIDEO_DONE }));
  expect(trigger().props.accessibilityValue.text).toBe(copy.names.pulse);
  expect(storage.load()).toBeNull();
  expect(hasPassedAgeCheck()).toBe(false);
  expect(screen.getByRole('button', { name: day0.ageCheck.button })).toBeDisabled();
});

it('offers all six designs in Profile, applies each immediately and preserves progress', async () => {
  const program = { completedAt: { 0: Date.now() }, stepReached: {} };
  setState({ consentAt: Date.now(), program });
  await render(<ProfileTab />);
  await fireEvent.press(trigger());
  expect(screen.getAllByRole('radio')).toHaveLength(6);
  expect(Object.keys(themes).sort()).toEqual(Object.keys(copy.names).sort());
  for (const name of Object.values(copy.names)) {
    await fireEvent.press(screen.getByRole('radio', { name }));
    expect(screen.getByRole('radio', { checked: true, name })).toBeTruthy();
    expect(screen.getAllByRole('radio', { checked: true })).toHaveLength(1);
  }
  await fireEvent.press(screen.getByRole('button', { name: days.VIDEO_DONE }));
  expect(screen.queryByRole('radio')).toBeNull();
  expect(trigger().props.accessibilityValue.text).toBe(copy.names.grove);
  expect(getState().program).toEqual(program);
});

it('can pin the current automatic theme without selecting another first', async () => {
  setState({ consentAt: Date.now() });
  await render(<ProfileTab />);
  await fireEvent.press(trigger());
  await fireEvent.press(screen.getByRole('radio', { checked: true }));
  expect(getState().themeId).toBe('harbour');
});
