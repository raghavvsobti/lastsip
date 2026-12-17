/**
 * The daily drink diary (D.1 to D.7) from content/exercises.md, word for word.
 * Placeholders such as [slider 1] are filled at render time by fill().
 */
export const diary = {
  d1: {
    title: 'Since last time',
    body: 'A quick, honest log. Only you see it.',
    question: 'Did you have any alcohol since your last lesson?',
    yes: 'Yes',
    no: 'No',
    replyNo: 'Thanks for logging. A day without alcohol is fine. Keep things as they are this week. No need to drink more, and no need to stop yet.',
    replyNoPregnantStopNow: 'Thanks for logging. A day without alcohol is the safest choice right now. Keep it going.',
    replyNoPregnantDependent: 'Thanks for logging. Please see your doctor or midwife in the next day or two. They help you stop safely.',
    extraLine04b: "If you usually drink every day and went without today, watch for shaking or sweating. If they come, tap SOS, then 'I feel unwell'.",
    next: 'Next',
  },
  d2: {
    title: 'What did you drink?',
    chips: ['Beer', 'Wine', 'Spirits', 'Cider', 'Cocktails or mixed drinks', 'Other'],
    stepperLabel: 'How many drinks in all?',
    helper: 'Count each small beer, small glass of wine or single shot as one. Tap the picture to check.',
    picture: 'One drink is a small glass of beer (250 ml). Or a small glass of wine (100 ml). Or one shot of spirits (30 ml).',
    more: 'More than 30',
    next: 'Next',
  },
  d3: {
    title: 'When and where?',
    timeLabel: 'What time did you have your first drink?',
    whereLabel: 'Where were you?',
    where: ['Home', "A friend's home", 'Bar or restaurant', 'Work event', 'Outside', 'Other'],
    withLabel: 'Who were you with?',
    with: ['On my own', 'Partner', 'Friends', 'Family', 'People from work', 'Other'],
    next: 'Next',
  },
  d4: {
    title: 'How did you feel?',
    slider1: 'Before your first drink',
    slider2: 'This morning, when you woke up',
    ends: ['0 = awful', '10 = great'],
    chipsLabel: 'Anything else this morning? Tick all that fit.',
    chips: ['Slept badly', 'Felt anxious', 'Headache', 'Hands shook', 'Had a drink in the morning', 'None of these'],
    save: 'Save',
    replyGap: 'Saved. You felt [slider 1] before and [slider 2] this morning. Keep an eye on that gap. We come back to it.',
    replyDefault: "Saved. Thanks for being honest. That's the hardest part of any log.",
  },
  d5: {
    title: "Let's check you're safe",
    body: [
      'Thank you for logging this. Shaky hands in the morning, a morning drink, or 10 or more drinks in a day are signs. They tell us your body has got used to alcohol.',
      "For you, stopping all at once without a doctor is not safe. Don't stop or cut down sharply on your own. Please see a doctor in the next few days.",
      "If the shaking is bad, or you feel confused or see things, tap SOS, then 'I feel unwell'.",
    ],
    bodyPregnant:
      "You're pregnant, so please call your doctor or midwife today. Don't wait. If you are still drinking, don't stop on your own. Ask them how to stop safely. If you have already stopped and have shaking, sweating, confusion or see things, tap SOS, then 'I feel unwell' now.",
    buttons: { clinic: 'Find a clinic near me', seen: 'I have seen a doctor', later: 'Remind me tomorrow', laterPregnant: 'Remind me in 3 hours' },
    replyLater: "Okay. We'll ask again tomorrow. Days 1 to 6 stay open for you.",
    replyLaterPregnant: "Okay. We'll ask again in 3 hours. Please don't wait for us.",
  },
  d6: {
    title: 'A quick word about this week',
    body: [
      'Your log shows more drinks than your normal week. Lots of people do this before a quit day. It feels like a last chance.',
      'Drinking more this week makes Day 7 harder on your body. It raises the risk of shakes and sweats when you stop.',
      "Please go back to your normal amount, slowly, over the next days. Don't stop sharply.",
      "If you've had 10 or more drinks a day for several days, please see a doctor before Day 7.",
    ],
    pregnantStopNow:
      "You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife. If you're pregnant now, please tell them how much you are drinking this week.",
    pregnantDependent:
      "You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two. If you're pregnant now, please tell them how much you are drinking this week.",
    buttons: { clinic: 'Find a clinic near me', gotIt: 'Got it' },
  },
  d7: {
    title: 'How is your mood?',
    body: "You've woken up feeling low two days in a row. Thank you for being honest about it. We'd like to check in.",
    question: "In the last two weeks, have you had thoughts that you'd be better off dead, or of hurting yourself?",
    options: { yes: 'Yes', no: 'No', rather: "I'd rather not say" },
    replyNo:
      'Thanks for telling us. Low mornings are common when drinking is part of the week. Mood often lifts in the first weeks after stopping. If low mood stays for more than 2 weeks, please talk to a doctor.',
    replyRather: "That's okay. If dark thoughts come, help is here any time.",
    buttonHelp: 'See where to get help',
    next: 'Next',
  },
} as const;
