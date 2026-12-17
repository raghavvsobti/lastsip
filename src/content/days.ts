/**
 * Days 1 to 7 copy, word for word from content/full_scripts_v2.md.
 * Video scene tables come from the generated copy tree (see ./videos.ts).
 */

export const PRIVACY_LINE = 'This card goes to whoever you share it with. Your name and drinking stay private.';
export const SHARE_BUTTON = 'Share my progress';
export const SHARE_NAME_TICK = 'Add the LastSip name to this card.';
export const VIDEO_DONE = 'Done';

export const day1 = {
  triggers: {
    title: 'My triggers',
    question: 'When do you drink most? Tick all that fit.',
    options: [
      'After work',
      'When I feel stressed',
      'When I feel bored',
      'With friends',
      'To help me sleep',
      'When I feel sad or low',
      'At weekends',
    ],
    other: 'Other',
    otherPlaceholder: 'Write your own',
    button: 'Save',
    reply:
      'Thank you. These are your triggers. Seeing a trigger is the first step to beating it. From Day 8, we send help before your usual drinking time.',
  },
  liar: {
    cards: [
      {
        title: 'The craving is a liar',
        body: [
          'A craving says: "You need this."',
          'Here is the truth. A drink only fixes the empty feeling the last drink left behind.',
          'And the craving fades on its own, whether you drink or not.',
        ],
      },
      {
        title: 'Your task for today',
        body: [
          'Keep drinking as normal today.',
          'But before your next drink, stop for a few seconds. Notice the craving. Ask yourself: "What is this feeling?"',
          'Is it stress? Tiredness? Boredom? Hunger?',
          'Give it a name. Then have your drink if you want it. That is all.',
        ],
      },
    ],
    button: 'Got it',
  },
  complete: {
    badge: 'Day 1: I see the trap',
    message:
      'Day 1 done. You saw the trap for what it is. That is where every way out starts. Day 2 opens in 12 hours. Tomorrow: five things people believe about alcohol. Are they true?',
    shareText: 'Day 1 of something good.',
  },
} as const;

export const day2 = {
  myths: {
    intro:
      'Here are 5 things people often believe about alcohol. For each one, tap True or False. There is no score. This is about the facts, not about being right.',
    options: { true: 'True', false: 'False' },
    items: [
      {
        myth: 'Alcohol helps me relax.',
        answer: 'False',
        replyFalse:
          'Right. Alcohol calms you for a short while. But as it wears off, your brain swings the other way. Many people feel more anxious the next day [NHS].',
        replyTrue:
          'Most people think so, and it does feel true in the moment. But the calm is short. As alcohol wears off, your brain swings the other way. Many people feel more anxious the next day [NHS].',
      },
      {
        myth: 'Alcohol helps me sleep.',
        answer: 'False',
        replyFalse:
          'Right. Alcohol helps you drop off faster. But it breaks up your sleep later in the night and cuts the deep, dreaming sleep your brain needs [NIAAA]. So you wake up tired.',
        replyTrue:
          'It feels that way, because you fall asleep faster. But alcohol breaks up your sleep later in the night and cuts the deep, dreaming sleep your brain needs [NIAAA]. That is why you wake up tired.',
      },
      {
        myth: 'Alcohol makes me fun.',
        answer: 'False',
        replyFalse:
          'Right. You were fun before you ever had a drink. Alcohol lowers your guard. It does not give you new jokes or a new personality.',
        replyTrue:
          'Lots of people feel this way. But the fun part is you. Alcohol only lowers your guard. Your humour, your stories and your warmth were there all along, and they stay when the alcohol goes.',
      },
      {
        myth: 'A drink a day is good for my heart.',
        answer: 'False',
        replyFalse:
          'Right. Some old studies said this, but they had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023].',
        replyTrue:
          'You are not alone. This idea was in the news for years. But the old studies had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023].',
      },
      {
        myth: "I'm in control. I'll stop whenever I want.",
        answerLine: 'No right answer here. You test this one on Day 7.',
        replyFalse: "Let's find out. On Day 7, you stop. This time, you'll know the truth about the trap.",
        replyTrue: "Let's find out. On Day 7, you stop. This time, you'll know the truth about the trap.",
      },
    ],
    closing: 'Well done. Each of these beliefs kept the trap shut. Now you know the facts. Next, a short video.',
    button: 'Watch the video',
  },
  complete: {
    badge: 'Day 2: I know the truth',
    message:
      'Day 2 done. Five beliefs checked. One bad deal seen clearly. You now know more about alcohol than most people. Day 3 opens in 12 hours. Tomorrow: what happens inside your body, and how it heals.',
    shareText: 'Day 2. Learning fast.',
  },
} as const;

export const day3 = {
  facts: {
    intro: 'Here is what gets better after your last drink. Everyone heals at their own pace.',
    cards: [
      { big: 'First weeks', line: 'Your sleep starts to settle, and you are less dried out.', tags: ['NIAAA', 'NHS'] },
      {
        big: 'First month',
        line: 'Fat in your liver starts to clear, and your blood pressure starts to fall.',
        tags: ['NHS'],
      },
      { big: 'First months', line: 'More energy, a brighter mood and a sharper memory.', tags: ['NIAAA'] },
      {
        big: 'Years',
        line: 'Lower risk of liver disease, heart disease and some cancers.',
        tags: ['WHO 2023', 'IARC 2024'],
      },
      {
        big: 'Even light drinking',
        line: 'In Europe, about half of the cancers caused by alcohol come from light or moderate drinking.',
        tags: ['WHO 2023'],
      },
    ],
    button: 'Next',
  },
  worry: {
    title: 'What worries me most',
    question: 'Which health risk worries you the most? Why?',
    helper: 'There is no wrong answer. It might be your liver, your heart, your sleep, your mood, or something else.',
    placeholder: 'Write it here...',
    button: 'Save',
    reply:
      'Thank you. Here is the good news about that worry. Your body starts to fix it the day you stop. You are 4 days away.',
  },
  complete: {
    badge: 'Day 3: I choose my body',
    message:
      'Day 3 done. You looked at the hard facts and the hopeful ones. Your body is ready to heal. Day 4 opens in 12 hours. Tomorrow: your own numbers. Most people are surprised.',
    shareText: 'Day 3. Choosing my health.',
  },
} as const;

export const day4 = {
  calculator: {
    title: 'What alcohol costs you',
    intro:
      'These numbers come from what you told us on Day 0. They are not here to make you feel bad. They show you what is about to come back to you.',
    perYearLabel: 'spent on alcohol each year',
    tenYearsLabel: 'spent on alcohol in 10 years',
    hangoverQuestion: 'How many mornings a month do you wake up feeling rough after drinking?',
    hangoverOptions: ['0', '1 to 3', '4 to 8', '9 to 15', 'More than 15'],
    hoursLabel: 'hours a year spent drinking or hungover. That is about [days per year] full days.',
    example: 'Example: 3 drinks a day at [example price] each adds up to [example total] a year.',
    reply:
      'Take a moment with these numbers. From Day 7, this money stays in your pocket. LastSip counts every bit you save.',
    button: 'Next',
  },
  goal: {
    title: 'What I will do with this money',
    question:
      'What will you do with the money you save? A trip, a gift for your family, savings, something you have wanted for years?',
    placeholder: 'My goal is...',
    priceLabel: 'How much does it cost? (optional)',
    button: 'Save my goal',
    reply:
      "Great goal. You'll see it on your Progress tab, with a bar that fills up as you save. Every day without a drink moves it forward.",
  },
  complete: {
    badge: 'Day 4: My money, my time',
    message:
      'Day 4 done. You know what alcohol costs you, in money and in mornings. Soon, both come back to you. Day 5 opens in 12 hours. Tomorrow: what to say when someone offers you a drink.',
    shareText: 'Day 4. Taking back my time.',
  },
} as const;

export const day5 = {
  push: {
    cards: [
      {
        title: 'Why do people push?',
        body: [
          "Most people won't care that you don't drink. Many won't even notice.",
          'But now and then, someone pushes. "Go on, have one." "You\'re no fun."',
          "Here's the thing. When you say no, some people start to think about their own drinking. That makes them uneasy. So they push you to join them.",
          "It's about them, not you.",
        ],
      },
      {
        title: "You don't owe anyone a reason",
        body: [
          "You don't need to explain. You don't need to argue. You don't need to make anyone else stop.",
          'A short, friendly no is enough. The more calm you are, the faster people move on.',
        ],
      },
    ],
    button: 'Show me how',
  },
  sayNo: {
    intro:
      'Here are 4 easy ways to say no. Swipe through them. Pick your favourite. Then say it out loud 3 times. Saying it out loud makes it feel natural when the moment comes.',
    lines: ["No thanks, I don't drink.", "I'm driving tonight.", 'I feel better without it.', "I'll have a juice, thanks."],
    pick: 'Make this my line',
    afterPick: 'Great choice. Now say it out loud 3 times. Smile when you say it.',
    saidButton: 'I said it 3 times',
    reply: "Well done. It's saved to your Tools tab, so it's always there when you need it.",
  },
  situations: {
    intro: 'Three real-life moments. Pick what you would do. There is a best answer for each, but no wrong person.',
    items: [
      {
        situation: 'Your boss offers you a drink at a work dinner.',
        options: [
          'Smile, say "No thanks", and order a soft drink.',
          'Take the drink so it isn\'t awkward.',
          'Tell the whole table your full story about alcohol.',
        ],
        best: 0,
        replies: [
          "Good choice. A smile and a short no is enough. Most people won't think twice about it.",
          "Lots of people feel that pull. But a short, friendly no is far less awkward than you think. Try this: smile, say 'No thanks', and order a soft drink.",
          "You don't owe anyone your story. A short, friendly 'No thanks' is enough. You decide who hears more, and when.",
        ],
      },
      {
        situation: 'A friend says, "Go on, one won\'t hurt."',
        options: ['"One always leads to more for me. No thanks."', 'Have one to keep them happy.', 'Get angry and walk away.'],
        best: 0,
        replies: [
          "Good choice. It's honest, it's calm, and it closes the topic. A good friend will let it go.",
          "That's a common move, and it's kind to want to please a friend. But one drink is how the trap opens again. Try this: 'One always leads to more for me. No thanks.'",
          "It's normal to feel annoyed. But anger keeps the topic going. A calm line ends it faster. Try this: 'One always leads to more for me. No thanks.'",
        ],
      },
      {
        situation: 'You feel left out at a party.',
        options: [
          'Get a soft drink to hold, find someone to talk to, and leave early if you want to.',
          'Have a drink so you fit in.',
          'Stay away from every party from now on.',
        ],
        best: 0,
        replies: [
          'Good choice. A glass in your hand stops most questions. A good talk makes the night. And leaving early is always allowed.',
          "Feeling left out is hard. But the drink won't fix it. It brings back the trap. Try this: grab a soft drink, find one person to talk to, and leave when you want.",
          "Taking a break from parties in the first weeks is fine. But you don't have to give up fun forever. Try this: grab a soft drink, find one person to talk to, and leave when you want.",
        ],
      },
    ],
    closing: "You're ready. You know what to say, and you know it's about them, not you.",
    button: 'Finish Day 5',
  },
  complete: {
    badge: 'Day 5: I know how to say no',
    message:
      "Day 5 done. You have your line, and you've practised it. When someone offers you a drink, you'll be ready. Day 6 opens in 12 hours. Tomorrow: your tools for cravings and sleep.",
    shareText: 'Day 5. Ready for anything.',
  },
} as const;

export const day6 = {
  breathing: {
    title: '5-5-5 breathing',
    intro:
      'This is your calm-down tool. Use it any time a craving hits. It takes about 75 seconds. Sit or stand. Let your shoulders drop.',
    start: 'Start',
    phases: { in: 'Breathe in', hold: 'Hold', out: 'Breathe out' },
    round: 'Round [1] of 5',
    voice: 'Breathe in through your nose. Hold it gently. Now let it out slowly through your mouth.',
    after:
      'Well done. Notice how you feel now, compared to a minute ago. This tool is always in your Tools tab, and it opens after every SOS script.',
    again: 'Do it again',
    done: 'Done',
  },
  sleep: {
    cards: [
      {
        title: 'Sleep without alcohol',
        body: [
          'The first few nights without alcohol are often hard. You might wake up a lot or have strange dreams. This is normal. It is your brain getting back to its own rhythm.',
          'It gets better. Most people find their sleep is deeper and more restful after a few weeks [NIAAA].',
        ],
      },
      {
        title: '4 habits for better sleep',
        body: [
          'Wake up at the same time every day, even at weekends.',
          'No screens for 1 hour before bed.',
          'No coffee, tea or energy drinks after 2 pm.',
          'Still awake after 20 minutes? Get up. Do something calm in low light. Go back to bed when you feel sleepy.',
        ],
        numbered: true,
        tags: ['NHS'],
      },
    ],
    button: 'Got it',
    badNights:
      "You've had 3 hard nights in a row. That's tough. Please talk to a doctor. Poor sleep is common after stopping alcohol, and a doctor knows how to help.",
    badNightsButtons: { doctor: 'Find a doctor', notNow: 'Not now' },
  },
  record: {
    title: 'Record your script',
    intro:
      "Hearing your own voice helps you believe the words. You'll read your main craving script out loud. LastSip saves it, and plays it when you tap SOS.",
    tips: [
      'Find a quiet spot.',
      "Hold the phone about a hand's width from your mouth.",
      "Read slowly and calmly, as if you're talking to a friend.",
      "It's fine to stumble. Keep going.",
    ],
    buttons: {
      record: 'Record',
      stop: 'Stop',
      play: 'Play back',
      again: 'Record again',
      save: 'Save',
      appVoice: 'Use the app voice instead',
    },
    replySaved: "Saved. Your voice is now your SOS script. You're ready for tomorrow.",
    replyAppVoice: 'No problem. The app voice plays your script. Record your own any time in the Tools tab.',
  },
  complete: {
    badge: 'Day 6: I am ready',
    message:
      'Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow is your last drink. Buy one drink only. Not a pack.',
    doctorLine:
      "Before tomorrow, check your doctor's plan. Follow it, even if it's different from what LastSip says. If your doctor gave you medicine to help you stop, do not have the Day 7 drink. Do Day 7 without it.",
    shareText: 'Day 6. Tomorrow is the big day.',
  },
} as const;

export const day7 = {
  closed: {
    title: 'Day 7 is waiting for you',
    body: [
      "You've done Days 1 to 6. Well done.",
      'Before Day 7, please see a doctor. For you, stopping alcohol all at once is dangerous. A doctor helps you stop safely.',
      'Do not stop suddenly before you see them. When your doctor gives you a plan, come back and tap "I have seen a doctor".',
    ],
    bodyOther:
      "You've done Days 1 to 6. Well done. Before Day 7, please see a doctor. Your answers show you need a doctor's help to plan stopping safely. When your doctor gives you a plan, come back and tap \"I have seen a doctor\".",
    bodyPregnantStopNow:
      "You've done Days 1 to 6. Well done. Before Day 7, please see a doctor or midwife. Keep not drinking. When they have seen you, come back and tap 'I have seen a doctor'.",
    buttons: { clinic: 'Find a clinic near me', seen: 'I have seen a doctor' },
  },
  beforeStart: {
    title: 'Before you start',
    intro: 'Today is Day 7. Three quick safety checks first.',
    doctorLine: "Your doctor's plan comes first today. If your doctor said not to drink, do this lesson without a drink.",
    doctorChoice: { withDrink: 'Do it with a drink', withoutDrink: 'Do it without a drink' },
    yes: 'Yes',
    no: 'No',
    q1: {
      text: 'In the last 3 days, did you drink a lot more than usual?',
      replyYes:
        "Thanks for being honest. Many people do this before a last drink. If you drank a lot every day this week, please talk to a doctor before you stop. If it was one or two big nights, go on, and watch for the danger signs this week.",
      buttonsYes: { goOn: 'Go on', doctor: 'Find a doctor' },
      replyGoOn: "Okay. Please tell someone you trust that you're stopping today. Keep the Emergency screen close this week.",
      replyNo: 'Good. Next question.',
    },
    q2: {
      text: 'Are you taking any medicine from a doctor to help you stop drinking?',
      replyYes:
        "Then do not have a drink today. Alcohol and many stop-drinking medicines are a dangerous mix [NHS]. You'll do today's lesson without a drink. Follow your doctor's plan.",
      replyNo: 'Thanks. One more.',
    },
    q3: {
      text: 'Will you drive in the next 12 hours?',
      replyYes: "Please don't drive after your drink. Do this lesson once you are home for the night.",
      buttonsYes: { later: "I'll do it later", home: "I'm home for the night" },
      replyNo: 'All set.',
    },
    button: 'Next',
  },
  getReady: {
    title: 'Today is the day',
    body: [
      'You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.',
      'Today, you have one last drink. Then you pour the rest away.',
    ],
    needIntro: 'Here is what you need:',
    need: [
      'One drink. Only one.',
      'A quiet place where nobody will interrupt you.',
      '20 minutes.',
      'Your phone on silent, with other apps closed.',
    ],
    noDrinkHint: 'No drink with you? Tap "I don\'t have a drink".',
    buttons: { ready: "I'm ready", noDrink: "I don't have a drink" },
    noDrinkBody: [
      'You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.',
      'Today, you do this lesson without a drink. That is the safe choice for you.',
      'You need a quiet place and 20 minutes. Put your phone on silent.',
    ],
  },
  reasons: {
    title: 'Why you are doing this',
    lead: 'On Day 0, you told us why you want to stop.',
    last: 'These are your reasons. Keep them in mind for the next few minutes.',
    button: 'Start the video',
  },
  promise: {
    title: 'My promise',
    intro: 'Read your promise out loud. Then sign it with your finger.',
    text: [
      'I am a non-drinker from today.',
      'I do not need alcohol to relax, to sleep or to have fun.',
      'I choose my health, my people and my future.',
    ],
    ownLineLabel: 'Add your own line (optional)',
    ownLinePlaceholder: 'For example: "I choose clear mornings with my kids."',
    signLabel: 'Sign here',
    buttons: { clear: 'Clear', sign: 'Sign my promise' },
    reply: 'Signed on [date] at [time]. Your counter starts now.',
  },
  celebration: {
    badge: 'Free',
    title: 'You did it',
    message: 'You are a non-drinker. Your body starts to heal tonight.',
    counter: 'Alcohol-free for [hours] hours',
    shareText: 'I reached a big goal today. Proud of myself.',
    button: 'Next',
  },
  staySafe: {
    title: 'Your first week: stay safe',
    body: [
      'Most people feel fine, or a little restless, in the first days.',
      'Some get mild shakes, sweats, a fast heartbeat or bad sleep. This is common [NHS]. If it bothers you, call your doctor.',
      "For the next 7 days, watch for danger signs. Call [local emergency number] straight away if you:",
    ],
    signs: [
      'have a fit (seizure)',
      'shake badly',
      "see or hear things that aren't there",
      'feel confused about where you are',
      'have chest pain',
    ],
    after: 'These signs are most common in the first few days. Watch for them all week [NHS].',
    doctorLine:
      "Keep following your doctor's plan. Take any medicine exactly as they told you. Go to every check-up they booked for you.",
    buttons: { contact: 'Add an emergency contact', ok: 'Got it' },
  },
  tonight: {
    title: 'Tonight',
    body: [
      'Eat a proper meal. Drink plenty of water.',
      'Go to bed at your usual time. Your night script plays 30 minutes before bed.',
      'Tomorrow morning, you wake up as a non-drinker.',
    ],
    button: 'Go to Home',
  },
} as const;
