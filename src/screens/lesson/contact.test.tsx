import { fireEvent, render, screen } from '@testing-library/react-native';
import { Contact } from 'expo-contacts';

import { day0 } from '@/content';
import { getState, resetState } from '@/store';

import { ContactForm } from './day0-steps';
import { DAYS } from './steps';

const copy = day0.emergencyContact;
const picker = jest.mocked(Contact.presentPicker);

beforeEach(() => resetState());

async function chooseContact() {
  await render(<ContactForm day={0} step={DAYS[0][6]} onNext={jest.fn()} onExit={jest.fn()} />);
  await fireEvent.press(screen.getByText(copy.buttons.contacts));
}

it('uses the selected contact but only persists it after Save', async () => {
  picker.mockResolvedValueOnce({
    getFullName: async () => 'Sam',
    getPhones: async () => [{ number: '5551234' }],
  } as Contact);
  await chooseContact();
  expect(await screen.findByDisplayValue('Sam')).toBeTruthy();
  expect(screen.getByDisplayValue('5551234')).toBeTruthy();
  expect(getState().contact).toBeUndefined();
  await fireEvent.press(screen.getByText(copy.buttons.save));
  expect(getState().contact).toEqual({ name: 'Sam', phone: '5551234' });
});

it('allows manual entry when the contact picker rejects', async () => {
  picker.mockRejectedValueOnce(new Error('Denied'));
  await chooseContact();
  await fireEvent.changeText(screen.getByLabelText(copy.fields.name), 'Kai');
  await fireEvent.changeText(screen.getByLabelText(copy.fields.phone), '5551234');
  await fireEvent.press(screen.getByText(copy.buttons.save));
  expect(getState().contact).toEqual({ name: 'Kai', phone: '5551234' });
});
