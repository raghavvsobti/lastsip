/**
 * "After Day 7" copy: check-in, Progress, milestones, healing timeline, Tools,
 * evening plan and slip flow. Word for word from content/full_scripts_v2.md.
 */
import { table } from './source';

export const checkIn = {
  title: 'Daily check-in',
  intro: '30 seconds. Four quick taps.',
  questions: [
    { text: 'How are you today?', options: ['Great', 'OK', 'Hard'] },
    { text: 'How did you sleep last night?', options: ['Well', 'OK', 'Badly'] },
    { text: 'Any cravings since yesterday?', options: ['None', 'A few', 'Strong'] },
    { text: 'Did you drink since your last check-in?', options: ['No', 'Yes'] },
  ],
  unwellLink: 'Shaking, sweating or confused? Tap here.',
  replies: {
    hard: "Thanks for telling us. Let's ride this one together.",
    aFew: 'A few cravings is normal. Each one you ride makes the next one smaller. Nice work.',
    default: 'Day [day X] free. Nice work. See you tomorrow.',
  },
  button: 'Done',
} as const;

export const progress = {
  title: 'Your progress',
  days: { label: 'days alcohol-free', zero: 'Your first day starts now.', total: 'Total free days: [total free days]' },
  money: { value: 'about [money saved]', label: 'saved so far' },
  goal: {
    withPrice: '[goal]: [percent]% there',
    noPrice: '[goal]. Add a price to see the bar fill.',
    noPriceButton: 'Add a price',
    none: 'Add a goal to see your savings grow toward it.',
    noneButton: 'Add a goal',
    reached: "You've saved enough for [goal]. Go and enjoy it.",
    reachedButton: 'Set a new goal',
  },
  drinks: {
    value: 'about [drinks not taken]',
    label: 'drinks not taken',
    helper: 'Based on the [drinks per week] drinks a week you told us about on Day 0.',
  },
  healing: { title: 'Your body is healing', line: 'Next win in [N] days: [next win title]', button: 'See all' },
} as const;

export interface MilestoneScreen {
  day: number;
  badge: string;
  title: string;
  message: string;
  button: string;
}

export const milestones: MilestoneScreen[] = table('After Day 7 > Milestone screens').map((r) => ({
  day: Number(r['Day']),
  badge: r['Badge'],
  title: r['Title'],
  message: r['Message'],
  button: r['Button'],
}));

export const milestoneExtras = {
  day7ShareText: 'One week. Feeling good.',
  day30Card: { title: '30 days. A new start.', line: 'One month of clear mornings. Proud of myself.', button: 'Share' },
  story: {
    title: 'Share your story',
    body: 'Your story helps people who are where you were. Write a few lines about how you stopped. What helped? What was hard? Our team reads every story before it goes up. We never show your full name.',
    placeholder: 'My story...',
    send: 'Send my story',
    notNow: 'Not now',
    reply: "Thank you. We'll let you know when it's live.",
  },
  mentor: {
    title: 'Become a mentor',
    body: "Mentors share what worked for them in the Community tab. You don't give medical advice. You listen, and you share your own story. We give you a short training first.",
    yes: 'Yes, tell me more',
    notNow: 'Not now',
    reply: 'Great. Your coach will message you this week with the next steps.',
  },
} as const;

export const timeline = {
  title: 'Your body is healing',
  intro: 'Here are the health wins you have reached since your last drink.',
  smallPrint: 'For most people. Every body heals at its own pace.',
  reached: 'Reached',
  coming: 'In [N] days',
  source: 'Source',
  doctorDay1Line:
    'Shaking, sweating or bad sleep in the first days is withdrawal. If it gets worse, tap SOS, then "I feel unwell".',
} as const;

const WHEN_TO_DAYS: Record<string, number> = {
  '1 day': 1,
  '3 days': 3,
  '1 week': 7,
  '2 weeks': 14,
  '1 month': 30,
  '3 months': 90,
  '6 months': 180,
  '9 months': 270,
  '1 year': 365,
  '5 years': 1825,
};

export interface HealthWin {
  id: string;
  when: string;
  days: number;
  icon: string;
  text: string;
  tags: string[];
}

/** The 12 timeline cards, parsed from the "Body healing timeline" table. */
export const healthWins: HealthWin[] = table('After Day 7 > Body healing timeline').map((r, i) => {
  const days = WHEN_TO_DAYS[r['When']];
  if (!days) throw new Error(`Unknown timeline step "${r['When']}"`);
  return {
    id: `win-${i + 1}`,
    when: r['When'],
    days,
    icon: r['Icon'],
    text: r['Text on the card'],
    tags: Array.from(r['Source'].matchAll(/\[([^\]]+)\]/g), (m) => m[1]),
  };
});

export const tools = {
  title: 'Your tools',
  rows: {
    sos: { label: 'SOS script', line: 'Your main craving script. Tap when a craving hits.', action: 'Play' },
    breathing: { label: '5-5-5 breathing', line: '75 seconds to calm your body.', action: 'Start' },
    noLine: { label: 'My no line', action: 'Change' },
    evening: { label: 'My evening plan', action: 'Set my plan' },
    record: { label: 'Record my script', line: 'Hear your own voice when you need it.', action: 'Record' },
    sleep: { label: 'Sleep help', line: '4 habits for better sleep.', action: 'Open' },
    drink: { label: 'I had a drink', line: "Tell us. We'll help you start again.", action: 'Open' },
    unwell: { label: 'I feel unwell', line: 'Shaking, sweating or confused? Tap here.', action: 'Open' },
  },
} as const;

export const eveningPlan = {
  title: 'My evening plan',
  question: 'What will you do at [usual drinking time] instead of drinking?',
  helper: 'Pick one or write your own.',
  options: [
    'Make a hot drink and watch a show',
    'Go for a walk',
    'Cook a proper meal',
    'Call or text someone',
    'Have a bath or shower',
  ],
  other: 'Other',
  otherPlaceholder: 'Write your own',
  button: 'Save my plan',
  reply: 'Saved. Your scripts remind you of this plan.',
} as const;

export const slip = {
  thanks: {
    title: 'Thanks for telling us',
    body: 'A slip is not a failure. Telling us is the first step back. Let\'s take this one step at a time.',
    button: 'Next',
  },
  howMuch: {
    question: 'How much did you drink?',
    options: ['One or two drinks', 'A few drinks in one day', 'A lot, on more than one day'],
    replyLight: "Thanks. Let's look at what happened.",
    replyHeavy:
      'Thank you for being honest. After several days of heavy drinking, stopping again might be risky [NHS]. Please talk to a doctor before you stop. If you shake badly, see things or feel confused, call [local emergency number].',
    heavyButtons: { doctor: 'Find a doctor', signs: 'See danger signs', next: 'Next' },
  },
  what: {
    question: 'What happened right before you drank? Tick all that fit.',
    options: [
      'I felt stressed',
      'I felt bored',
      'I felt sad or low',
      'I was with people who drank',
      'Someone offered me one',
      'It was my usual drinking time',
      'I was awake and restless',
    ],
    other: 'Other',
    otherPlaceholder: 'Write your own',
    button: 'Save',
    reply: 'Saved. We\'ve added this to your triggers. Now we know where the trap still has a hook.',
  },
  counts: {
    title: 'Your progress still counts',
    big1: 'Days free: 0',
    big2: 'Total free days so far: [total free days]',
    body: 'Those days happened. Your body healed during every one of them. Your health wins stay on your timeline.',
    button: 'Next',
  },
  help: {
    title: 'What would help now?',
    buttons: {
      script: 'Play my slip script',
      redo: 'Redo Day 6 and Day 7',
      coach: 'Message my coach',
      ok: "I'm OK, back to Home",
    },
    redoNote: 'Day 6 opens now. Day 7 opens 12 hours after you finish it, always in the no-drink version.',
    replyRedo: 'Good plan. Day 6 is open now. Take it at your own pace. This time, Day 7 has no drink. You do it with your reasons, not a glass.',
    replyOk: 'Good. Your new counter starts now. You know how to do this.',
  },
} as const;
