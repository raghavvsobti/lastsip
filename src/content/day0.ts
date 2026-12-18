/**
 * Day 0 copy. Every string is copied word for word from
 * content/full_scripts_v3.md, section "Day 0" (tables are parsed, never retyped).
 * Do not edit here without editing the approved copy first (see docs/CONTENT.md).
 */
import { table } from './source';

/** Removes the `[advisor]` sign-off marks from table cells (never shown). */
const noAdvisor = (s: string) => s.replace(/\s*`\[advisor\]`/g, '').trim();

export const ageCheck = {
  title: 'How old are you?',
  field: 'Date of birth (day / month / year)',
  button: 'Next',
  underAgeReply:
    'Sorry, LastSip is for adults 18 and over. If you are worried about drinking, please talk to a doctor, a school nurse or an adult you trust.',
  underAgeButton: 'Close',
} as const;

export const dataConsent = {
  title: 'Your data stays private',
  intro: "You'll tell us about your drinking and your health. We treat this as health data.",
  bullets: [
    'We keep it safe and never sell it.',
    'Only you see your answers.',
    'Your coach sees your chats with them, and nothing else.',
    'Delete everything at any time, in Profile.',
  ],
  link: 'Read our privacy policy',
  tick: 'I agree to LastSip using my answers to give me help.',
  button: 'I agree',
} as const;

export const welcome = {
  title: 'Welcome to LastSip',
  body: [
    'People come here for many reasons. A rough morning. A comment from someone you love. A number on the scale. Or a quiet thought: drinking has turned into a habit, and you wonder how life feels without it.',
    "Every reason is a good reason to be here. You don't need to have decided anything yet.",
    "If drinking scares you, you're in the right place too. We check your safety first. We tell you straight away if you need a doctor.",
    'Here is how it works. One lesson a day for 7 days. About 20 minutes a day. Day 7 takes about 30. Pause any time. We save your place.',
    "You don't have to stop today. Keep your drinking as it is until Day 7. No need to drink more, either.",
    'Each day, you test one belief about alcohol against your own life.',
    'On Day 7, you have one last drink. Then you start life as a non-drinker. The choice stays yours the whole way.',
    "If you're pregnant, trying for a baby or breastfeeding, we ask about it in a moment. We help you plan the safest way to stop.",
    'First, a few quick questions to keep you safe.',
  ],
  smallPrint: 'LastSip does not replace a doctor.',
  button: "Let's start",
} as const;

/** "Drink picture: What counts as one drink?" (0.2 Q2, D.2, 0.6 field 2). */
export const drinkPicture = {
  title: 'What counts as one drink?',
  lead: 'One drink has about 10 grams of alcohol [WHO]. It is a small glass of beer (250 ml). Or a small glass of wine (100 ml). Or one shot of spirits (30 ml).',
  countIntro: 'Most drinks hold more than one. Here is how to count:',
  items: [
    'A small bottle of beer (330 ml): about 1 and a third drinks',
    'A pint of beer: about 2 drinks',
    'A 500 ml strong beer (8%): about 3 drinks',
    'A normal glass of wine (175 ml): about 2 drinks',
    'A large glass of wine (250 ml): about 2 and a half drinks',
    'A bottle of wine (750 ml): about 7 and a half drinks',
    'A bottle of spirits (700 ml): about 22 drinks',
  ],
  end: 'Add them up. Your best guess is fine.',
  button: 'Got it',
} as const;

export const auditC = {
  intro: 'Three quick questions. Doctors all over the world use them [Bush 1998] [Bradley 2007]. There are no wrong answers. Be honest. Only you see this.',
  questions: [
    {
      text: 'How often do you have a drink with alcohol in it?',
      options: ['Never', 'Once a month or less', '2 to 4 times a month', '2 to 3 times a week', '4 or more times a week'],
    },
    {
      text: 'On a day when you drink, how many drinks do you have?',
      helper: 'Tap the picture to see how many drinks are in your usual glass, bottle or pint.',
      options: ['1 or 2', '3 or 4', '5 or 6', '7 to 9', '10 or more'],
    },
    {
      text: 'How often do you have 6 or more drinks in one go?',
      options: ['Never', 'Less than once a month', 'Once a month', 'Once a week', 'Every day or almost every day'],
    },
  ],
  /** Line on top of Questions 1 to 3 for recent stoppers (last drink in the last 7 days). */
  recentStopLine: 'Answer for a normal week before you stopped.',
  button: 'Next',
} as const;

/** 0.2n, after "Never" on Question 1. */
export const whichFits = {
  title: 'Which fits you best?',
  options: [
    'I stopped drinking in the last 3 months.',
    'I stopped a while ago, and I want to stay stopped.',
    "I don't drink. I'm here for someone else, or to look around.",
  ],
  button: 'Next',
  replyStopped: 'Well done for stopping. LastSip helps you stay stopped. A few more questions first, to keep you safe.',
  replyNotDrinking:
    "Thank you for caring. LastSip is a 7-day course for people who drink and want to stop. Share it with someone, or read how to help someone you're worried about.",
  buttonsNotDrinking: { share: 'Share LastSip', help: 'How to help someone' },
  lastDrink: {
    title: 'When was your last drink?',
    helper: 'Your best guess is fine. We count your days free from this date.',
    button: 'Next',
  },
} as const;

/** "How to help someone who drinks" (from 0.2n). */
export const helpSomeone = {
  title: 'How to help someone who drinks',
  steps: [
    'Pick a calm time, when they are sober.',
    `Say what you've seen, kindly. "I've noticed you drink most nights. I'm worried about you."`,
    "Talk about how you feel. Don't call them names or labels.",
    'Offer help. "Want me to come with you to a doctor?"',
    "Don't expect one talk to change things. Ask again in a few weeks.",
    'Look after yourself too. Support groups for families exist in many countries.',
  ],
  warning: 'If they drink every day, tell them not to stop all at once without a doctor. For some people, stopping suddenly is dangerous [NHS].',
  buttons: { helplines: 'See helplines near me', share: 'Share LastSip with them' },
} as const;

export const safetyCheck = {
  intro:
    'Now a few quick questions. They keep you safe. For some people, stopping alcohol all at once is dangerous. For most people, it is safe. These questions tell us which group you are in. Please answer honestly. Only you see your answers.',
  questions: {
    s1: 'Do you ever drink in the morning to feel normal, or to steady your nerves?',
    s2: 'When you go without a drink, do your hands shake, or do you sweat a lot?',
    s3: 'Think of the last time you went 2 days in a row with no alcohol. How did you feel?',
    s4: 'Have you ever had a fit (seizure) when you stopped drinking? Or seen or heard things no one else saw or heard?',
    s5: 'Have you ever needed a detox, or been in hospital because you stopped drinking? This includes a bad confusion doctors call DTs.',
    s6: 'Do you have any of these? Tick each one you have.',
    s7: 'Are any of these true for you right now? Tick each one you have.',
    s8: 'Do you take sleeping pills, calming pills like diazepam, or strong painkillers like codeine, tramadol or morphine?',
    s8b: 'Do you take medicine for your mood, like an antidepressant?',
    s9: 'Do you use any other drugs, like cannabis, cocaine, speed or heroin?',
    s9b: 'Do you use heroin, other opioids, or sleeping or calming pills from outside a doctor, on most days?',
  },
  s3Options: [
    'I felt fine, or a bit restless',
    'I slept badly, but felt fine in other ways',
    'I had shaking, sweating, a racing heart, or felt sick',
    "I haven't gone 2 days without a drink in a long time",
  ],
  s6Options: ['Liver problems', 'Heart problems', 'Epilepsy', 'A mental health condition'],
  s7Options: ["I'm pregnant", "I'm trying to get pregnant", "I'm breastfeeding"],
  noneOfThese: 'None of these',
  helpers: {
    recentStop: 'Answer for the weeks before you stopped.',
    s6: 'Tick it if a doctor told you, or if you take medicine for it.',
    s8: 'Count them if you take them most days, from a doctor or not.',
  },
  yes: 'Yes',
  no: 'No',
  replyYes: 'Thank you for telling us. This helps us keep you safe.',
  replyNo: 'Thanks. Next question.',
  lastButton: 'Next',
} as const;

/** 0.3b Your mood: PHQ-2 (Questions 1 and 2) and GAD-2 (Questions 3 and 4). */
export const mood = {
  intro: 'Four quick questions about how you feel. Think about the last 2 weeks.',
  questions: [
    'In the last 2 weeks, how often have you had little interest or joy in doing things?',
    'In the last 2 weeks, how often have you felt down, sad or hopeless?',
    'In the last 2 weeks, how often have you felt nervous, anxious or on edge?',
    'In the last 2 weeks, how often have you been unable to stop or control worrying?',
  ],
  options: ['Not at all', 'On some days', 'On more than half the days', 'Nearly every day'],
  crisisLink: 'Thoughts of hurting yourself? Get support now',
  lastButton: 'See my result',
  oneMore: {
    title: 'One more question',
    body: 'We ask everyone with answers like yours. Your answer stays private.',
    question: "In the last 2 weeks, have you had thoughts you'd be better off dead, or of hurting yourself?",
    options: { yes: 'Yes', no: 'No', rather: "I'd rather not say" },
    replyNo: "Thank you for answering. Let's look at your result.",
    replyRather: "It's okay. If dark thoughts come, help is here day or night.",
    buttonsRather: { help: 'See where to get help', next: 'Continue' },
  },
  card: {
    title: "Let's look after how you feel too",
    lowMood: [
      'Thank you for answering. Your answers show your mood has been low for a while.',
      'This is common when drinking is part of life. It is not your fault, and it is not a weakness.',
    ],
    worry: 'Your answers show a lot of worry. Worry and drinking feed each other. Alcohol calms worry for a short while. Then the worry comes back, often stronger [NIAAA].',
    always: [
      "Please talk to a doctor about this. Low mood and worry have good treatments. You don't have to wait until you stop drinking to get help.",
      "For many people, mood and worry ease in the first 3 to 4 weeks without alcohol. If they don't, they need their own help. We check in with you again in 4 weeks [NICE CG115].",
      'Keep going with LastSip as well. The two go well together.',
    ],
    redBox: 'Thoughts of hurting yourself? Please talk to someone today.',
    redButton: 'Get support now',
    buttons: { clinic: 'Find a clinic near me', next: 'Continue' },
  },
} as const;

export const safeToContinue = {
  title: 'Good news',
  body: [
    'Your answers show you are able to follow this program at home.',
    'Do one lesson a day. After Day 7, watch for danger signs for one week. We show you what they are.',
    'If you ever feel unwell, tap the red SOS button on the Home screen. Then tap "I feel unwell".',
  ],
  button: 'Continue',
} as const;

/** 0.4b See a doctor first (`withdrawal` Body A, `medicine` Body B). */
export const seeDoctor = {
  title: 'Please see a doctor first',
  topLines: {
    s8: "You take medicine for sleep, calm or strong pain. Keep taking it the way your doctor said. Don't take more of it to get through a day without alcohol.",
    s9: 'Using other drugs as well as alcohol makes stopping riskier. Tell your doctor about every drug you use, so they plan a safe way to stop.',
    liverHeart: 'Stopping alcohol is good for your liver and your heart. Your doctor helps you do it safely.',
  },
  bodyA: [
    'Your body has got used to alcohol. This is not your fault. It happens when someone drinks a lot on most days.',
    'For you, stopping all at once is not safe. In some people it brings fits (seizures), or a serious confusion called DTs. Without treatment, this kills some people [NHS] [NICE CG100].',
    'A doctor makes this much less likely. They give you medicine to help you stop, and they check on you. This is called a detox. It is common, and doctors do it every day.',
  ],
  bodyAPastFit: 'You had a fit, DTs or a detox when you stopped before. This raises the risk the next time you stop. This is not your fault.',
  bodyB: [
    'You take medicine or drugs which slow down the brain. Alcohol adds to them. Together, they slow your breathing [NIAAA].',
    'Stopping alcohol is good for you. A doctor makes it safe. Some medicines need a new dose when you stop drinking',
    'Some people start to use more of them in place of alcohol. A doctor plans this with you.',
  ],
  planIntro: 'Here is your plan:',
  planA: [
    "Do one lesson a day. Keep drinking your usual amount until a doctor has a plan with you. Don't drink more, and don't stop on your own.",
    'See a doctor this week. Show them your doctor summary. It takes 10 seconds.',
    "Your doctor sets your stop day. Day 7 opens on the day your doctor's plan says.",
  ],
  planB: [
    "Do one lesson a day. If you want to stop drinking before you see your doctor, it is safe to do so. Don't stop or change your medicine on your own.",
    'See a doctor this week. Show them your doctor summary.',
    "Day 7 opens once you tell us your doctor's plan. On Day 7, you do the lesson without a drink.",
  ],
  closedLine: 'Day 7 stays closed until you tell us what your doctor said.',
  buttons: {
    summary: 'Show my doctor summary',
    clinic: 'Find a clinic near me',
    talked: "I've talked to a doctor",
    later: 'Remind me later',
  },
  link: 'Hard to get a doctor?',
  clinicTopLine: 'Here are places near you that help people stop drinking safely. Many helplines are free to call.',
  laterReply: "No problem. We'll remind you in 3 days. Days 1 to 6 stay open for you. Please don't stop drinking all at once before you talk to a doctor.",
  laterReplyB: "No problem. We'll remind you in 3 days. Days 1 to 6 stay open for you.",
} as const;

export type BabyFlagKey = 'pregnant_stop_now' | 'pregnant_dependent' | 'trying_stop_now' | 'trying_dependent' | 'bf_stop_now' | 'bf_dependent';
const babyRows = table('Day 0 > 0.4b See a doctor first > Baby flags (safety S7)');
const babyCell = (flag: BabyFlagKey, col: string) => {
  const r = babyRows.find((row) => row['Flag'] === `\`${flag}\``);
  if (!r) throw new Error(`Missing baby flag row ${flag}`);
  return noAdvisor(r[col]);
};
const babyCol = (col: string) =>
  Object.fromEntries((['pregnant_stop_now', 'pregnant_dependent', 'trying_stop_now', 'trying_dependent', 'bf_stop_now', 'bf_dependent'] as const).map((f) => [f, babyCell(f, col)])) as Record<BabyFlagKey, string>;

/** "Baby flags (safety S7)": top line, replacement line and 7.0a body per flag. */
export const babyFlags = {
  topLine: babyCol('0.4b or 0.4c top line'),
  replacement: babyCol('Replacement line'),
  closedBody: babyCol('7.0a body'),
  /** `already_stopped`, not on `withdrawal`, in place of every "keep drinking" line. */
  stoppedLine: "You've already stopped. Keep going. Today's lesson helps you stay stopped.",
  /** `already_stopped` on `withdrawal` (0.4d users). */
  stoppedWithdrawalLine: "You've stopped. Follow your doctor's advice, and keep watching for danger signs this week.",
} as const;

/** 0.4b-plan "What did your doctor say?". Options in order: medicine, clinic, taper, safeAlone, noPlan, notSeen. */
export const doctorPlan = {
  title: 'What did your doctor say?',
  body: 'Pick the one closest to your plan. A doctor, a nurse or an alcohol service all count.',
  options: [
    'Stop on a set day, with medicine to help me',
    'Stop in a clinic or hospital',
    'Cut down slowly first, then stop',
    "It's safe for me to stop on my own",
    "I don't have a plan yet",
    "I haven't talked to a doctor yet",
  ],
  under: 'Be honest here. This answer keeps you safe. Nobody else sees it.',
  dontKnow: "I don't know yet",
  medicine: {
    question: 'Which day is your first day with no alcohol?',
    replyDate: "Good. Day 7 opens on [date], in the no-drink version. Take your medicine exactly as your doctor said. Have your last drink when your doctor's plan says, not before.",
    replyNoDate: "Okay. Day 7 stays closed until you set the day. Tap 'Set my stop day' on Home when you know.",
  },
  clinic: {
    question: 'Which day do you go in?',
    replyDate: "Good. Keep drinking your usual amount until you go in, unless the clinic tells you something else. Don't drink more. When you're home, tap 'I'm home' on Home. Day 7 opens then, in the no-drink version.",
    replyNoDate: "Okay. Keep drinking your usual amount until you go in. Don't drink more. Tap 'Set my clinic day' on Home when you know.",
  },
  taper: {
    question: 'Which day is your last drink in the plan?',
    replyDate: "Good. Follow your doctor's amounts each day. Day 7 opens on [date], in the no-drink version. Shaky, sweaty or sick while you cut down? Call your doctor.",
    replyNoDate: "Okay. Follow your doctor's amounts each day. Day 7 stays closed until you set your stop day. Tap 'Set my stop day' on Home when you know.",
  },
  safeAlone: 'Good. Day 7 opens for you when you reach it. Watch for the danger signs for one week after your last drink. We show you what they are.',
  noPlan: 'Please ask your doctor for a plan. Day 7 stays closed until you have one. Days 1 to 6 stay open for you.',
  noPlanButtons: { summary: 'Show my doctor summary', clinic: 'Find a clinic near me', back: 'Back' },
  home: {
    stopDay: 'Your stop day: [date]. Day 7 opens in the morning.',
    setStopDay: 'Set my stop day',
    setClinicDay: 'Set my clinic day',
    imHome: "I'm home",
    taperLine: "Today: follow your doctor's amount.",
    passed: 'Your stop day has passed. Set a new one?',
  },
} as const;

/** 0.4b-help "Hard to get a doctor?". */
export const doctorHelp = {
  title: 'Hard to get a doctor?',
  intro: 'Many people wait for a doctor. Here is how to stay safe until you see one.',
  steps: [
    'Call a free alcohol helpline today. They help you find a detox near you.',
    'Ask a pharmacist. They help you find a service and check your medicines. Ask them about vitamin B1 (thiamine).',
    'Try an online or phone doctor, if your area has one.',
    "Keep drinking your usual amount until someone has a plan with you. Don't drink more.",
    'If you have to stop all at once (you run out, or you\'re ill), watch for shaking, sweating or confusion. If they come, tap SOS, then "I feel unwell".',
  ],
  end: "Please don't stop all at once on your own. For you, a sudden stop is not safe.",
  /** Gated (`recentStopShakesLine`): hidden until sign-off. */
  stoppedLine: "You've already stopped. Don't drink to ease the shakes. Call a doctor first.",
  medicineLine: "Stopping alcohol is safe for you. Don't stop or change your medicine on your own.",
  buttons: { helpline: 'Call a helpline', clinic: 'Find a clinic near me', summary: 'Show my doctor summary', back: 'Back' },
} as const;

/** Doctor summary (one page for a GP). Placeholders are filled on the device. */
export const doctorSummary = {
  title: 'Show this to your doctor',
  intro: 'I am using LastSip to stop drinking.',
  rows: {
    audit: 'AUDIT-C score: [score] out of 12',
    perDay: 'Drinks on a usual drinking day: [0.2 Q2 answer] (one drink = 10 g of alcohol)',
    perWeek: 'Drinks in a usual week: [drinks per week]',
    days: 'Days I drink: [0.2 Q1 answer]',
    twoDays: 'After 2 days without alcohol: [S3 answer, or "Not asked"]',
    safety: 'Safety answers: [every Yes answer and ticked box from S1 to S9b, in plain words]',
    mood: 'Mood (PHQ-2): [score] out of 6. Worry (GAD-2): [score] out of 6.',
    stopDay: 'My planned stop day: [date, or "Not set"]',
  },
  askIntro: "Please help me plan a safe stop. I'd like to ask about:",
  ask: ['Medicine to help me stop safely', 'Vitamin B1 (thiamine)', 'A liver blood test and my blood pressure', 'Medicine to help me stay stopped'],
  note: 'Made on your phone. We never send it anywhere unless you tap Save as PDF.',
  buttons: { full: 'Show full screen', pdf: 'Save as PDF', close: 'Close' },
} as const;

/** 0.4c Tell a doctor this week (`check` route). */
export const tellDoctor = {
  title: 'Stopping is safe for you. Tell a doctor too.',
  topLine: 'Good news. Your answers show stopping alcohol is safe for you. Day 7 opens as normal.',
  topLineStart: 'Good news. Your answers show stopping alcohol is safe for you.',
  pregnantDay7: "Day 7 opens once you tell us you've talked to your doctor or midwife.",
  reasons: {
    binge: 'You drink a lot on some days. Your body might find the first days without alcohol a bit rough. Ask a doctor for a liver blood test and a blood pressure check. Check again after a month without alcohol, and compare.',
    midMostDays: "You drink on most days. Some people feel shaky or sleep badly for a few days after they stop. Tell your doctor you're stopping this week.",
    liver: "Stopping alcohol is the best thing for your liver. You don't need to wait for Day 7. If you stop sooner, keep doing one lesson a day. On Day 7, you do the lesson without a drink.",
    heart: "Stopping alcohol helps your heart and your blood pressure. Tell your doctor you're stopping. Some heart medicines need a check.",
    epilepsy: "Keep taking your epilepsy medicine every day. Tell your doctor you're stopping alcohol.",
    epilepsyBinge: "Big drinking sessions raise the risk of a fit, during the session and the day after. Stopping is safe for you, and good for your epilepsy. Keep taking your epilepsy medicine every day. Tell your doctor this week you're stopping.",
    pastDetox: 'You had a fit, DTs or a detox when you stopped before. If you ever drink again for more than a day or two, talk to a doctor before you stop.',
    mental: "Alcohol often makes mood and worry worse over time. Stopping is good news for your mind. Tell your doctor or care team you're stopping.",
    moodMed: "Alcohol works against mood medicine. Stopping helps it work. Keep taking it as your doctor said, and tell them you're stopping at your next visit.",
    drugs: 'Tell your doctor about every drug you use. Stopping alcohol is still safe for you. If you notice you use more of something else, tell your coach or doctor.',
  },
  planIntro: 'Here is your plan:',
  plan: ['Do one lesson a day.', "Tell a doctor or pharmacist you're stopping, this week if you're able. Show them your doctor summary.", 'Day 7 opens as normal.'],
  buttons: { summary: 'Show my doctor summary', clinic: 'Find a clinic near me', next: 'Continue' },
  reply: "Great. Let's keep going.",
} as const;

/** 0.4d Let's keep you safe this week (recent stoppers on `withdrawal`). */
export const keepSafe = {
  title: "Let's keep you safe this week",
  body: [
    'You stopped drinking [N] days ago. Well done.',
    'Your answers show your body was used to alcohol. For you, the first week after stopping carries a risk. Fits (seizures) or a serious confusion called DTs most often start in the first 3 days. Some start later in the week [NICE CG100] [ASAM 2020].',
    'Please call a doctor or a helpline today. Tell them when you stopped and how much you drank. They check if you need medicine or a check-up.',
  ],
  /** Gated (`recentStopShakesLine`): hidden until sign-off. */
  shakesLine: "Don't drink to ease the shakes. Call a doctor first.",
  callIntro: 'Call [local emergency number] straight away if you:',
  buttons: { helpline: 'Call a helpline', clinic: 'Find a clinic near me', summary: 'Show my doctor summary', talked: "I've talked to a doctor" },
} as const;

export const yourWhy = {
  title: 'Your why',
  question: 'Why do you want to stop drinking? Write 1 to 3 reasons.',
  questionStopped: 'Why did you stop drinking? Write 1 to 3 reasons.',
  helper: 'Use your own words. Short is fine. Examples: my sleep, my Sundays, my kids, my health, my money, my anxiety, my training, my work.',
  boxes: ['Reason 1', 'Reason 2 (optional)', 'Reason 3 (optional)'],
  below:
    'We show you these reasons again on Day 7, and when cravings hit. Write them the way you would say them to a friend.',
  button: 'Save my reasons',
  reply: 'Saved. These are your reasons. Keep them close.',
} as const;

/** 0.6 Your numbers, six fields. Stepper values per serving are in src/logic/money.ts. */
export const yourNumbers = {
  title: 'Your numbers',
  intro: 'Six quick questions. They help us count your money, send help on the right days, and plan your Day 7. Your best guess is fine.',
  introStopped: 'Six quick questions about how you drank before you stopped. They help us count what you save and send help on the right days. Your best guess is fine.',
  fields: {
    drinkDays: {
      label: 'Which days do you usually drink?',
      helper: 'Tick each one. We send evening messages on these days.',
      helperStopped: 'Tick the days you used to drink. These evenings often feel hardest at first.',
      /** Monday first, as in the copy. */
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      varies: 'It changes from week to week',
    },
    servings: {
      label: 'In a normal week, how many of each do you have?',
      helper: 'Tap + for each one. We do the maths for you.',
      steppers: [
        'Cans or small bottles of beer (330 ml)',
        'Pints or big cans of beer (500 ml or more)',
        'Big cans of strong beer (500 ml, 8% or more)',
        'Glasses of wine (175 ml)',
        'Large glasses of wine (250 ml)',
        'Bottles of wine (750 ml)',
        'Shots of spirits (30 ml), on their own or in a mixed drink',
        'Bottles of spirits (700 ml)',
        'Other drinks',
      ],
      extraHelper: 'Count in drinks, not glasses. A pint of beer is about 2 drinks. A bottle of wine is about 7 and a half. Tap the picture to check.',
      live: 'About [drinks per week] standard drinks a week.',
      link: 'What is a standard drink?',
    },
    weeklySpend: {
      label: 'About how much do you spend on alcohol in a normal week?',
      helper: 'Add up drinks at home and when you go out. Use your local money.',
    },
    drinkingTime: {
      label: 'What time do you usually start drinking?',
      helper: 'On your drinking days, we send a short message one hour before this time, from Day 8.',
    },
    wakeTime: {
      label: 'What time do you usually wake up?',
      helper: 'We send your morning script at this time, from Day 8.',
    },
    bedTime: {
      label: 'What time do you usually go to bed?',
      helper: 'We send your night script 30 minutes before this time.',
    },
  },
  button: 'Save',
  reply: 'Saved. Next, pick your Day 7.',
} as const;

export const emergencyContact = {
  title: 'Add an emergency contact',
  body: 'Pick someone you trust. LastSip calls them when you tap "Call my emergency contact". We never message them without you.',
  fields: { name: 'Name', phone: 'Phone number' },
  buttons: { contacts: 'Choose from my contacts', save: 'Save', skip: 'Skip for now' },
  replySaved: 'Saved. [contact name] is your emergency contact.',
  replySkip: 'No problem. Add one whenever you like, in Profile.',
} as const;

const thirdRows = table('Day 0 > 0.7 Day 0 complete');
const third = (who: string) => {
  const r = thirdRows.find((row) => row['Who'] === who);
  if (!r) throw new Error(`Missing 0.7 row ${who}`);
  return r['Third paragraph'];
};

export const day0Complete = {
  title: 'Day 0 done',
  why: "You're doing this for: [reason 1].",
  day7: 'Your Day 7: [Day 7 weekday], [Day 7 date].',
  message: ['Day 1 opens at [Day 1 open time]. It takes about 20 minutes.', 'Tomorrow, you find out why the first drink of the evening feels so good, and where the good feeling comes from.'],
  third: {
    pregnant_stop_now: third('`pregnant_stop_now`'),
    pregnant_dependent: third('`pregnant_dependent`'),
    bf_stop_now: third('`bf_stop_now`'),
    bf_dependent: third('`bf_dependent`'),
    trying_stop_now: third('`trying_stop_now`'),
    trying_dependent: third('`trying_dependent`'),
    doctor: third('`withdrawal` or `medicine` route, no baby flag (also `already_stopped` on `withdrawal`)'),
    stopped: third('`already_stopped`, any other route'),
    everyone: third('Everyone else'),
  },
  tip: 'Best time for each lesson: before your first drink of the day. Your head is clear. We remind you at [lesson reminder time].',
  tipButton: 'Change the time',
  button: 'Close',
} as const;
