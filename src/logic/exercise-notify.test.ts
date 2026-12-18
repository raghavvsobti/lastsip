import { planExerciseNotifications, type ExerciseNotifyInput } from './exercise-notify';
import { HOUR } from './time';

const texts = { oneHour: 'One hour in. How [belief word] do you feel, from 0 to 10?', oneHourPrivate: 'You have a new message.', event: 'Tomorrow: [event]. Your plan is ready. Tap to look at it.', eventPrivate: 'You have a reminder. Tap to see.', wave: 'Your hard hour is here. Your plan: [activity].', wavePrivate: 'You have a new message.' };
const day = new Date(2026, 2, 10, 10).getTime();
const base: ExerciseNotifyInput = { now: day, privateNotifications: false, drinkingTime: '19:00', pregnant: false, beliefWord: 'relaxed', events: [], texts };

it('reminds one hour after the usual drinking time on the Day 2 evening', () => {
  const [n] = planExerciseNotifications({ ...base, day2DoneAt: day, remindEvening: true });
  expect(n.at).toBe(new Date(2026, 2, 10, 20).getTime());
  expect(n.full).toBe('One hour in. How relaxed do you feel, from 0 to 10?');
  expect(n.route).toBe('/one-hour');
});

it('never sends "One hour in" to the pregnancy flags or without the tap', () => {
  expect(planExerciseNotifications({ ...base, day2DoneAt: day, remindEvening: true, pregnant: true })).toEqual([]);
  expect(planExerciseNotifications({ ...base, day2DoneAt: day })).toEqual([]);
});

it('reminds the day before an event, privately when private notifications are on', () => {
  const list = planExerciseNotifications({ ...base, privateNotifications: true, events: [{ id: 'e1', type: 'A wedding', date: '2026-03-14', outcome: null }, { id: 'e2', type: 'x', date: '2026-03-14', outcome: 'plan' }] });
  expect(list).toHaveLength(1);
  expect(list[0]).toMatchObject({ at: new Date(2026, 2, 13, 18).getTime(), body: texts.eventPrivate, full: 'Tomorrow: A wedding. Your plan is ready. Tap to look at it.', route: '/ongoing/event-planner?item=e1' });
});

it('sends the wave-slot push on Day 7 and Day 8 nights', () => {
  const list = planExerciseNotifications({ ...base, day7DoneAt: day, waveSlot: { time: '19:00', activity: 'Go for a walk' } });
  expect(list.map((n) => n.at)).toEqual([day + 9 * HOUR, day + 33 * HOUR]);
  expect(list[0].full).toBe('Your hard hour is here. Your plan: Go for a walk.');
});
