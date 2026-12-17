/**
 * Day 0 copy. Every string is copied word for word from
 * content/full_scripts_v2.md, section "Day 0". Do not edit here without
 * editing the approved copy first (see docs/CONTENT.md).
 */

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
    'You want to stop drinking. That takes courage.',
    'Here is how this works. You do one short lesson a day for 7 days. Each lesson takes 20 to 30 minutes.',
    'You do not have to stop today. You do not have to change your drinking before Day 7. No need to drink more, either. Keep it as it is.',
    'Each day, we look at one thing people believe about alcohol. Then we check if it is true.',
    'On Day 7, you have one last drink. After that, you are a non-drinker.',
    'First, a few quick questions to keep you safe.',
  ],
  smallPrint: 'LastSip does not replace a doctor.',
  button: "Let's start",
} as const;

export const auditC = {
  intro:
    'Three quick questions. Doctors all over the world use them [WHO AUDIT]. There are no wrong answers. Be honest. Only you see this.',
  questions: [
    {
      text: 'How often do you have a drink with alcohol in it?',
      options: [
        'Never',
        'Once a month or less',
        '2 to 4 times a month',
        '2 to 3 times a week',
        '4 or more times a week',
      ],
    },
    {
      text: 'On a day when you drink, how many drinks do you have?',
      helper: 'Tap the picture to see what counts as one drink.',
      picture:
        'One drink is a small glass of beer (250 ml). Or a small glass of wine (100 ml). Or one shot of spirits (30 ml). Each has about 10 grams of alcohol [WHO].',
      options: ['1 or 2', '3 or 4', '5 or 6', '7 to 9', '10 or more'],
    },
    {
      text: 'How often do you have 6 or more drinks in one go?',
      options: [
        'Never',
        'Less than once a month',
        'Once a month',
        'Once a week',
        'Every day or almost every day',
      ],
    },
  ],
  neverReply:
    "It looks like you don't drink right now. That's great. LastSip is for people who want to stop. Tap below if you want to help someone else.",
  neverButton: 'Share LastSip',
  bandReplies: {
    low: "Thank you. You drink less than many people who use LastSip. Stopping now keeps it that way. Let's go on.",
    medium:
      'Thank you for being honest. Your drinking is at a level that harms health over time [WHO AUDIT]. The good news: you are here, and you are doing something about it.',
    high: 'Thank you for being honest. That is not easy. Your answers show heavy drinking. This is not a judgement. It tells us your body has got used to alcohol. The next questions matter for your safety.',
  },
  button: 'Next',
} as const;

export const safetyCheck = {
  intro:
    'Now 9 yes or no questions. They keep you safe. For some people, stopping alcohol all at once is dangerous. We need to know if you are one of them. Please answer honestly.',
  questions: [
    'Do you drink every day?',
    'Do you ever drink in the morning to feel normal or to steady your nerves?',
    'When you go without a drink, do your hands shake, or do you sweat a lot?',
    'Is it hard for you to sleep without a drink?',
    'Have you ever had a fit (seizure) when you stopped drinking? Or seen or heard things that were not there?',
    'Do you have liver problems, heart problems, or a mental health condition?',
    'Are you pregnant, or trying to get pregnant?',
    'Do you take medicine for sleep, anxiety or strong pain?',
    'Do you use any other drugs, like cannabis, cocaine, speed, heroin, or painkillers or sleeping pills not prescribed to you?',
  ],
  yes: 'Yes',
  no: 'No',
  replyYes: 'Thank you for telling us. This helps us keep you safe.',
  replyNo: 'Thanks. Next question.',
  lastButton: 'Next',
} as const;

/** 0.3b Your mood: the two PHQ-2 questions, then the mood card for a total of 3 or more. */
export const mood = {
  intro: 'Two quick questions about your mood. Think about the last 2 weeks.',
  questions: [
    'In the last 2 weeks, how often have you had little interest or joy in doing things?',
    'In the last 2 weeks, how often have you felt down, sad or hopeless?',
  ],
  options: ['Not at all', 'On some days', 'On more than half the days', 'Nearly every day'],
  crisisLink: 'Thoughts of hurting yourself? Get support now',
  lastButton: 'See my result',
  card: {
    title: "Let's look after your mood too",
    body: [
      'Thank you for answering. Your answers show your mood has been low for a while.',
      'That is common when drinking is part of life. It is not your fault, and it is not a weakness.',
      "Please talk to a doctor about your mood. Low mood has good treatments. You don't have to wait until you stop drinking to get help.",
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

export const seeDoctor = {
  title: 'Please see a doctor first',
  topLine: {
    pregnant_stop_now:
      "You're pregnant, so the safest choice is to stop drinking now. Your answers don't show your body has got used to alcohol, so it is safe for you to stop today. Please tell your doctor or midwife this week that you have been drinking.",
    pregnant_dependent:
      "You're pregnant, so the goal is to stop drinking soon, with help. Stopping all at once is also hard on your body and your baby if you drink a lot. Please see a doctor or midwife in the next day or two. They help you stop safely.",
  },
  q8Line: 'If you take medicine for sleep, anxiety or strong pain, ask your doctor how alcohol and stopping affect it.',
  q9Line:
    'Using other drugs as well as alcohol makes stopping riskier. Tell your doctor about every drug you use, so they plan a safe way to stop.',
  body: [
    'Your body has got used to alcohol. That is not your fault. It happens when someone drinks often.',
    'For you, stopping all at once is dangerous. It causes shaking and fits (seizures). In rare cases, it kills [NHS].',
    'A doctor helps you stop safely. They give you medicine and check on you. This is called a detox. It is common, and doctors do it every day.',
  ],
  bodyPregnantStopNow:
    'It is safe for you to stop today. Your doctor or midwife checks on you and your baby and gives you support. That is not your fault. It happens to many people.',
  bodyOther:
    "Your answers show you need a doctor's help to plan stopping. That is not your fault. Some health problems, pregnancy, and some medicines or drugs change how stopping affects your body. A doctor checks what is safe for you.",
  planIntro: 'Here is your plan:',
  plan: [
    'Do Days 1 to 6 now. Do not stop suddenly before you see a doctor.',
    'See a doctor before Day 7. Tell them you plan to stop drinking.',
    'Plan your Day 7 with your doctor. Follow their plan, not ours, if the two are different. If your doctor gives you medicine to help you stop, do not have the Day 7 drink. Do Day 7 without it.',
  ],
  closedLine: 'Day 7 stays closed until you tell us you have seen a doctor and have a plan.',
  buttons: {
    clinic: 'Find a clinic near me',
    seen: 'I have seen a doctor',
    later: 'Remind me later',
  },
  confirm: {
    text: 'Great. Did your doctor give you a plan for stopping?',
    yes: 'Yes, I have a plan',
    no: 'No, not yet',
    afterYes: "Good. Follow your doctor's plan. Day 7 opens for you when you reach it.",
    afterNo:
      "Please ask your doctor for a plan before Day 7. Day 7 stays closed until you have one. Tap 'I have a plan' when you do.",
    afterNoButtons: { plan: 'I have a plan', clinic: 'Find a clinic near me' },
  },
  planItem1: {
    pregnant_stop_now: 'Stop drinking now. Keep doing one lesson a day. The lessons help you stay stopped.',
    pregnant_dependent:
      "Don't stop suddenly on your own. Please see a doctor or midwife in the next day or two. They help you stop safely and soon.",
  },
  laterReply: "No problem. We'll remind you in 3 days. Days 1 to 6 stay open for you.",
  laterReplyPregnantDependent: "No problem. We'll remind you tomorrow. Days 1 to 6 stay open for you.",
} as const;

export const yourWhy = {
  title: 'Your why',
  question: 'Why do you want to stop drinking? Write 1 to 3 reasons.',
  helper: 'Use your own words. Short is fine. Examples: my kids, my health, my money, my sleep, my job.',
  boxes: ['Reason 1', 'Reason 2 (optional)', 'Reason 3 (optional)'],
  below:
    'We show you these reasons again on Day 7, and when cravings hit. Write them the way you would say them to a friend.',
  button: 'Save my reasons',
  reply: 'Saved. These are your reasons. Keep them close.',
} as const;

export const yourNumbers = {
  title: 'Your numbers',
  intro: 'Five numbers help us count your money and send help at the right time. Your best guess is fine.',
  fields: {
    drinksPerWeek: {
      label: 'How many drinks do you have in a normal week?',
      helper: 'Count each glass, bottle or shot as one.',
    },
    costPerDrink: {
      label: 'How much does one drink cost you?',
      helper: 'Use your local money. If it changes, put the usual price.',
    },
    drinkingTime: {
      label: 'What time do you usually start drinking?',
      helper: 'We send you a short message one hour before this time, from Day 8 onwards.',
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
  reply: 'All set. One last step.',
} as const;

export const emergencyContact = {
  title: 'Add an emergency contact',
  body: 'Pick someone you trust. LastSip calls them when you tap "Call my emergency contact". We never message them without you.',
  fields: { name: 'Name', phone: 'Phone number' },
  buttons: { contacts: 'Choose from my contacts', save: 'Save', skip: 'Skip for now' },
  replySaved: 'Saved. [contact name] is your emergency contact.',
  replySkip: 'No problem. Add one whenever you like, in Profile.',
} as const;

export const day0Complete = {
  message: 'Setup done. Day 1 opens in 12 hours. Until then, there is nothing to change. Go easy on yourself.',
  button: 'Close',
} as const;
