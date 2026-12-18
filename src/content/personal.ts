/**
 * Day 0 personal screens and the Day 6 and Day 7 additions of version 3: 0.2r, 0.6r, 0.6d, 0.6e,
 * 6.5d, 7.1a, 7.3b, the 7.4 additions, 7.4a, "Your 30 days" and the "My promise" Tools row.
 * Every string is copied word for word from content/full_scripts_v3.md (the fidelity test checks it).
 * Strings that hold a sentence the code swaps or leaves out are split at the swap.
 */

/** 0.2r Your result. */
export const auditResult = {
  zones: ['Lower', 'Above the health line', 'High'],
  title: 'Your score: [AUDIT-C score] out of 12',
  topLineStopped: 'This score is for how you drank before you stopped.',
  low: [
    'Thank you for answering.',
    'Your score sits below the line doctors use to flag a health risk [Bush 1998] [Bradley 2007].',
    'Lower is better. Even so, no amount of alcohol is risk-free for health [WHO 2023].',
    'You have less to undo. This week asks one question. How does your life look and feel when you don\'t drink at all?',
    'What you do with the answer is your choice.',
  ],
  medium: [
    'Thank you for being honest.',
    'Doctors use a score of 3 for women and 4 for men as the line for a health risk [Bush 1998] [Bradley 2007]. Yours is [AUDIT-C score].',
    'At this level, alcohol raises your risk of high blood pressure, liver disease and at least 7 kinds of cancer. The risk goes up with each drink [WHO 2023].',
    'Weekend drinks count too. A few big nights a month add up.',
    // Paragraph 4 is two parts: the first sentence swaps for `already_stopped`.
    ['The best thing for your health is to stop.', "You're early, and your body starts to repair within weeks. In one study, regular drinkers who stopped for one month saw their blood pressure go down and lost a little weight [Mehta 2018]."],
    "You're here, and you're already doing something about it. The choice is yours. This week gives you the facts to make it.",
  ],
  mediumStoppedSwap: 'Stopping was the best thing for your health.',
  high: [
    'Thank you for being honest. Not everyone finds this easy.',
    'Your score is in the top band. Your answers show heavy drinking [Bush 1998]. This is not a judgement. It is a number, and numbers change.',
    'At this level, alcohol raises your risk of high blood pressure, liver disease and at least 7 kinds of cancer [WHO 2023].',
    'The good news: the body starts to repair when drinking stops. Fatty liver often goes back to normal within weeks [NHS].',
    "The next questions check how to make your stop safe. For some people, stopping all at once isn't safe, and a doctor helps them stop safely [NHS].",
  ],
  world: 'Did you know? About half of men and about 2 in 3 women in the world did not drink any alcohol in the past year [WHO 2024].',
  uae: 'Did you know? In the UAE, [advisor: share of adults who did not drink in the past year, from the WHO country profile] adults did not drink any alcohol in the past year.',
  button: 'Next',
} as const;

/** 0.6r Your week in numbers (behind feature.normsCard). */
export const normsCard = {
  title: 'Your week in numbers',
  lines: [
    'You have about [drinks per week] standard drinks a week.',
    'Compared with adults in the US, you drink more than about [percentile] in 100 [ARG 2020]',
    'Many adults drink much less than this. Many don\'t drink at all [WHO 2024].',
  ],
  button: 'Next',
} as const;

/** 0.6d Pick your Day 7, the Home card and the Profile line. */
export const pickDay7 = {
  title: 'Pick your Day 7',
  body: [
    'Day 7 is your last drink, or your first day with none. You pick the date.',
    'Two tips:',
  ],
  tips: [
    'Pick a day you usually drink. Then the evenings after it are real tests, and you face them with your plan ready.',
    'Look at the 3 days after it. Pick a date with no party, brunch or work dinner in those days.',
  ],
  helper: 'Days 1 to 6 come first, one a day. The earliest date is [earliest Day 7 date].',
  button: 'Set my Day 7',
  reply: 'Your Day 7 is [Day 7 weekday], [Day 7 date]. We remind you the day before. Change it any time in Profile.',
  next: 'Next',
  home: {
    title: 'Move your Day 7?',
    body: "Day 6 isn't done yet. Give yourself time. Pick a new date for Day 7.",
    buttons: { pick: 'Pick a new date', keep: 'Keep it' },
  },
} as const;

/** 0.6e Two numbers worth knowing. */
export const healthNumbers = {
  title: 'Two numbers worth knowing',
  topDoctor: "You're seeing a doctor anyway. Ask for both checks at the same visit.",
  topPregnant: 'Your doctor or midwife checks your blood pressure at your visits. Ask them about a liver test too.',
  intro: 'Alcohol raises blood pressure and harms the liver, often with no signs for years [NHS].',
  checksIntro: 'Two quick checks show where you are today:',
  checks: [
    { label: 'Blood pressure.', text: 'Many pharmacies check it in a few minutes.' },
    { label: 'A liver blood test.', text: 'Ask a doctor or a lab for "liver function tests, with GGT".' },
  ],
  after: [
    "Get them before Day 7 if you're able. Then check again about a month after your last drink, and see the change. In one study, regular drinkers who stopped for a month saw their blood pressure go down [Mehta 2018].",
    'One thing to know: a normal result does not mean alcohol is safe for you. No amount of alcohol is risk-free for health [WHO 2023].',
    'Only you see these numbers.',
  ],
  fields: { bp: 'Blood pressure', top: 'top number', bottom: 'bottom number', ggt: 'Liver test (GGT)', unit: 'U/L', date: 'Date of the test' },
  buttons: { save: 'Save my numbers', remind: 'Remind me to book', skip: 'Skip for now' },
  replySaved: 'Saved. About 4 weeks after your last drink, we ask again, so you see the change.',
  replyRemind: 'Done. We remind you tomorrow morning.',
  replySkip: 'No problem. Find this any time in Profile, under My health numbers.',
  high: 'This blood pressure is high. Please show it to a doctor this week [NHS].',
  urgent: '180/120 or higher: please call your doctor or a helpline today. Chest pain, a bad headache or trouble seeing as well? Call [local emergency number] [NHS].',
  next: 'Next',
} as const;

/** 6.5d Your Day 7. */
export const confirmDay7 = {
  title: 'Your Day 7',
  body: 'Your Day 7 is [Day 7 weekday], [Day 7 date]. Still a good day? A good Day 7 has:',
  bullets: [
    'no party, brunch, wedding or work dinner in the 3 days after it',
    'an evening at home, with no driving',
    'a quiet 30 minutes for the lesson',
  ],
  buttons: { keep: 'Keep [Day 7 weekday]', other: 'Pick another day', tomorrow: 'Tomorrow' },
  pickerLabel: 'Your Day 7',
  pickerLine: 'Pick a day in the next 7 days.',
  reply: "Day 7 is on [Day 7 weekday], [Day 7 date]. Until then, keep your week as it is. Don't stock up.",
  next: 'Next',
} as const;

/** 7.1a Quick check. */
export const quickCheck = {
  title: 'Quick check',
  question: 'Any party, brunch, wedding or work dinner in the next 3 days?',
  no: 'No',
  yes: 'Yes',
  replyNo: 'Good. A quiet start makes the first days easier.',
  replyYes: 'Big events in the first days are a common time to slip [Marlatt and Gordon 1985]. Move Day 7 to a quieter day, or go on with an event plan.',
  buttonsYes: { move: 'Move Day 7', plan: 'Go on with a plan' },
  replyPlan: 'Okay. After today, open the Event planner in Tools and plan it. Order your own drink first, and set a time to leave.',
  next: 'Next',
} as const;

/** 7.3b Pour it away. */
export const pourAway = {
  title: 'Pour it away',
  topTaper: "Your doctor's plan comes first. Keep only what your plan needs. Pour the rest away on your stop date, [doctorPlan.date].",
  topDoctor: "Your doctor's plan comes first. If it tells you to keep anything, keep only this.",
  bodyDrink: [
    'You poured away your last drink. Now clear the rest. Alcohol in the house makes a hard evening harder.',
    "Go to each place on this list. Bring the alcohol to the sink. Pour it away. Don't taste it.",
  ],
  bodyNoDrink: 'This is your act for today. Go to each place on this list. Bring the alcohol to the sink. Pour it away, one by one. Watch it go.',
  checklistLabel: 'Places from Day 4',
  another: 'Another place',
  anotherField: 'Where?',
  options: ['Poured away', 'Gave it away', 'Someone took it', 'Not mine'],
  replyNotMine: "Ask the owner to keep it out of sight, somewhere you don't go.",
  tick: 'No alcohol at home',
  tickLine: 'Then open your fridge and look at the space. Tomorrow, fill it with a drink you like.',
  buttons: { done: 'Done', later: "I'll do it later today" },
  replyDone: 'Done. Your home is clear. Tonight is easier already.',
  replyLater: "Okay. It's on your 24-hour plan. Do it before [usual drinking time].",
  next: 'Next',
} as const;

/** 7.4 additions: the link and the empty slip line (the practice sentence is `days.tryWords.practice`). */
export const promiseExtras = {
  link: "I'm not sure about forever",
  emptySlip: 'Keep a slip plan. You hope never to use it.',
  signed: 'Signed on [date] at [time].',
  /** Tools row "My promise". */
  tools: { label: 'My promise', line: 'Your promise and your slip plan.', action: 'Open', edit: 'Edit my slip plan', save: 'Save' },
} as const;

/** 7.4a Start with 30 days (behind feature.thirtyDayPromise). */
export const thirtyDay = {
  title: 'Start with 30 days',
  body: [
    'Fair. Forever is a big word. Start with 30 days.',
    'For 30 days, you live as a non-drinker. LastSip tracks your sleep, money, mood and mornings.',
    'On Day 30, you look at your own results. Then you decide what comes next, with your facts, not old beliefs.',
    'In one study, people who took a month off alcohol were drinking less six months later.',
  ],
  /** Gated: `feature.deVisserSecondSentence`. */
  deVisser: 'This held for people who slipped during the month too.',
  buttons: { make: 'Make it 30 days', back: 'Back to my promise' },
  firstLine: 'For the next 30 days, I live as a non-drinker.',
  reply: 'Signed on [date] at [time]. Your 30 days start now. On [Day 30 date], we look at your results together.',
} as const;

/** "Your 30 days" (30-day promisers, replaces the Day 30 milestone). */
export const yourThirtyDays = {
  title: 'Your 30 days',
  intro: '30 days ago, you made a promise for one month. Here is what changed.',
  money: '[money saved] saved.',
  freeDays: 'Free days: [total free days] out of 30.',
  reasonsIntro: 'Your reasons from Day 0:',
  next: 'What comes next?',
  buttons: { forever: 'Make it my promise for good', again: 'Another 30 days', coach: 'Talk to my coach first' },
  replyForever: 'Done. Your promise now reads "I am a non-drinker." Signed on [date].',
  replyAgain: 'Okay. 30 more days, starting now. We look again on [Day 30 date].',
  replyCoach: 'Good idea. Your coach sees your 30 days before the chat.',
  foreverLine: 'I am a non-drinker from today.',
} as const;
