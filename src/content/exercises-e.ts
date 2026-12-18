/**
 * Version 3 ongoing exercises added after Day 7 (content/exercises_v2.md, O9 to O11) and the
 * small changes to O4, O5 and O8. Word for word from the approved file.
 */

export const firsts = {
  name: 'My firsts',
  minutes: '5',
  list: {
    title: 'My firsts',
    titleRound2: 'My next firsts',
    body: 'The first time you do something without a drink feels strange. After the first time, it gets easier. Which firsts are coming in the next 3 months?',
    chips: [
      'First Friday night',
      'First weekend',
      'First payday',
      'First brunch',
      'First client or work dinner',
      'First bad day at work',
      'First argument',
      'First party or wedding',
      'First holiday or trip',
      'First birthday',
      'First match night',
      'First evening home alone',
      'First piece of good news',
    ],
    other: 'Other',
    otherPlaceholder: 'Write your own',
    button: 'Next',
  },
  plan: {
    title: 'Your plan for each first',
    rowLabel: "If it's my [first], then I...",
    chips: [
      'Order my drink first',
      'Use my no line',
      'Leave at a set time',
      'Bring someone who knows',
      'Play my script before I go',
      'Message [support name]',
      'Plan a good thing for the next morning',
      'Other',
    ],
    dateLabel: 'When?',
    notSure: 'Not sure yet',
    helper: 'One line each is enough.',
    button: 'Save my firsts',
    reply: "Saved. Each first gets a reminder the day before. After you get through it, it's not a first any more.",
    fullPlan: 'Make a full plan',
  },
  after: {
    question: 'How did your first [first] go?',
    options: ['Easier than I thought', "Hard, but I didn't drink", 'I had a drink'],
    replyEasy: "One first done. It won't be a first again.",
    replyHard: 'One first done. The hard ones teach you the most. What helped?',
    done: 'Done',
  },
  /** First chips that offer "Make a full plan" (opens the Event planner with the chip set) and the event they map to. */
  bigEvents: {
    'First brunch': 'Brunch',
    'First client or work dinner': 'Client or work dinner',
    'First party or wedding': 'Party',
    'First holiday or trip': 'Holiday',
  } as Record<string, string>,
  homeCard: 'Any of your firsts coming up? Add a date.',
  homeButton: 'Open my firsts',
} as const;

export const valuesCheck = {
  name: 'Values check',
  minutes: '4',
  pick: {
    title: 'What matters to me',
    body: 'Pick the three things you care about most.',
    chips: ['Family', 'Health', 'Friends', 'Work', 'Learning', 'Faith', 'Fun', 'Being kind', 'Being honest', 'Nature', 'Making things', 'Being there for others', 'Other'],
    otherPlaceholder: 'Write your own',
    button: 'Next',
  },
  small: {
    rowLabel: "One small thing I'll do this week for [value]:",
    sliderLabel: 'How much does not drinking help with [value] now?',
    ends: ['0 = not at all', '10 = a lot'],
    button: 'Save',
    reply: 'Saved. This is why you stopped, on one screen. It shows on your SOS screen for 7 days.',
    replyLow: "Thanks for being honest. Some things take longer to come back. Want to talk it through with your coach?",
    lowButtons: { coach: 'Message my coach', done: 'Done' },
  },
  sosLine: 'For [value 1]: [action 1]',
} as const;

export const relapsePlan = {
  name: 'My plan if things go wrong',
  minutes: '5',
  title: 'My plan if things go wrong',
  body: 'Most people never need this. Having it ready makes a slip smaller and shorter.',
  f1: 'If I drink, the first person I tell is...',
  f2: 'If I drink two days in a row, I...',
  f2Chips: ['Call my doctor', 'Book a coach call', 'Redo Day 6 and Day 7', 'Go to a support group', 'Other'],
  f3: "My signs I'm heading back:",
  f3Chips: ['Skipping check-ins', 'Keeping alcohol at home', '"Only one" thoughts', 'Hiding it from people', 'Feeling low for weeks', 'Going back to old places', 'Other'],
  button: 'Save my plan',
  reply: "Saved. It sits in Tools. If your check-ins stop for a while, we'll show it to you.",
} as const;

/** O4 first run (Day 8), O5 helpers by event chip, O8.2 first clear weekend morning line. */
export const changes = {
  goodThingsFirstBody: 'Your evenings have hours back. Let\'s fill some of them with good things. What do you enjoy, or used to, or want to try?',
  goodThingsFirstHelper: 'Keep them small. A 20-minute walk counts. Put one in your old drinking time, and one in your first weekend.',
  eventHelpers: {
    Brunch: 'Many brunches have a soft-drinks price. Book it. It saves money, and nobody tops up your glass.',
    'Client or work dinner': "At a work dinner, people watch the host, not the host's glass. Order your own drink first. Look after their glass and the talk. Leave before the last round.",
    'Work trip': 'Hotel bars and airport lounges are big triggers for many people. Plan your first evening in the hotel before you pack.',
    'Match night': 'Pick your drink before kick-off. Eat before you go. Decide when you leave, win or lose.',
  } as Record<string, string>,
  firstWeekendLine: 'First clear weekend morning: [score] out of 10.',
} as const;
