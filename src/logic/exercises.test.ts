import {
  beliefFromOption,
  day7DateAt,
  diaryDrinks,
  eveningSlots,
  lookBackNeedsDoctor,
  lookBackWeek,
  lowEnjoymentTwoWeeks,
  mentionsSelfHarm,
  morningTestReply,
  mostCommon,
  mostLinesBetter,
  moveItem,
  myPlanFromEvening,
  nextSlot,
  nightsByDate,
  orderByStrength,
  poorSleepTwoWeeks,
  programDayNumber,
  showsDiaryCard,
  showsDiaryLine,
  showsPlan24Card,
  showsTaskCheck,
  shiftDate,
  sleepNight,
  sleepFromRested,
  sleepResult,
  sleepRuleOutcome,
  taskVariant,
  thisWeekExercise,
  threeBadInRow,
  topByScore,
  topGain,
  topOption,
  topThree,
  unlockedOngoing,
  urgeSurfReply,
  wavesRidden,
  weekNumber,
  yesterdaysTask,
} from './exercises';
import { DAY } from './time';

describe('tasks', () => {
  it('asks about the previous day task on Days 1 to 8', () => {
    expect(yesterdaysTask(0)).toBeNull();
    expect(yesterdaysTask(1)).toEqual({ day: 0, id: 'count_tonight' });
    expect(yesterdaysTask(2)?.id).toBe('wait_10');
    expect(yesterdaysTask(7)?.id).toBe('set_up_tomorrow');
    expect(yesterdaysTask(8)).toEqual({ day: 7, id: 'first_24h' });
    expect(yesterdaysTask(9)).toBeNull();
  });
  it('skips the check-in on redo days and hides Day 3 for the pregnancy flags', () => {
    expect(showsTaskCheck(1, {})).toBe(true);
    expect(showsTaskCheck(0, {})).toBe(false);
    expect(showsTaskCheck(6, { redo: true })).toBe(false);
    expect(showsTaskCheck(7, { redo: true })).toBe(false);
    expect(showsTaskCheck(5, { redo: true })).toBe(true);
    expect(showsTaskCheck(3, { pregnancy: 'pregnant_stop_now' })).toBe(false);
    expect(showsTaskCheck(3, { pregnancy: 'pregnant_dependent' })).toBe(false);
    expect(showsTaskCheck(3, { pregnancy: 'none' })).toBe(true);
  });
  it('swaps the 0.4b line for the pregnancy line', () => {
    expect(taskVariant({ pregnancy: 'none', doctorRoute: false, hasPregnantText: true, hasExtra: true })).toEqual({ pregnantText: false, line: null });
    expect(taskVariant({ pregnancy: 'none', doctorRoute: true, hasPregnantText: true, hasExtra: true })).toEqual({ pregnantText: false, line: 'extra04b' });
    expect(taskVariant({ pregnancy: 'none', doctorRoute: true, hasPregnantText: false, hasExtra: false }).line).toBeNull();
    expect(taskVariant({ pregnancy: 'pregnant_stop_now', doctorRoute: true, hasPregnantText: true, hasExtra: true })).toEqual({ pregnantText: true, line: 'pregnant_stop_now' });
    expect(taskVariant({ pregnancy: 'pregnant_dependent', doctorRoute: true, hasPregnantText: false, hasExtra: true })).toEqual({ pregnantText: false, line: 'pregnant_dependent' });
  });
});

describe('trigger map', () => {
  it('orders by strength, keeps ties in order, and moves items', () => {
    const list = [{ label: 'a', strength: 3 }, { label: 'b', strength: 8 }, { label: 'c', strength: 3 }];
    expect(orderByStrength(list).map((t) => t.label)).toEqual(['b', 'a', 'c']);
    expect(moveItem(['a', 'b', 'c'], 2, 0)).toEqual(['c', 'a', 'b']);
    expect(moveItem(['a', 'b', 'c'], 0, 9)).toEqual(['b', 'c', 'a']);
    expect(moveItem(['a'], 5, 0)).toEqual(['a']);
    expect(topThree([{ rank: 3 }, { rank: 1 }, { rank: 4 }, { rank: 2 }]).map((x) => x.rank)).toEqual([1, 2, 3]);
  });
});

describe('next-morning test', () => {
  it('maps options and None of these to relax', () => {
    expect(beliefFromOption(1)).toBe('sleep');
    expect(beliefFromOption(5)).toBe('relax');
  });
  it('picks the reply', () => {
    expect(morningTestReply('yes', { drank: false })).toBe('didNotDrink');
    expect(morningTestReply('yes', { drank: true, actual1h: 7, actualMorning: 3 })).toBe('yesLower');
    expect(morningTestReply('yes', { drank: true, actual1h: 3, actualMorning: 5 })).toBe('yes');
    expect(morningTestReply('yes', { drank: true, actual1h: null, actualMorning: 5 })).toBe('yes');
    expect(morningTestReply('partly', { drank: true })).toBe('partly');
    expect(morningTestReply('not_yet', { drank: true })).toBe('notYet');
  });
  it('uses the text, or the first chip, as the top gain', () => {
    expect(topGain(['Clear mornings'], ' My kids ')).toBe('My kids');
    expect(topGain(['Clear mornings', 'More time'], '')).toBe('Clear mornings');
    // 2.2d: the written answer, else the heaviest chip, else the first ticked (first of equal weights wins).
    expect(topGain(['Clear mornings', 'More time', 'More money'], '', { 'Clear mornings': 1, 'More time': 3, 'More money': 3 })).toBe('More time');
    expect(topGain(['Clear mornings', 'More time'], 'My kids', { 'More time': 3 })).toBe('My kids');
    expect(topGain([], '', {})).toBe('');
    expect(topGain([], '')).toBe('');
  });
  it('dates Day 7', () => {
    expect(day7DateAt({ now: 1000 })).toBe(1000 + 4 * DAY);
    expect(day7DateAt({ now: 1000, day6DoneAt: 50 })).toBe(50 + DAY / 2);
  });
});

describe('evening planner', () => {
  it('runs hourly from an hour before drinking time to bed, past midnight too', () => {
    expect(eveningSlots('19:00', '23:00')).toEqual([
      { time: '18:00', isWave: false },
      { time: '19:00', isWave: true },
      { time: '20:00', isWave: false },
      { time: '21:00', isWave: false },
      { time: '22:00', isWave: false },
      { time: '23:00', isWave: false },
    ]);
    expect(eveningSlots('22:00', '00:30').map((s) => s.time)).toEqual(['21:00', '22:00', '23:00', '00:00']);
    expect(eveningSlots('bad', 'bad').length).toBe(6);
  });
  it('finds my plan and the next slot', () => {
    const slots = [{ time: '18:00', activity: 'Read', isWave: false }, { time: '19:00', activity: 'Walk', isWave: true }, { time: '20:00', activity: '', isWave: false }];
    expect(myPlanFromEvening({ slots })).toBe('Walk');
    expect(myPlanFromEvening(undefined)).toBeUndefined();
    expect(nextSlot(slots, 18 * 60 + 30)?.activity).toBe('Walk');
    expect(nextSlot(slots, 23 * 60)?.activity).toBe('Walk');
  });
  it('shows the 24-hour plan card for 24 hours', () => {
    expect(showsPlan24Card(undefined, 5)).toBe(false);
    expect(showsPlan24Card(0, DAY - 1)).toBe(true);
    expect(showsPlan24Card(0, DAY)).toBe(false);
  });
});

describe('sleep rules', () => {
  const today = '2026-03-14';
  it('counts a rested score of 3 or lower, or a "Badly" check-in, as a bad night', () => {
    const nights = nightsByDate(
      [{ date: '2026-03-12', sleep: 'badly' }, { date: '2026-03-13', sleep: 'well' }],
      [{ date: '2026-03-13', rested: 3 }, { date: today, rested: 2 }],
    );
    expect(threeBadInRow(nights, today)).toBe(true);
    expect(threeBadInRow(nightsByDate([], [{ date: today, rested: 4 }]), today)).toBe(false);
  });
  it('sends to a doctor after 10 bad nights in the last 14', () => {
    const log = Array.from({ length: 14 }, (_, i) => ({ date: shiftDate(today, -i), rested: i < 10 ? 1 : 8 }));
    expect(poorSleepTwoWeeks(nightsByDate([], log), today)).toBe(true);
    const fewer = log.map((l, i) => (i === 0 ? { ...l, rested: 9 } : l));
    expect(poorSleepTwoWeeks(nightsByDate([], fewer), today)).toBe(false);
  });
  it('shows the doctor message before the tips, at most once every 14 days', () => {
    const log = Array.from({ length: 14 }, (_, i) => ({ date: shiftDate(today, -i), rested: 1 }));
    const nights = nightsByDate([], log);
    expect(sleepRuleOutcome(nights, today, { now: 100 * DAY })).toBe('doctor');
    expect(sleepRuleOutcome(nights, today, { now: 100 * DAY, doctorAt: 95 * DAY })).toBe('tips');
    expect(sleepRuleOutcome(nights, today, { now: 100 * DAY, doctorAt: 80 * DAY })).toBe('doctor');
    expect(sleepRuleOutcome(nightsByDate([], [{ date: today, rested: 1 }]), today, { now: 0 })).toBeNull();
    expect(sleepFromRested(3)).toBe('badly');
    expect(sleepFromRested(5)).toBe('ok');
    expect(sleepFromRested(7)).toBe('well');
  });
  it('compares the first and last three nights', () => {
    const up = Array.from({ length: 14 }, (_, i) => ({ night: i + 1, rested: i < 3 ? 2 : 6 }));
    expect(sleepResult(up)).toEqual({ first: 2, last: 6, up: true });
    expect(sleepResult(up.map((n) => ({ ...n, rested: 4 })))?.up).toBe(false);
    expect(sleepResult(up.slice(0, 5))).toBeNull();
  });
  it('numbers the nights 1 to 14', () => {
    expect(sleepNight('2026-03-01', '2026-03-01')).toBe(1);
    expect(sleepNight('2026-03-01', '2026-03-05')).toBe(5);
    expect(sleepNight('2026-03-01', '2026-04-01')).toBe(14);
  });
});

describe('ongoing exercises', () => {
  const day7 = new Date(2026, 0, 10, 21).getTime();
  const at = (programDay: number) => new Date(2026, 0, 10 + programDay - 7, 9).getTime();
  it('counts program days and weeks from Day 7', () => {
    expect(programDayNumber(day7, day7)).toBe(7);
    expect(programDayNumber(day7, at(8))).toBe(8);
    expect(weekNumber(8)).toBe(2);
    expect(weekNumber(22)).toBe(4);
  });
  it('opens exercises on their week and keeps them open', () => {
    const base = { day7DoneAt: day7, slipsAt: [], sleepResetStarted: false };
    expect(unlockedOngoing({ ...base, now: at(8) })).toEqual(['urge-surf']);
    expect(unlockedOngoing({ ...base, now: at(11) })).toEqual(['urge-surf', 'sleep-reset']);
    expect(unlockedOngoing({ ...base, now: at(22) })).toEqual(['urge-surf', 'sleep-reset', 'thought-check', 'good-things', 'look-back']);
    expect(unlockedOngoing({ ...base, now: at(60) })).toHaveLength(8);
    expect(unlockedOngoing({ ...base, now: at(8), slipsAt: [at(8)] })).toContain('decision-chain');
    expect(unlockedOngoing({ ...base, now: at(8), sleepResetStarted: true })).toContain('sleep-reset');
    expect(unlockedOngoing({ ...base, day7DoneAt: undefined, now: at(8) })).toEqual([]);
    expect(unlockedOngoing({ ...base, day7DoneAt: undefined, now: at(8), sleepResetStarted: true })).toEqual(['sleep-reset']);
  });
  it('picks this week: a recent slip first, then the look back, then the newest', () => {
    const base = { day7DoneAt: day7, slipsAt: [] as number[], sleepResetStarted: false, lookBackWeeksDone: [] as number[] };
    expect(thisWeekExercise({ ...base, now: at(8) })).toBe('urge-surf');
    expect(thisWeekExercise({ ...base, now: at(15) })).toBe('thought-check');
    expect(thisWeekExercise({ ...base, now: at(22) })).toBe('look-back');
    expect(thisWeekExercise({ ...base, now: at(22), lookBackWeeksDone: [4] })).toBe('good-things');
    expect(thisWeekExercise({ ...base, now: at(16), slipsAt: [at(14)] })).toBe('decision-chain');
    expect(thisWeekExercise({ ...base, now: at(30), slipsAt: [at(14)] })).toBe('event-planner');
    expect(thisWeekExercise({ ...base, now: at(100) })).toBeNull();
    expect(thisWeekExercise({ ...base, day7DoneAt: undefined, now: at(8) })).toBeNull();
    expect(lookBackWeek(23)).toBe(4);
    expect(lookBackWeek(57)).toBe(8);
    expect(lookBackWeek(10)).toBe(4);
  });
});

describe('ongoing rules', () => {
  it('urge surfing: talk at 8+ on the second try, else lower or same', () => {
    expect(urgeSurfReply(7, 3, false)).toBe('lower');
    expect(urgeSurfReply(7, 7, false)).toBe('same');
    expect(urgeSurfReply(7, 9, false)).toBe('same');
    expect(urgeSurfReply(7, 8, true)).toBe('talk');
    expect(urgeSurfReply(9, 5, true)).toBe('lower');
    expect(wavesRidden([{ before: 5, after: 2 }, { before: 5, after: 5 }])).toBe(1);
  });
  it('good things: low enjoyment for two weeks', () => {
    const now = 100 * DAY;
    expect(lowEnjoymentTwoWeeks([{ at: now - 10 * DAY, enjoy: 1 }, { at: now - 2 * DAY, enjoy: 2 }], now)).toBe(true);
    expect(lowEnjoymentTwoWeeks([{ at: now - 2 * DAY, enjoy: 1 }], now)).toBe(false);
    expect(lowEnjoymentTwoWeeks([{ at: now - 10 * DAY, enjoy: 1 }, { at: now - 2 * DAY, enjoy: 5 }], now)).toBe(false);
    expect(topByScore([{ title: 'a', enjoy: 2, meaning: 2 }, { title: 'b', enjoy: 9, meaning: 9 }, { title: 'c', enjoy: null, meaning: null }])).toEqual(['b', 'a']);
  });
  it('problem solver: self-harm words and the top option', () => {
    expect(mentionsSelfHarm('Sometimes I want to END IT ALL')).toBe(true);
    expect(mentionsSelfHarm('My rent is late')).toBe(false);
    expect(topOption([{ text: 'a', score: 2 }, { text: 'b', score: 8 }, { text: ' ', score: 10 }])).toBe('b');
  });
  it('look back: most lines better, and the doctor rule', () => {
    expect(mostLinesBetter({ mood: 3, worry: 8, sleep: 2 }, { mood: 6, worry: 4, sleep: 2 })).toBe(true);
    expect(mostLinesBetter({ mood: 3, worry: 4 }, { mood: 3, worry: 6 })).toBe(false);
    expect(mostLinesBetter({}, {})).toBe(false);
    expect(lookBackNeedsDoctor(3, 0)).toBe(true);
    expect(lookBackNeedsDoctor(5, 7)).toBe(true);
    expect(lookBackNeedsDoctor(4, 6)).toBe(false);
  });
});

describe('diary helpers', () => {
  it('sums drinks, shows the 4.1 line from 3 logs, and prefills the commonest answer', () => {
    expect(diaryDrinks([{ count: 3 }, {}, { count: 31 }])).toBe(34);
    expect(showsDiaryLine([1, 2])).toBe(false);
    expect(showsDiaryLine([1, 2, 3])).toBe(true);
    expect(mostCommon(['a', 'b', 'b'])).toEqual(['b']);
    expect(mostCommon([])).toEqual([]);
  });
  it('shows the Home diary card on Days 0 to 7 until logged', () => {
    expect(showsDiaryCard({ programDone: false, day0Done: true, loggedToday: false })).toBe(true);
    expect(showsDiaryCard({ programDone: false, day0Done: true, loggedToday: true })).toBe(false);
    expect(showsDiaryCard({ programDone: true, day0Done: true, loggedToday: false })).toBe(false);
    expect(showsDiaryCard({ programDone: false, day0Done: false, loggedToday: false })).toBe(false);
    expect(showsDiaryCard({ programDone: false, day0Done: true, loggedToday: false, redo: true })).toBe(false);
  });
});
