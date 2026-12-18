/**
 * "After Day 7" copy: check-in, Progress, milestones, healing timeline, Tools,
 * evening plan and slip flow. Word for word from content/full_scripts_v3.md.
 */
import { table } from './source';

export const checkIn = {
  title: 'Check-in',
  intro: '30 seconds. Four taps and one good thing.',
  introLater: '30 seconds. How have things been since [weekday of last check-in]?',
  questions: [
    { text: 'How are you today?', textLater: 'How have you been since your last check-in?', options: ['Great', 'OK', 'Hard'] },
    { text: 'How did you sleep last night?', textLater: 'How have you slept since your last check-in?', options: ['Well', 'OK', 'Badly'] },
    { text: 'Any cravings since your last check-in?', options: ['None', 'A few', 'Strong'] },
    { text: 'Did you drink since your last check-in?', options: ['No', 'Yes'] },
  ],
  unwellLink: 'Shaking, sweating or confused? Tap here.',
  replies: {
    hard: "Thanks for telling us. Let's ride this one together.",
    aFew: 'A few cravings are normal. Each one you ride makes the next one easier to ride. Nice work.',
    rotate: ['Day [day X] free. You remember all of today.', 'Day [day X] free. Tomorrow starts clear.', 'Day [day X] free. Nice work. See you next time.'],
  },
  button: 'Done',
} as const;

/** Question 0 "First, your body" (Days 8 to 10, and recent stoppers). Options follow BODY_SIGNS order. */
export const bodyCheck = {
  title: 'First, your body',
  question: 'Since your last drink, have you had any of these? Tick each one you have.',
  options: [
    'Shaky hands',
    'Sweating a lot',
    'Feeling sick',
    'Being sick again and again',
    'Racing heart',
    'Feeling anxious or on edge, more than usual',
    'Seeing or hearing things no one else does',
    'Feeling confused',
    'Walking unsteadily, or seeing double',
    'Had a fit (seizure)',
    'Chest pain',
    'A high temperature',
  ],
  none: 'None of these',
  replySeveral: "These are signs of withdrawal. They are common, and a doctor helps. Please call your doctor or a helpline today. If they get worse, tap SOS, then 'I feel unwell'.",
  severalButtons: { helpline: 'Call a helpline', doctor: 'Find a doctor', next: 'Next' },
  replyOne: "Thanks. Mild signs are common in the first days. If it gets worse, tap SOS, then 'I feel unwell'.",
  next: 'Next',
  replyHardWithSigns: 'Thanks for telling us. With these signs, your doctor or a helpline comes first today. Your SOS script is here when a craving comes.',
  hardButtons: { helpline: 'Call a helpline', script: 'Play my script' },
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
    helper: 'Based on the [drinks per week] drinks a week you told us about on Day 0. We count them on your usual drinking days.',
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
  /** M30: second button under "Hear my new script" (S.6). */
  day30Sam: "Watch Sam's story (2 min)",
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
    body: [
      'Mentors are guides with a year or more free. You help run a group with our moderator, and you support new guides.',
      'You never give medical advice. You share your own story and you listen.',
      "If you're already a guide, there's one more hour of training. If not, the guide training comes first.",
    ],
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
    tags: Array.from(r['Source'].matchAll(/\[([^\]]+)\]/g), (m) => m[1]).filter((t) => t !== 'advisor'),
  };
});

export const tools = {
  title: 'Your tools',
  rows: {
    sos: { label: 'SOS script', line: 'Your main craving script. Tap when a craving hits.', action: 'Play' },
    breathing: { label: '5-5-5 breathing', line: '75 seconds to calm your body.', action: 'Start' },
    noLine: { label: 'My no line', action: 'Change' },
    myLines: { label: 'My lines', line: 'Your answers for when they ask why.', action: 'Open' },
    evening: { label: 'My evening plan', action: 'Set my plan' },
    record: { label: 'Record my script', line: 'Hear your own voice when you need it.', action: 'Record' },
    sleep: { label: 'Sleep help', line: '4 habits for better sleep.', action: 'Open' },
    firstWeeks: { label: 'The first few weeks, honestly', line: 'What weeks 2 to 6 bring.', action: 'Read' },
    medicine: { label: 'Medicine helps too', line: 'Medicines which help people stay stopped.', action: 'Read' },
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
    body: [
      'You had a drink. You told us. Both of those are true, and the second one matters most.',
      'A slip is one moment. It is not who you are. Many people who stop for good slip on the way [NIAAA].',
      "The next 24 hours matter most. Let's take them one step at a time.",
    ],
    planLine: 'Your plan from Day 7: [slip plan]',
    button: 'Next',
  },
  howMuch: {
    question: 'How much did you drink?',
    options: ['One or two drinks', 'A few drinks in one day', 'A lot, on more than one day'],
    replyLight: "Thanks. Let's look at what happened.",
    replyHeavy: 'Thank you for being honest. After several days of heavy drinking, stopping again is not always safe [NICE CG100]. Next, one question to keep you safe.',
    heavyButtons: { doctor: 'Find a doctor', signs: 'See danger signs', next: 'Next' },
  },
  /** Slip 2b. Options in order: stopped, some days, most days. */
  rightNow: {
    title: 'Right now',
    question: 'Are you still drinking, or has it stopped?',
    options: ['It has stopped', 'I still drink on some days', "I'm still drinking most days"],
    replyWatch:
      'Good. Watch your body for the next week. Danger signs most often start in the first 3 days after your last drink. Some start within hours. Shaking badly, seeing things, confusion, walking unsteadily or being sick again and again? Call [local emergency number].',
    watchButtons: { signs: 'See danger signs', next: 'Next' },
    replyGood: "Good. Let's look at what happened.",
    replySome: "Thank you for telling us. Let's look at what happened, then plan your next stop.",
    replyDoctor:
      "Thank you for telling us. After days of drinking again, stopping at once might not be safe. Each round of withdrawal makes the next one harder on your body. Please call your doctor or a helpline before you stop. Until then, don't drink more than you are now.",
    doctorButtons: { summary: 'Show my doctor summary', helpline: 'Call a helpline', signs: 'See danger signs', next: 'Next' },
    replySafe: "Thank you for telling us. Your answers show stopping again is safe for you. Pick a day, then redo Day 6 and Day 7. Shaky or sweaty after you stop? Tap SOS, then 'I feel unwell'.",
    safeButtons: { redo: 'Redo Day 6 and Day 7', next: 'Next' },
  },
  /** Slip 2c. Options in order: okay, low, crisis. */
  feeling: {
    title: 'And you?',
    question: 'How are you feeling about yourself right now?',
    options: ['Okay', 'Low', "I'm having thoughts of hurting myself"],
    replyOkay: "Good. Let's look at what happened.",
    replyLow: 'A slip feels heavy. You are not alone. Slips are common on the way to stopping for good [NIAAA]. Your coach is here.',
    lowButtons: { coach: 'Message my coach', next: 'Next' },
  },
  what: {
    question: 'What happened right before you drank? Tick all which fit.',
    options: [
      'I felt stressed',
      'I felt bored',
      'I felt sad or low',
      'I felt lonely',
      'I had good news, or wanted to celebrate',
      'I thought one would be fine',
      'I was with people who drank',
      'Someone offered me one',
      'I was at a brunch, a party or a dinner out',
      'I was at a work dinner or with clients',
      'It was my usual drinking time',
      'I was awake and restless',
    ],
    /** Sets `slip.oneThought`. */
    oneThought: 'I thought one would be fine',
    other: 'Other',
    otherPlaceholder: 'Write your own',
    button: 'Save',
    reply: "Saved. We've added this to your triggers. Now you know where to plan for next time.",
  },
  counts: {
    title: 'Your free days still count',
    label: 'free days so far',
    small: 'A new run starts today.',
    body: [
      'One drink does not wipe out [total free days] days. Your body healed on every one of them. Your health wins stay on your timeline.',
      "What you do in the next 24 hours matters most. Let's plan them.",
    ],
    bodyShort: 'You started. You stopped for [total free days] days. You know how to do it. What you do in the next 24 hours matters most.',
    buttons: { plan: 'Make my next-24-hours plan', next: 'Next' },
  },
  help: {
    title: 'What would help now?',
    withdrawalLine: 'Your Day 7 redo opens once your doctor has a plan with you.',
    repeatHeavyLine: "You've had more than one heavy run. Before you stop again, a doctor's plan keeps you safe.",
    buttons: {
      script: 'Play my slip script',
      trace: 'Trace what happened',
      thought: 'Check the "one would be fine" thought',
      sam: "Watch Sam's story (2 min)",
      redo: 'Redo Day 6 and Day 7',
      doctor: 'Talk to a doctor first',
      coach: 'Message my coach',
      ok: "I'm OK, back to Home",
    },
    redoNote: 'Day 6 opens now. Day 7 opens 12 hours after you finish it, always in the no-drink version.',
    replyRedo: 'Good plan. Day 6 is open now. Take it at your own pace. This time, Day 7 has no drink. You do it with your reasons, not a glass.',
    replyCoach: 'Your coach sees you had a slip. Not the details. Say as much or as little as you like.',
    replyOk: 'Good. Your new run starts now. [total free days] free days are already behind you.',
  },
} as const;
