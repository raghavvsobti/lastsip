/**
 * Version 3 lesson screens, Days 2 to 6 (workstream C): the 7-myth quiz, 2.2a Your scale, 2.2d weights,
 * Try the words, 5.2b When they ask why, the six situations, 6.0, 6.3e, 6.3f and the 4.1 extras.
 */
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { router } from 'expo-router';

import MedicineScreen from '@/app/medicine';
import MyLinesScreen from '@/app/my-lines';
import ToolsTab from '@/app/(tabs)/tools';
import { days, exercises } from '@/content';
import { DAY_GAP_MS, type ProgramDay } from '@/logic/program';
import { DAY } from '@/logic/time';
import { DoctorCard } from '@/screens/exercises/day6-7';
import { LessonRunner } from '@/screens/lesson';
import { lessonContext } from '@/screens/lesson/context';
import { activeSteps } from '@/screens/lesson/steps';
import { getState, resetState, setState } from '@/store';
import { PREGNANT, SAFE, WITHDRAWAL } from '@/store/test-helpers';
import { themes, type ThemeId } from '@/theme';

jest.mock('expo-router', () => {
  const React = jest.requireActual('react');
  return {
    router: { push: jest.fn(), replace: jest.fn(), back: jest.fn(), canGoBack: () => false },
    Redirect: () => null,
    useLocalSearchParams: () => ({}),
    useFocusEffect: (cb: () => void) => React.useEffect(() => cb(), [cb]),
  };
});

const T = Date.now();
const doneThrough = (last: number) => Object.fromEntries(Array.from({ length: last + 1 }, (_, d) => [d, T - 20 * DAY + d * DAY_GAP_MS]));

/** Opens `day` at the step of `kind`, with the step list the lesson itself builds for this user. */
function atStep(day: ProgramDay, kind: string, extra: Partial<ReturnType<typeof getState>> = {}) {
  setState({
    consentAt: T,
    audit: { answers: [2, 2, 1], score: 5 },
    safety: SAFE(),
    numbers: { drinksPerWeek: 14, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' },
    ...extra,
    program: { completedAt: doneThrough(day - 1), stepReached: {} },
  });
  const index = activeSteps(day, lessonContext(getState())).findIndex((s) => s.kind === kind);
  if (index < 0) throw new Error(`step ${kind} is not in Day ${day} for this user`);
  setState({ program: { completedAt: doneThrough(day - 1), stepReached: { [day]: index } } });
}

const tap = async (text: string) => {
  await fireEvent.press(screen.getByText(text));
};

beforeEach(() => {
  resetState();
  jest.clearAllMocks();
});

describe('2.1 seven myths', () => {
  it.each([
    [0, 'half', days.day2.myths.items[0].replies.half],
    [1, 'true', days.day2.myths.items[1].replies.true],
    [2, 'false', days.day2.myths.items[2].replies.false],
  ] as const)('answers myth %i with a tap and shows the matching reply', async (i, tapId, expected) => {
    expect(days.day2.myths.items).toHaveLength(7);
    atStep(2, 'myths');
    await render(<LessonRunner day={2} />);
    for (let k = 0; k < i; k++) {
      await tap(days.day2.myths.options.true);
      await tap('Next');
    }
    await tap(days.day2.myths.options[tapId]);
    expect(screen.getByText(expected.replace(/ ?\[[^\]]+\]/g, ''))).toBeTruthy();
  });

  it('walks all seven myths with "Half true", shows Myth 7 once for every tap, then the closing card', async () => {
    atStep(2, 'myths');
    await render(<LessonRunner day={2} />);
    const m = days.day2.myths;
    expect(screen.getByText(m.intro)).toBeTruthy();
    for (let k = 0; k < 7; k++) {
      expect(screen.getByText(`${k + 1} / 7`)).toBeTruthy();
      await tap(m.options.half);
      await tap('Next');
    }
    expect(screen.getByText(m.closing)).toBeTruthy();
    await tap(m.button);
    expect(getState().program.stepReached[2]).toBeGreaterThan(0);
  });

  it('keeps the Half true answer lines and drops "Check it with your next-morning test." for baby flags', async () => {
    atStep(2, 'myths', { safety: PREGNANT() });
    await render(<LessonRunner day={2} />);
    await tap(days.day2.myths.options.half);
    const reply = days.day2.myths.items[0].replies.half.replace(/ ?\[[^\]]+\]/g, '').replace(days.day2.myths.testSentence, '');
    expect(screen.getByText(reply)).toBeTruthy();
    expect(screen.queryByText(/next-morning test/)).toBeNull();
  });

  it('uses the Myth 7 no-drink reply for already_stopped', async () => {
    atStep(2, 'myths', { alreadyStopped: true, stopDate: '2026-12-01' });
    await render(<LessonRunner day={2} />);
    for (let k = 0; k < 6; k++) {
      await tap(days.day2.myths.options.half);
      await tap('Next');
    }
    await tap(days.day2.myths.options.true);
    expect(screen.getByText((days.day2.myths.items[6] as { replyNoDrink: string }).replyNoDrink)).toBeTruthy();
  });
});

describe('2.2a Your scale', () => {
  it.each([
    ['takes', 0],
    ['even', 1],
    ['gives', 2],
    ['unsure', 3],
  ] as const)('saves scale.day2 = %s and shows its reply', async (id, i) => {
    atStep(2, 'scaleDay2');
    await render(<LessonRunner day={2} />);
    expect(screen.getByText(days.scale.body)).toBeTruthy();
    await tap(days.scale.options[i]);
    expect(getState().scale?.day2).toBe(id);
    expect(screen.getByText(days.scale.replies[id])).toBeTruthy();
    await tap('Next');
    expect(screen.getByText(exercises.beliefTest.pick.title)).toBeTruthy();
  });
});

describe('2.2d weights', () => {
  it('weighs each ticked chip, saves gains.weights and picks the heaviest chip as the top gain', async () => {
    atStep(2, 'beliefTest');
    await render(<LessonRunner day={2} />);
    const G = exercises.beliefTest.gains;
    await tap(exercises.beliefTest.pick.options[0]);
    await tap('Next');
    // Prediction: both sliders, then save.
    await fireEvent(screen.getByLabelText(exercises.beliefTest.predict.slider1.replace('[belief word]', 'relaxed')), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    await fireEvent(screen.getByLabelText(exercises.beliefTest.predict.slider2.replace('[belief word]', 'relaxed')), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    await tap(exercises.beliefTest.predict.button);
    await tap(G.chips[0]);
    await tap(G.chips[2]);
    await tap('Next');
    expect(screen.getByText(G.weightTitle)).toBeTruthy();
    expect(screen.getByText(G.leftPan[0])).toBeTruthy();
    // Next stays off until each chip has a weight.
    expect(getState().gainsWeights).toBeUndefined();
    const weightButtons = screen.getAllByText(G.weights[2]);
    await fireEvent.press(weightButtons[1]);
    await fireEvent.press(screen.getAllByText(G.weights[0])[0]);
    await tap('Next');
    expect(screen.getByText(G.fieldLabel)).toBeTruthy();
    await tap(G.button);
    expect(getState().gainsWeights).toEqual({ [G.chips[0]]: 1, [G.chips[2]]: 3 });
    expect(getState().gains).toEqual({ chips: [G.chips[0], G.chips[2]], top: G.chips[2] });
    expect(screen.getByText(G.reply)).toBeTruthy();
  });

  it('the written answer wins over the weights, and no ticks goes straight to the text field', async () => {
    atStep(2, 'beliefTest');
    await render(<LessonRunner day={2} />);
    const G = exercises.beliefTest.gains;
    await tap(exercises.beliefTest.pick.options[5]);
    await tap('Next');
    await fireEvent(screen.getByLabelText(exercises.beliefTest.predict.slider1.replace('[belief word]', 'relaxed')), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    await fireEvent(screen.getByLabelText(exercises.beliefTest.predict.slider2.replace('[belief word]', 'relaxed')), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    await tap(exercises.beliefTest.predict.button);
    await tap('Next');
    await fireEvent.changeText(screen.getByPlaceholderText(G.placeholder), 'Mornings with my kids');
    await tap(G.button);
    expect(getState().gains?.top).toBe('Mornings with my kids');
  });
});

describe.each(Object.keys(themes) as ThemeId[])('Try the words in %s', (themeId) => {
  it.each([3, 4, 5, 6] as const)('Day %i renders the big text and the day line', async (day) => {
    atStep(day, 'tryWords', { themeId, identity: day === 4 ? [{ day: 3, rating: 2, at: 1 }] : [], noLine: day === 5 ? "No thanks, I don't drink." : undefined });
    await render(<LessonRunner day={day} />);
    expect(screen.getByText(days.tryWords.big)).toBeTruthy();
    expect(screen.getByText(days.tryWords.question)).toBeTruthy();
  });
});

describe('Try the words', () => {
  const rate = async (label: string, times: number) => {
    for (let i = 0; i < times; i++) await fireEvent(screen.getByLabelText(label), 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
  };

  it('Day 3: saves the rating with the right reply band and no comparison line', async () => {
    atStep(3, 'tryWords');
    await render(<LessonRunner day={3} />);
    expect(screen.getByText(days.tryWords.lines[3])).toBeTruthy();
    expect(screen.getByLabelText(days.tryWords.buttons.save)).toBeDisabled();
    await rate(days.tryWords.question, 2);
    await tap(days.tryWords.buttons.save);
    expect(getState().identity).toMatchObject([{ day: 3, rating: 2 }]);
    expect(screen.getByText(days.tryWords.replies.low)).toBeTruthy();
    await tap('Next');
    expect(getState().program.stepReached[3]).toBeGreaterThan(0);
  });

  it('Day 4: shows yesterday\'s rating, then the Up / Same / Down line', async () => {
    atStep(4, 'tryWords', { identity: [{ day: 3, rating: 5, at: 1 }] });
    await render(<LessonRunner day={4} />);
    expect(screen.getByText('Yesterday, you gave it 5 out of 10. Say it again.')).toBeTruthy();
    await rate(days.tryWords.question, 7);
    await tap(days.tryWords.buttons.save);
    expect(screen.getByText(`${days.tryWords.replies.high} Up from 5 yesterday.`)).toBeTruthy();
  });

  it('Day 4 with Day 3 skipped: "Say it again." and no comparison', async () => {
    atStep(4, 'tryWords', { identity: [{ day: 3, rating: null, at: 1 }] });
    await render(<LessonRunner day={4} />);
    expect(screen.getByText(days.tryWords.linesFallback[4])).toBeTruthy();
    await rate(days.tryWords.question, 5);
    await tap(days.tryWords.buttons.save);
    expect(screen.getByText(days.tryWords.replies.mid)).toBeTruthy();
  });

  it('Day 5 asks for the no line, and says "once more" without one', async () => {
    atStep(5, 'tryWords', { noLine: undefined });
    await render(<LessonRunner day={5} />);
    expect(screen.getByText(days.tryWords.linesFallback[5])).toBeTruthy();
  });

  it('"Skip today" saves null, shows no reply and moves on; a redo replaces the day\'s entry', async () => {
    atStep(6, 'tryWords', { identity: [{ day: 5, rating: 4, at: 1 }, { day: 6, rating: 9, at: 2 }] });
    await render(<LessonRunner day={6} />);
    expect(screen.getByText(days.tryWords.lines[6])).toBeTruthy();
    await tap(days.tryWords.buttons.skip);
    expect(getState().identity).toMatchObject([{ day: 5, rating: 4 }, { day: 6, rating: null }]);
    expect(getState().program.stepReached[6]).toBeGreaterThan(0);
  });
});

describe('5.2b When they ask why', () => {
  it('shows five cards in order, saves picked ones for My lines, and ends with Done', async () => {
    atStep(5, 'whyAsk');
    await render(<LessonRunner day={5} />);
    const W = days.day5.whyAsk;
    expect(screen.getByText(W.intro)).toBeTruthy();
    expect(screen.getByText(W.cards[0].say)).toBeTruthy();
    await tap(W.save);
    await tap('Next');
    await tap('Next');
    expect(screen.getByText(W.cards[2].say)).toBeTruthy();
    expect(screen.getByText(W.hurts)).toBeTruthy();
    await tap('Next');
    expect(screen.getByText(W.cards[3].say)).toBeTruthy();
    await tap('Next');
    expect(screen.getByText(W.cards[4].say)).toBeTruthy();
    expect(screen.queryByText(W.hurts)).toBeNull();
    await tap(W.done);
    expect(getState().myLines).toEqual(['why']);
    expect(getState().seenCards?.myLines).toBeDefined();
  });

  it.each(['pregnant_stop_now', 'pregnant_dependent'] as const)('hides card 3 for %s and keeps card 4', async (flag) => {
    atStep(5, 'whyAsk', { safety: flag === 'pregnant_stop_now' ? PREGNANT() : { ...PREGNANT(), babyDependent: true } });
    await render(<LessonRunner day={5} />);
    const W = days.day5.whyAsk;
    await tap('Next');
    await tap('Next');
    expect(screen.queryByText(W.cards[2].say)).toBeNull();
    expect(screen.getByText(W.cards[3].say)).toBeTruthy();
  });

  it('opens from Tools as "My lines" and "Done" with nothing saved is fine', async () => {
    setState({ consentAt: T });
    await render(<MyLinesScreen />);
    expect(screen.getByText(days.day5.whyAsk.title)).toBeTruthy();
  });
});

describe('5.3 six situations', () => {
  const S = days.day5.situations;

  it('walks Situations 1 to 6 with every reply, the small lines, "Skip this one" and the closing card', async () => {
    atStep(5, 'situations');
    await render(<LessonRunner day={5} />);
    expect(screen.getByText(S.intro)).toBeTruthy();
    for (let i = 0; i < 6; i++) {
      const item = S.items[i];
      expect(screen.getByText(`${i + 1} / 6`)).toBeTruthy();
      expect(screen.getByText(item.situation)).toBeTruthy();
      if (i === 5) expect(screen.getByText('skip' in item ? item.skip : '')).toBeTruthy();
      // Each option gives its own reply (source tags become links).
      for (const [k, option] of item.options.entries()) {
        await tap(option);
        expect(screen.getByText(item.replies[k].replace(/ ?\[[^\]]+\]/g, ''))).toBeTruthy();
        if ('note' in item) expect(screen.getByText(item.note.split(' [local')[0], { exact: false })).toBeTruthy();
      }
      await tap('Next');
    }
    expect(screen.getByText(S.closing)).toBeTruthy();
    await tap(S.button);
  });

  it('Situation 6 can be skipped without an answer', async () => {
    atStep(5, 'situations');
    await render(<LessonRunner day={5} />);
    for (let i = 0; i < 5; i++) {
      await tap(S.items[i].options[0]);
      await tap('Next');
    }
    await tap((S.items[5] as { skip: string }).skip);
    expect(screen.getByText(S.closing)).toBeTruthy();
  });

  it.each(['pregnant_stop_now', 'pregnant_dependent'] as const)('%s sees the pregnancy version of Situation 5, never "Are you pregnant?"', async (flag) => {
    atStep(5, 'situations', { safety: flag === 'pregnant_stop_now' ? PREGNANT() : { ...PREGNANT(), babyDependent: true } });
    await render(<LessonRunner day={5} />);
    for (let i = 0; i < 4; i++) {
      await tap(S.items[i].options[0]);
      await tap('Next');
    }
    expect(screen.getByText(S.pregnantFive.situation)).toBeTruthy();
    expect(screen.queryByText(S.items[4].situation)).toBeNull();
    await tap(S.pregnantFive.options[1]);
    expect(screen.getByText(S.pregnantFive.replies[1])).toBeTruthy();
  });
});

describe('6.0 Am I giving something up?', () => {
  const G = days.day6.giveUp;
  const goToQuestion = async () => {
    await tap(G.button);
    await tap(G.button);
  };

  it.each([
    ['gives', 0, G.replies.takes, 'what alcohol gives is heavier'],
    ['unsure', 0, G.replies.takes, "you weren't sure yet"],
    ['takes', 0, G.replies.same, 'what alcohol takes is heavier'],
    ['even', 1, G.replies.same, "it's about even"],
    ['takes', 2, G.replies.gives, 'what alcohol takes is heavier'],
    ['even', 2, G.replies.gives, "it's about even"],
  ] as const)('Day 2 %s, Day 6 pick %i -> reply', async (day2, pick, reply, said) => {
    atStep(6, 'giveUp', { scale: { day2 }, gains: { chips: ['More time'], top: 'More time' } });
    await render(<LessonRunner day={6} />);
    expect(screen.getByText(G.cards[0].title)).toBeTruthy();
    await goToQuestion();
    expect(screen.getByText('On Day 2, you put this on your side of the scale: More time.')).toBeTruthy();
    expect(screen.getByText(`On Day 2, you said ${said}. For you, which side of the scale is heavier now?`)).toBeTruthy();
    expect(screen.getByLabelText(G.button)).toBeDisabled();
    await tap(days.scale.options[pick]);
    expect(screen.getByText(reply)).toBeTruthy();
    expect(getState().scale?.day6).toBe(['takes', 'even', 'gives'][pick]);
    await tap(G.button);
    expect(getState().program.stepReached[6]).toBeGreaterThan(0);
  });

  it('uses the empty-gain body and hides the first sentence of the question with no Day 2 answer', async () => {
    atStep(6, 'giveUp', { scale: undefined, gains: undefined });
    await render(<LessonRunner day={6} />);
    await goToQuestion();
    expect(screen.getByText(G.cards[2].bodyEmpty[0])).toBeTruthy();
    expect(screen.getByText('For you, which side of the scale is heavier now?')).toBeTruthy();
  });
});

describe('6.3e The first few weeks, honestly', () => {
  it('walks four cards, with the red box and both buttons on card 2', async () => {
    atStep(6, 'firstWeeks');
    await render(<LessonRunner day={6} />);
    const F = days.day6.firstWeeks;
    expect(screen.getByText(F.cards[0].title)).toBeTruthy();
    await tap('Next');
    expect(screen.getByText(F.cards[1].red as string)).toBeTruthy();
    await tap(F.cards[1].redButtons!.support);
    expect(router.push).toHaveBeenCalledWith('/crisis');
    await tap(F.cards[1].redButtons!.clinic);
    expect(router.push).toHaveBeenCalledWith('/clinics');
    await tap('Next');
    await tap('Next');
    expect(screen.getByText(F.cards[3].small as string)).toBeTruthy();
    await tap(F.button);
    expect(getState().seenCards?.firstWeeks).toBeDefined();
  });
});

describe('6.3f Medicine helps too', () => {
  const M = days.day6.medicine;

  it('shows the two cards, the footer, the medicine line, and adds the question to the doctor card', async () => {
    atStep(6, 'medicineHelps', { safety: WITHDRAWAL() });
    await render(<LessonRunner day={6} />);
    expect(screen.getByText(M.cards[0].title, { exact: false })).toBeTruthy();
    await tap('Next');
    for (const b of M.cards[1].bullets) expect(screen.getByText(b)).toBeTruthy();
    expect(screen.getByText(M.footer)).toBeTruthy();
    expect(screen.getByText(M.onMedicine)).toBeTruthy();
    expect(screen.queryByText(/mg|brand/i)).toBeNull();
    await tap(M.buttons.add);
    expect(screen.getByText(M.replyAdded)).toBeTruthy();
    expect(getState().doctorCard.medicineQuestion).toBe(true);
    await tap(M.buttons.gotIt);
  });

  it('replaces the footer for baby flags', async () => {
    atStep(6, 'medicineHelps', { safety: PREGNANT() });
    setState({ audit: { answers: [4, 4, 2], score: 10 } });
    await render(<MedicineScreen />);
    await tap('Next');
    expect(screen.getByText(M.footerBaby)).toBeTruthy();
    expect(screen.queryByText(M.footer)).toBeNull();
  });

  it('the doctor card lists the question once it has been added', async () => {
    setState({ consentAt: T, doctorCard: { medicineQuestion: true } });
    await render(<DoctorCard top="profile" onDone={jest.fn()} />);
    await tap('Next');
    expect(screen.getByText(exercises.doctorCard.card2.medicineQuestion)).toBeTruthy();
  });
});

describe('Tools rows', () => {
  it('shows "My lines", "The first few weeks, honestly" and "Medicine helps too" once their screens have shown', async () => {
    setState({ consentAt: T, program: { completedAt: { 7: T }, stepReached: {} } });
    await render(<ToolsTab />);
    expect(screen.queryByText('My lines')).toBeNull();
    expect(screen.queryByText('Medicine helps too')).toBeNull();
    await act(async () => setState({ seenCards: { myLines: 1, firstWeeks: 1, medicine: 1 } }));
    expect(screen.getByText('My lines')).toBeTruthy();
    expect(screen.getByText('The first few weeks, honestly')).toBeTruthy();
    await tap('Medicine helps too');
    expect(router.push).toHaveBeenCalledWith('/medicine');
  });
});

describe('4.1 calculator extras', () => {
  it('asks for the extras, adds them to the yearly total and saves cost.extrasPerWeek', async () => {
    atStep(4, 'calculator', { hangoverAnswer: 2 });
    await render(<LessonRunner day={4} />);
    const k = days.day4.calculator;
    expect(screen.getByText(k.extrasQuestion)).toBeTruthy();
    expect(screen.getByText(k.perYearLabel)).toBeTruthy();
    await fireEvent.changeText(screen.getByPlaceholderText(/For example/), '20');
    await tap(k.extrasButtons.add);
    expect(getState().cost?.extrasPerWeek).toBe(20);
    expect(screen.getByText(k.perYearLabelExtras)).toBeTruthy();
    expect(screen.getByText(k.tenYearsLabelExtras)).toBeTruthy();
    expect(screen.queryByText(k.extrasQuestion)).toBeNull();
  });

  it('"Skip" saves 0 and keeps the plain labels', async () => {
    atStep(4, 'calculator');
    await render(<LessonRunner day={4} />);
    await tap(days.day4.calculator.extrasButtons.skip);
    expect(getState().cost?.extrasPerWeek).toBe(0);
    expect(screen.getByText(days.day4.calculator.perYearLabel)).toBeTruthy();
  });

  it('hides the "You told us" line with no drinks per week', async () => {
    atStep(4, 'calculator', { numbers: { drinksPerWeek: 0, costPerDrink: 5, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' } });
    await render(<LessonRunner day={4} />);
    expect(screen.queryByText(/You told us/)).toBeNull();
  });
});
