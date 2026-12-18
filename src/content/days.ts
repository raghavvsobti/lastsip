/**
 * Days 1 to 7 copy, word for word from content/full_scripts_v3.md.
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
        /** All six baby flags and `already_stopped`: first line = the flag's replacement line, then these. */
        bodyNoDrink: [
          'Before you reach for a drink, stop for a few seconds. Notice the craving. Ask yourself: "What is this feeling?"',
          'Is it stress? Tiredness? Boredom? Hunger?',
          'Give it a name. That is all.',
        ],
      },
    ],
    button: 'Got it',
  },
  complete: {
    badge: 'Day 1: I see the trap',
    message:
      'Day 1 done. You saw how the trap works. Every way out starts here. Day 2 opens in 12 hours. Tomorrow: seven things people believe about alcohol. Which ones hold up?',
    shareText: 'Day 1 of something good.',
  },
} as const;

export type MythAnswer = 'true' | 'half' | 'false';

export const day2 = {
  myths: {
    intro:
      'Here are 7 things people often believe about alcohol. For each one, tap True, Half true or False. There is no score. Some of these hold a bit of truth. We show you which part.',
    options: { true: 'True', half: 'Half true', false: 'False' },
    /** Dropped from Myth 1 and 2 replies for the six baby flags and `already_stopped`. */
    testSentence: ' Check it with your next-morning test.',
    items: [
      {
        myth: 'Alcohol helps me relax.',
        answer: 'Half true',
        replies: {
          half: 'Spot on. A drink calms you for an hour or two. As it wears off, your brain swings the other way. Many people feel more on edge the next day [NHS]. So the calm tonight costs you calm tomorrow. Check it with your next-morning test.',
          true: 'It feels true, and for an hour or two it is. Then your brain swings the other way. Many people feel more on edge the next day [NHS]. So the calm tonight costs you calm tomorrow. Check it with your next-morning test.',
          false: 'Partly right. A drink does calm you for an hour or two. Then your brain swings the other way. Many people feel more on edge the next day [NHS]. So the calm tonight costs you calm tomorrow. Check it with your next-morning test.',
        },
      },
      {
        myth: 'Alcohol helps me sleep.',
        answer: 'Half true',
        replies: {
          half: 'Spot on. Alcohol helps you drop off faster. Later in the night, it wakes you up and cuts your dream sleep [NIAAA]. So you wake up tired. Check it with your next-morning test.',
          true: 'It feels true, because you fall asleep faster. But later in the night, alcohol wakes you up and cuts your dream sleep [NIAAA]. So you wake up tired. Check it with your next-morning test.',
          false: 'Partly right. Alcohol does help you drop off faster. But later in the night, it wakes you up and cuts your dream sleep [NIAAA]. So you wake up tired. Check it with your next-morning test.',
        },
      },
      {
        myth: 'Alcohol makes me fun.',
        answer: 'Half true',
        replies: {
          half: 'Spot on. A drink lowers your guard, so talking feels easier for an hour. But your jokes and your warmth were yours all along. Your first few sober nights out feel a bit stiff. For many people, this eases after a few nights. Then you remember every talk, and you go home when you want.',
          true: 'Lots of people feel this way. A drink lowers your guard, so talking feels easier for an hour. But the fun part is you. Your first few sober nights out feel a bit stiff. For many people, this eases after a few nights. Then you remember every talk, and you go home when you want.',
          false: 'Right, mostly. A drink does lower your guard, so talking feels easier for an hour. But the fun part is you. Your first few sober nights out feel a bit stiff. For many people, this eases after a few nights. Then you remember every talk, and you go home when you want.',
        },
      },
      {
        myth: 'A drink a day is good for my heart.',
        answer: 'False',
        replies: {
          false: 'Right. Some old studies said this, but they had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023].',
          true: 'You are not alone. This idea was in the news for years. But the old studies had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023].',
          half: 'Not quite. Some old studies said a little alcohol helped the heart. Those studies had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023].',
        },
      },
      {
        myth: 'I need to drink to do well at work.',
        answer: 'False',
        replies: {
          false: "Right. In some jobs, drinks are part of the culture. Client dinners. Team nights. A toast to close a deal. But nobody remembers who had the third glass. People remember who listened, who knew their kids' names, and who kept the talk going. Lots of people at work dinners don't drink. Some for health, some for faith, some because they drive, and some for no reason at all. On Day 5, you practise what to say.",
          true: "Lots of people feel this, most of all in sales and client jobs. In some jobs, drinks are part of the culture. But nobody remembers who had the third glass. People remember who listened, who knew their kids' names, and who kept the talk going. Lots of people at work dinners don't drink. Some for health, some for faith, some because they drive, and some for no reason at all. On Day 5, you practise what to say.",
          half: "Half right. In some jobs, drinks are part of the culture. The drinking is not the part people remember. People remember who listened, who knew their kids' names, and who kept the talk going. Lots of people at work dinners don't drink. Some for health, some for faith, some because they drive, and some for no reason at all. On Day 5, you practise what to say.",
        },
      },
      {
        myth: 'A few glasses at the weekend is harmless.',
        answer: 'False',
        replies: {
          false: 'Right. Fewer drinks means lower risk. But lower is not zero. Even light drinking adds to cancer risk [WHO 2023]. You see more on Day 3. In one study, even a small amount of alcohol made the body recover less well during sleep [Pietilä 2018]. And a few glasses on Saturday often cost you Sunday morning. Less is better. None is best.',
          true: 'Most people think so. Fewer drinks does mean lower risk. But lower is not zero. Even light drinking adds to cancer risk [WHO 2023]. You see more on Day 3. In one study, even a small amount of alcohol made the body recover less well during sleep [Pietilä 2018]. And a few glasses on Saturday often cost you Sunday morning. Less is better. None is best.',
          half: 'Half right. Fewer drinks means lower risk. But lower is not zero. Even light drinking adds to cancer risk [WHO 2023]. You see more on Day 3. In one study, even a small amount of alcohol made the body recover less well during sleep [Pietilä 2018]. And a few glasses on Saturday often cost you Sunday morning. Less is better. None is best.',
        },
      },
      {
        myth: "I'm in control. I'll stop whenever I want.",
        answerLine: 'No right answer here. You test this one this week.',
        reply: "Let's test it. This week, notice each drink. Did you decide to have it? Or was it in your hand before you thought about it? A habit feels like a choice from the inside. On Day 7, you make a true one.",
        replyNoDrink: "Let's test it. This week, notice each urge to drink. Did it come from a choice? Or from habit, before you thought about it? A habit feels like a choice from the inside. On Day 7, you make a true one.",
      },
    ],
    closing: 'Well done. Some of these beliefs hold a bit of truth. None of them tells the whole story. Next, a short video.',
    button: 'Watch the video',
  },
  complete: {
    badge: 'Day 2: I know the truth',
    message: 'Day 2 done. Seven beliefs checked. Your scale, weighed by you. Day 3 opens in 12 hours. Tomorrow: what happens inside your body, and how it heals.',
    shareText: 'Day 2. Learning fast.',
  },
} as const;

/** 2.2a Your scale (Day 2) and the same question on 6.0 (Day 6). Options are in the order takes, even, gives, unsure. */
export const scale = {
  title: 'Your scale',
  body: 'The video put three small things on one side and a pile on the other. You know your life better than we do. For you, which side is heavier right now?',
  options: ['What alcohol takes', 'About even', 'What alcohol gives', "I'm not sure yet"],
  replies: {
    takes: 'Thank you. You weighed it yourself. Next, you test one belief, then add your own things to the scale.',
    even: 'Fair enough. Many people feel this at the start. This week, you add your own data to both sides. We ask you again on Day 6.',
    gives: 'Thank you for being honest. Keep going anyway. Your next-morning test gives you your own numbers. We ask you again on Day 6.',
    unsure: 'Not sure is a fine place to start. Your next-morning test and your diary add real data. We ask you again on Day 6.',
  },
  button: 'Next',
} as const;

export const day3 = {
  facts: {
    intro: 'First, one fact many people miss. Then, what gets better after your last drink. Everyone heals at their own pace.',
    cards: [
      {
        big: 'Even light drinking',
        line: 'In Europe, about half of the cancers caused by alcohol come from light or moderate drinking. Less is better. None is best.',
        tags: ['WHO 2023'],
      },
      { big: 'First weeks', line: 'The first nights are often rough. Within a few weeks, your sleep starts to settle.', tags: ['NIAAA', 'Brower 2001'] },
      { big: 'First month', line: 'Fat in your liver starts to clear, and your blood pressure starts to fall.', tags: ['NHS', 'Mehta 2018'] },
      { big: 'First months', line: 'After a flat patch for some people, more energy, a brighter mood and a sharper memory.', tags: ['NIAAA'] },
      { big: 'Years', line: 'Lower risk of liver disease, heart disease and some cancers.', tags: ['WHO 2023', 'IARC 2024'] },
    ],
    button: 'Next',
  },
  /** 3.3 What I want to protect (replaces "What worries me most"). Saved as `protect.text`. */
  worry: {
    title: 'What I want to protect',
    question: 'Which part of your health do you most want to look after? Who is it for?',
    helper: 'For example: my heart, so I see my kids grow up. My sleep, so I have energy at work. My mood, for me.',
    placeholder: 'I want to protect...',
    button: 'Save',
    reply: "Saved. You wrote: '[protect text]'. Some things heal in weeks. Some risks fall over years. All of them start on the day you stop.",
    /** Empty answer: the reply drops the second sentence. */
    replyEmpty: ['Saved.', 'Some things heal in weeks. Some risks fall over years. All of them start on the day you stop.'],
    link: "Worried about a symptom now? See a doctor. Don't wait for Day 7.",
  },
  complete: {
    badge: 'Day 3: I choose my body',
    message:
      'Day 3 done. You looked at the hard facts and the hopeful ones. Your body is ready to heal. Day 4 opens in 12 hours. Tomorrow: your own numbers, in money and in time.',
    shareText: 'Day 3. Choosing my health.',
  },
} as const;

/** 3.4a, 4.4a, 5.4a and 6.5a Try the words (Days 3 to 6). */
export const tryWords = {
  title: 'Try the words',
  body: 'Say this once, out loud or in your head.',
  big: '"I am becoming a non-drinker."',
  /** Small line under the big text, by day. */
  lines: {
    3: 'First time. It feels strange for most people. Say it anyway.',
    4: 'Yesterday, you gave it [last rating] out of 10. Say it again.',
    5: 'Say it, then say your no line straight after.',
    6: 'Last practice before Day 7.',
  },
  /** Small line when the day before was skipped (Day 4), or no no-line is saved yet (Day 5). */
  linesFallback: { 4: 'Say it again.', 5: 'Say it once more.' },
  question: 'How true does it feel right now?',
  ends: ['0 = not true at all', '10 = completely true'],
  buttons: { save: 'Save', skip: 'Skip today' },
  replies: {
    low: 'Thanks for being honest. Low numbers are normal at the start. Words feel strange before they feel true. Keep saying them.',
    mid: 'Good. Each day you say it, it feels a bit more like you.',
    high: 'Good. The words are starting to fit you.',
  },
  compare: {
    up: 'Up from [last rating] yesterday.',
    same: 'Same as yesterday. Keep going.',
    down: 'Down from [last rating] yesterday. Hard days happen. Say it again tomorrow.',
  },
  /** Added to the 7.4 reply after signing. */
  practice: 'Your practice: Day 3, [rating] out of 10. Day 6, [rating] out of 10.',
} as const;

export const day4 = {
  calculator: {
    title: 'What alcohol costs you',
    intro: 'These numbers come from what you told us on Day 0. They are not here to make you feel bad. They show you what comes back to you.',
    yourNumbers: 'You told us: [drinks per week] drinks a week at about [cost per drink] each. Over a year, the drinks alone come to [drinks money per year].',
    extrasQuestion: 'What else does a drinking night cost you? Taxis, rounds for friends, late food, the takeaway the next morning. Your best guess, per week.',
    extrasPlaceholder: 'For example: [example extras]',
    extrasButtons: { add: 'Add', skip: 'Skip' },
    perYearLabelExtras: 'spent each year on drinks plus the extras',
    tenYearsLabelExtras: 'spent in 10 years on drinks plus the extras',
    perYearLabel: 'spent on alcohol each year',
    tenYearsLabel: 'spent on alcohol in 10 years',
    hangoverQuestion: 'How many mornings a month do you wake up feeling rough after drinking?',
    hangoverOptions: ['0', '1 to 3', '4 to 8', '9 to 15', 'More than 15'],
    hoursValue: 'about [hours per year]',
    hoursLabel: 'hours a year with a drink in your hand, or feeling rough the morning after. About [days per year] full days. You keep the evenings. You lose the rough mornings.',
    reply: 'Take a moment with these numbers. From Day 7, you keep this money. LastSip counts every bit you save.',
    replyDoctor: 'Take a moment with these numbers. From the day you stop, you keep this money. LastSip counts every bit you save.',
    replyStopped: 'Take a moment with these numbers. Since you stopped, you keep this money. LastSip counts every bit you save.',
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
          "Some people won't notice you're not drinking. Your close friends will. They notice because they care.",
          'Now and then, someone pushes. "Go on, have one." "You\'re no fun."',
          'People push for lots of reasons. Habit. Wanting the night to feel the same as always. Not wanting to drink alone. In many groups, a drink together says "you\'re one of us."',
          "You don't need to work out why.",
          'Expect a few questions on your first nights out. After a few weeks, most friends stop asking. The good ones stay your friends.',
        ],
      },
      {
        title: "You don't owe anyone a reason",
        body: [
          "You don't need to explain. You don't need to argue. You don't need to make anyone else stop.",
          'A short, friendly no is enough. The calmer you are, the faster people move on.',
        ],
      },
    ],
    button: 'Show me how',
  },
  sayNo: {
    intro:
      'Here are 6 ways to say no. Swipe through them and pick your favourite. One tip first. Say "I don\'t", not "I\'m not allowed." "Not allowed" sounds like a rule someone gave you. "I don\'t" sounds like you. In one study, people who said "I don\'t" stuck to their goal more often [Patrick and Hagtvedt 2012].',
    lines: [
      "No thanks, I don't drink.",
      "I'm not drinking tonight. What are you having?",
      'I feel better without it.',
      "I'll have a juice, thanks.",
      "I don't drink these days. I sleep so much better.",
      "I'm off it. I feel great. What's good here without alcohol?",
    ],
    pick: 'Make this my line',
    afterPick: "Great choice. Say it once now, out loud or in your head. Then try a short no in real life today. Next time someone offers you a coffee or a snack you don't want, try it. Say: 'No thanks, I'm good.' Small practice makes the big moment easier.",
    tip: 'Order your own drink first. A glass in your hand stops a lot of offers.',
    saidButton: 'I said it',
    reply: "Well done. It's saved to your Tools tab, so it's there when you need it.",
  },
  /** 5.2b When they ask why. Card 3 is hidden for `pregnant_stop_now` and `pregnant_dependent`. */
  whyAsk: {
    title: 'When they ask why',
    intro: 'People ask the same few questions. A short answer, then a new topic, ends most of them. Pick any you like. They all go to your Tools tab.',
    ask: 'They ask:',
    say: 'You say:',
    cards: [
      { id: 'why', ask: '"Why not?"', say: '"I feel better without it. Anyway, how was your trip?"' },
      { id: 'long', ask: '"For how long?"', say: '"No end date. I like it."' },
      { id: 'pregnantNope', ask: '"Are you pregnant?"', say: '"Nope. I don\'t drink. It suits me."' },
      { id: 'pregnantPrivate', ask: '"Are you pregnant?"', say: '"It\'s private. How was your week?"' },
      { id: 'one', ask: '"Not even one?"', say: '"Not even one. I\'m good, thanks."' },
    ],
    hurts: 'If this question hurts, you\'re free to say "Not tonight" and change the subject.',
    save: 'Save this one',
    done: 'Done',
  },
  situations: {
    intro: 'Six real-life moments. Pick what you would do. There is a best answer for each, but no wrong person.',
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
      {
        situation: 'You host a client dinner. The client orders a bottle of wine for the table.',
        options: ['Pour for them, order a fresh lime soda for yourself, and lead the talk.', 'Have one glass to be polite.', 'Say nothing and fake-sip all night.'],
        best: 0,
        replies: [
          "Good choice. You're the host. Your job is their glass and the talk. Clients watch how you treat them, not what you drink.",
          'Many people feel this pull. Pressure at social events is one of the most common reasons people start drinking again [Marlatt and Gordon 1985]. Try this: pour for them, order a fresh drink for you, and lead the talk.',
          "Lots of people try this. It's tiring, and a full glass gets topped up all night. Try this: pour for them, order a fresh drink for you, and lead the talk.",
        ],
      },
      {
        situation: 'A friend says, "Wait, you\'re not drinking? Are you pregnant?"',
        options: ['Smile. "Nope. I feel better without it. What are you having?"', 'Laugh, and take a drink to end the questions.', 'Explain your health worries in detail.'],
        best: 0,
        replies: [
          'Good choice. Light and short. Then turn the talk back to them. Most people move on in seconds.',
          "The question feels awkward. A drink ends the question and starts the old habit again. Try this: 'Nope. I feel better without it.'",
          'You owe nobody your story. A short line works best. Save the long talk for people you choose.',
        ],
        note: 'If this question hurts, you\'re free to say "Not tonight" and change the subject.',
      },
      {
        situation: 'Friday night. Your partner opens a bottle and pours two glasses.',
        options: ['"Not for me tonight. Pour me one of the fizzy ones?" Then sit and enjoy the evening together.', 'Drink it so the evening feels normal.', 'Go to another room for the night.'],
        best: 0,
        replies: [
          "Good choice. The evening is about the two of you, not the wine. Tell them before Friday, so it's no surprise.",
          "Lots of people feel this pull at home. A glass on the sofa is still the old habit. Try this: 'Not for me tonight. Pour me one of the fizzy ones?' Then sit together.",
          "Taking space on a hard night is fine. But you don't need to hide in your own home. Try this: 'Not for me tonight. Pour me one of the fizzy ones?' Then sit together.",
        ],
        note: 'Partner still drinks? You don\'t need them to stop. Ask for one or two clear things, like "Please don\'t offer me one." If home doesn\'t feel safe, tell your coach. In danger? Call [local emergency number].',
        skip: 'Skip this one',
      },
    ],
    /** Situation 5 for `pregnant_stop_now` and `pregnant_dependent`. */
    pregnantFive: {
      situation: 'A friend asks, "Why aren\'t you drinking tonight?"',
      options: ['Smile. "I\'m not drinking these days. What are you having?"', 'Take a drink to end the questions.', 'Tell them more than you want to share.'],
      best: 0,
      replies: [
        'Good choice. Light and short. Then turn the talk back to them. You decide who hears more, and when.',
        "The question feels awkward. Please don't drink to end it. Your doctor or midwife is there to help if not drinking feels hard. Try this: 'I'm not drinking these days. What are you having?'",
        'You owe nobody your story. A short line works best. Share your news when you choose.',
      ],
    },
    closing: "You're ready. You know what to say. A short, friendly no is enough, and most friends get used to it fast.",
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
  /** 6.0 Am I giving something up? (3 cards, before the Day 6 video). */
  giveUp: {
    cards: [
      {
        title: 'Am I giving something up?',
        body: [
          'Many people feel a loss when they stop. Alcohol has been part of Friday nights, dinners and hard days for years. Feeling a loss is normal.',
          "Let's look at what goes, and what stays.",
          'What goes: a buzz for an hour or two. The dip after it. Rough mornings. The money. The 3 am worry about what you said.',
          'What stays: your friends, the end of the work day, music, food, fun and rest. And you.',
        ],
      },
      {
        title: 'What was the drink doing?',
        body: [
          'Think back to Day 1. For many people, part of the good feeling from a drink is relief. The drink eases the restless, flat feeling the last drink left behind [NIAAA].',
          'When you stop, the dip fades too. Then you no longer need the relief.',
          'Losing the relief is not a loss. Losing the dip is a gain.',
        ],
      },
      {
        title: 'What you get back',
        body: [
          'On Day 2, you put this on your side of the scale: [top gain].',
          'Stopping is a trade. You give up a short buzz. You get [top gain] back, every day.',
        ],
        /** When [top gain] is empty. */
        bodyEmpty: ['Stopping is a trade. You give up a short buzz. You get your mornings, your money and your time back.'],
      },
    ],
    question: 'On Day 2, you said [Day 2 scale answer]. For you, which side of the scale is heavier now?',
    /** [Day 2 scale answer] by the saved Day 2 answer. */
    day2Answer: {
      takes: 'what alcohol takes is heavier',
      even: "it's about even",
      gives: 'what alcohol gives is heavier',
      unsure: "you weren't sure yet",
    },
    replies: {
      takes: 'Your scale moved this week. You moved it, with your own data.',
      same: 'Thanks for being honest. Tomorrow, you see for yourself. Keep your Day 2 list close.',
      gives: 'Thanks for being honest. A hard week makes the drink look bigger. Talk it through with your coach before Day 7, or redo Day 2\'s next-morning test.',
    },
    button: 'Next',
  },
  /** 6.3e The first few weeks, honestly (4 cards). Also in Tools. */
  firstWeeks: {
    cards: [
      {
        title: 'The first few weeks, honestly',
        body: [
          'The first days are about getting through. Weeks 2 to 6 bring different surprises. Here is what many people notice, so none of it catches you off guard.',
          'Some days feel great. Some feel flat. Both are normal.',
        ],
      },
      {
        title: 'Flat days',
        body: [
          'Low mood and worry are common in the first weeks after stopping. For most people, they ease within about 4 weeks [Brown and Schuckit 1988].',
          'Evenings feel long. You have hours back, and no plan for them yet. Your evening plan and your Good things plan help here.',
          'Feelings come back louder. Anger, sadness and joy all feel bigger. Alcohol used to dull them.',
        ],
        red: 'Low mood for more than 2 weeks, or getting worse? Talk to a doctor. Thoughts of hurting yourself? Get support now.',
        redButtons: { clinic: 'Find a clinic near me', support: 'Get support now' },
      },
      {
        title: 'Sleep',
        body: [
          'Sleep often stays broken for the first 2 to 4 weeks. For some people, it takes longer [NIAAA] [Brower 2001].',
          'For most people, it gets better. Keep your wake-up time the same every day, even after a bad night.',
          'If sleep stays hard for 2 weeks, LastSip points you to help.',
        ],
      },
      {
        title: 'Cravings come back',
        body: [
          'Cravings fade over the weeks. Then, one day, a big one comes out of nowhere. A song. A smell. A bad day. A holiday. Payday.',
          'This is normal. It does not mean you are going backwards. Your brain keeps the old habit and the new one side by side [Bouton 2004].',
          'Ride it the same way. It falls, like the others.',
        ],
        small: 'Shaking, sweating, confusion or seeing things are not part of this. Tap SOS, then "I feel unwell".',
      },
    ],
    button: 'Got it',
  },
  /** 6.3f Medicine helps too (2 cards). Also in Tools. */
  medicine: {
    cards: [
      {
        title: 'Medicine helps too',
        body: [
          'Some people stop with lessons and support alone. Many do better with medicine and support together [NICE CG115] [Jonas 2014].',
          'Doctors use a few medicines to cut cravings and help people stay stopped. Taking one is a normal part of treatment. It is not a sign of weakness.',
          'None of the four medicines below is addictive.',
          'They help many people, not everyone. Your doctor decides if one fits you.',
        ],
      },
      {
        title: 'The main ones',
        body: [
          'Some doctors also use other medicines for some people.',
        ],
        bullets: [
          'Naltrexone. Takes some of the pull and the reward out of drinking. Not for people who take opioid painkillers, such as codeine or tramadol.',
          'Acamprosate. Helps your brain settle after you stop, so cravings are weaker. A doctor starts it soon after your last drink.',
          "Nalmefene. Used in the UK and parts of Europe to help people drink less. You take it on days you think you'll drink.",
          'Disulfiram. Makes you feel sick if you drink any alcohol, even a little. The reaction is strong, so a doctor gives it only with close support.',
        ],
      },
    ],
    footer: 'Ask your doctor: "Is there a medicine to help me stay stopped?"',
    footerBaby: 'Pregnant, breastfeeding or trying for a baby? Your doctor or midwife decides which medicines are safe for you. Ask them at your next visit.',
    onMedicine: "On one of these medicines? Follow your doctor's plan for Day 7. Do not have the Day 7 drink.",
    buttons: { add: 'Add this question to my doctor list', gotIt: 'Got it' },
    replyAdded: "Added. It's on your doctor card.",
  },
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
      "You've had 3 hard nights in a row. That's tough, and it's common after stopping. Sleep usually gets better within a few weeks [NIAAA]. Try the Sleep reset. It takes 5 minutes to set up.",
    badNightsButtons: { reset: 'Start sleep reset', notNow: 'Not now' },
    badNightsFirstWeek: 'Bad sleep with shaking, sweating or confusion? Tap SOS, then "I feel unwell".',
    twoWeeks:
      "Your sleep has been hard for 2 weeks. Please talk to a doctor. Poor sleep after stopping has good treatments, and most don't need sleeping pills [AASM 2017].",
    twoWeeksButtons: { doctor: 'Find a doctor', notNow: 'Not now' },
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
    message: 'Day 6 done. You know how to ride a wave, calm your body and sleep better. Day 7 is on [Day 7 weekday]. Buy one drink only. Not a pack.',
    messageNoDrink: 'Day 6 done. You know how to ride a wave, calm your body and sleep better. Day 7 is on [Day 7 weekday].',
    messageNoDrinkNoDate: "Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you do Day 7 with your reasons, not a glass. Don't buy a drink.",
    messageDoctor: "Day 6 done. You know how to ride a wave, calm your body and sleep better. Your next step is your doctor's plan. Day 7 opens on the day the plan says.",
    /** Slip redo (Day 7 section). */
    messageRedo: "Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you do Day 7 again, with your reasons, not a glass. Don't buy a drink.",
    shareText: 'Day 6. Tomorrow is the big day.',
    shareTextDoctor: 'Day 6. Ready for my next step.',
  },
} as const;

export const day7 = {
  /** 7.0a Day 7 closed. Baby flag bodies come from day0.babyFlags.closedBody. */
  closed: {
    title: 'Day 7 is waiting for you',
    bodyWithdrawal: [
      "You've done Days 1 to 6. Well done.",
      "Day 7 opens when your doctor's plan says. For you, stopping all at once is not safe. A doctor helps you stop safely.",
      'Keep drinking your usual amount until you have their plan. Don\'t drink more. When you have it, tap "I\'ve talked to a doctor".',
    ],
    bodyMedicine: [
      "You've done Days 1 to 6. Well done.",
      'Before Day 7, please talk to a doctor about your medicine and your drinking. Stopping alcohol is safe for you. Don\'t stop or change your medicine on your own. When you have their plan, tap "I\'ve talked to a doctor".',
    ],
    bodyStopDay: "You've done Days 1 to 6. Well done. Day 7 opens on [date], your stop day. Follow your doctor's plan until then.",
    bodyClinic: 'You\'ve done Days 1 to 6. Well done. Day 7 opens when you\'re home from the clinic. Tap "I\'m home" when you\'re back.',
    buttons: { talked: "I've talked to a doctor", summary: 'Show my doctor summary', clinic: 'Find a clinic near me' },
    link: 'Hard to get a doctor?',
  },
  beforeStart: {
    title: 'Before you start',
    intro: 'Today is Day 7. Three quick safety checks first.',
    doctorLine: "Your doctor's plan comes first today.",
    sedativeLine: 'Took a sleeping pill, a calming pill or a strong painkiller today? Then do Day 7 without a drink.',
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
        "Then don't have a drink today. Some of these medicines react badly with alcohol. Others work best with no alcohol at all. You'll do today's lesson without a drink. Follow your doctor's plan.",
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
      'Today, you have one last drink. Then you pour away the rest of the alcohol at home.',
    ],
    needIntro: 'Here is what you need:',
    need: [
      'One drink. Only one.',
      'A quiet place where nobody will interrupt you.',
      '30 minutes.',
      'Your phone on silent, with other apps closed.',
    ],
    noDrinkHint: 'No drink with you? Tap "I don\'t have a drink".',
    buttons: { ready: "I'm ready", noDrink: "I don't have a drink" },
    noDrinkBody: [
      'You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.',
      'Today, you do this lesson without a drink. It is the safe choice for you.',
      'At the end, you clear the alcohol from your home. For real.',
      'You need a quiet place and 30 minutes. Put your phone on silent.',
    ],
    /** `withdrawal`, `medicine` and `_dependent` flags: replaces the third no-drink paragraph. */
    noDrinkDoctorLine: "At the end, you clear the alcohol from your home, as your doctor's plan says.",
  },
  reasons: {
    title: 'Why you are doing this',
    lead: 'On Day 0, you told us why you want to stop.',
    last: 'These are your reasons. Keep them in mind for the next few minutes.',
    button: 'Start the video',
  },
  /** 7.4 My promise (pre-filled from the user's answers; editing lines is engineer D's). */
  promise: {
    title: 'My promise',
    intro: 'This is your promise. We filled it in from your answers. Change any line so it sounds like you. Then read it out loud and sign it.',
    doctorLine: 'Your doctor\'s plan comes first. If it says something different, follow your doctor.',
    text: [
      'I am a non-drinker from today.',
      'I stop for [reason 1].',
      'When the pull comes at [usual drinking time], I will [my plan].',
      'If I slip, I will pour the rest away, tell [support name] the same day, and start again straight away.',
      'I choose my health, my people and my future.',
    ],
    fallbacks: { reasonLine: 'I stop for my health and my people.', plan: 'make a hot drink and watch a show', support: 'my coach', topGain: 'I choose clear mornings with my kids.' },
    slipNote: 'A slip is not the end. This line is your plan for one. After more than a day or two of heavy drinking, call your doctor or a helpline before you stop again.',
    ownLineLabel: 'Add your own line (optional)',
    ownLinePlaceholder: 'For example: "[top gain]"',
    signLabel: 'Sign here',
    buttons: { clear: 'Clear', sign: 'Sign my promise' },
    reply: 'Signed on [date] at [time]. Your counter starts now. Your promise and your slip plan are in Tools, under "My promise".',
  },
  celebration: {
    badge: 'Day one',
    title: 'You did it',
    message: [
      'You are a non-drinker. Your body starts to heal tonight.',
      'Some days will be easy. Some will be hard. You have a plan for both.',
      "Tomorrow, part of you might still want a drink. It's normal. Non-drinkers feel the pull too, now and then. A craving doesn't change who you are. What you do next shows who you are.",
    ],
    counter: 'Alcohol-free for [hours] hours',
    shareText: 'I reached a big goal today. Proud of myself.',
    button: 'Next',
  },
  /** 7.7. The danger list and timing line are shared (support.dangerList) and never shortened. */
  staySafe: {
    title: 'Your first week: stay safe',
    leadLowRisk: [
      'Your answers on Day 0 showed low risk. At your level, most people feel fine when they stop. A few restless nights are common.',
      'Danger signs are rare for you. Still, know them. Call [local emergency number] straight away if you:',
    ],
    body: [
      'Most people feel fine, or a little restless, in the first days.',
      'Some get mild shakes, sweats, a fast heartbeat or bad sleep. This is common [NHS]. If it bothers you, call your doctor.',
      'For the next 7 days, watch for danger signs. Call [local emergency number] straight away if you:',
    ],
    doctorLine:
      "Keep following your doctor's plan. Take any medicine exactly as they told you. Go to every check-up they booked for you.",
    buttons: { contact: 'Add an emergency contact', ok: 'Got it' },
  },
  tonight: {
    title: 'Tonight',
    body: [
      'Your plan for the next 24 hours is on Home.',
      'Eat a proper meal. Drink water through the evening.',
      "At [usual drinking time], the pull might come. It's normal on your first night. Tap SOS, or do your plan: [my plan].",
      'Go to bed at your usual time. Your night script plays 30 minutes before bed.',
      'Tomorrow morning, you wake up as a non-drinker. Your one thing: [morning thing].',
      'Tomorrow morning, we ask how your body feels. It takes 10 seconds.',
    ],
    /** Drops "Your one thing: [morning thing]." when the morning thing is empty. */
    morningNoThing: 'Tomorrow morning, you wake up as a non-drinker.',
    medicineLine: 'Take any medicine exactly as your doctor said.',
    button: 'Go to Home',
  },
} as const;
