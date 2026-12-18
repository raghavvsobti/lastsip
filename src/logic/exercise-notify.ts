/**
 * Local notifications from the exercises (content/exercises_v2.md): the Day 2 "One hour in"
 * reminder, the day-before event reminders and the wave-slot push on Day 7 and Day 8
 * nights. Pure; merged into the plan in src/services/notifications.ts.
 */
import { fill } from './copy';
import type { PlannedNotification } from './notify-plan';
import { atClock, parseClock } from './time';

export interface ExerciseNotifyInput {
  now: number;
  privateNotifications: boolean;
  drinkingTime?: string;
  /** Day 2 done time, and "Remind me in the evening" tapped. Never for the pregnancy flags. */
  day2DoneAt?: number;
  remindEvening?: boolean;
  pregnant: boolean;
  beliefWord: string;
  day7DoneAt?: number;
  waveSlot?: { time: string; activity: string };
  events: readonly { id: string; type: string; date: string; outcome: string | null; firstId?: string }[];
  /** O9 firsts: "Tomorrow is your first [first] free." for events that belong to a first. */
  firsts?: readonly { id: string; label: string }[];
  texts: { oneHour: string; oneHourPrivate: string; event: string; eventPrivate: string; wave: string; wavePrivate: string; first?: string; firstPrivate?: string };
}

const EVENT_REMINDER_MINUTES = 18 * 60;

export function planExerciseNotifications(input: ExerciseNotifyInput): PlannedNotification[] {
  const out: PlannedNotification[] = [];
  const add = (id: string, at: number, full: string, priv: string, route: string) => {
    if (at <= input.now) return;
    out.push({ id, at, full, body: input.privateNotifications ? priv : full, route });
  };
  const drink = parseClock(input.drinkingTime);

  // "One hour in": the usual drinking time plus 1 hour, on the evening Day 2 is done.
  if (input.remindEvening && !input.pregnant && input.day2DoneAt !== undefined && drink !== null) {
    let at = atClock(input.day2DoneAt, drink + 60);
    if (at < input.day2DoneAt) at = atClock(input.day2DoneAt, drink + 60, 1);
    add('one-hour', at, fill(input.texts.oneHour, { 'belief word': input.beliefWord }), input.texts.oneHourPrivate, '/one-hour');
  }

  // The day before each event, with the plan ready.
  for (const e of input.events) {
    if (e.outcome !== null || e.type === 'anniversary') continue;
    const [y, m, d] = e.date.split('-').map(Number);
    if (!y || !m || !d) continue;
    const at = atClock(new Date(y, m - 1, d).getTime(), EVENT_REMINDER_MINUTES, -1);
    const first = e.firstId ? input.firsts?.find((f) => f.id === e.firstId) : undefined;
    if (first && input.texts.first) {
      add(`first-${e.id}`, at, fill(input.texts.first, { first: first.label.replace(/^First /, '').toLowerCase() }), input.texts.firstPrivate ?? input.texts.eventPrivate, '/');
      continue;
    }
    add(`event-${e.id}`, at, fill(input.texts.event, { event: e.type }), input.texts.eventPrivate, `/ongoing/event-planner?item=${e.id}`);
  }

  // The wave slot on Day 7 and Day 8 nights.
  const wave = parseClock(input.waveSlot?.time);
  if (input.day7DoneAt !== undefined && input.waveSlot && wave !== null) {
    for (const offset of [0, 1]) {
      add(`wave-${offset}`, atClock(input.day7DoneAt, wave, offset), fill(input.texts.wave, { activity: input.waveSlot.activity }), input.texts.wavePrivate, '/evening-plan');
    }
  }
  return out;
}
