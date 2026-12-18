/**
 * The daily drink diary (D.1 to D.7) from content/exercises_v2.md, word for word.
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
    helper: 'Count in drinks, not glasses. A pint is about 2. Tap the picture to check.',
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
      'Thank you for logging this. Shaky hands, a morning drink, or 10 or more drinks in a day when you drink most days are signs. They tell us your body has got used to alcohol.',
      "For you, stopping all at once without a doctor is not safe. Don't stop or cut down sharply on your own. Please see a doctor in the next few days.",
      'Danger signs: bad shaking, confusion, seeing things, walking unsteadily, or being sick again and again. If any come, tap SOS, then "I feel unwell".',
    ],
    /** Baby flags: replaces the second and third paragraphs. */
    bodyBaby:
      'Please call your doctor or midwife today. Don\'t wait. If you are still drinking, don\'t stop on your own. Ask them how to stop safely. If you have already stopped and have shaking, sweating, confusion or see things, tap SOS, then "I feel unwell" now.',
    buttons: { summary: 'Show my doctor summary', clinic: 'Find a clinic near me', talked: "I've talked to a doctor", later: 'Remind me tomorrow', laterBaby: 'Remind me in 3 hours' },
    link: 'Hard to get a doctor?',
    replyLater: "Okay. We'll ask again tomorrow. Days 1 to 6 stay open for you.",
    replyLaterBaby: "Okay. We'll ask again in 3 hours. Please don't wait for us.",
  },
  d5b: {
    title: 'A big night',
    body: [
      'Thanks for logging this. 10 or more drinks in one go is a lot for one body. It raises the risk of accidents, blackouts and alcohol poisoning [CDC].',
      'Drink water, eat, and rest today. Shaking, sweating or confused? Tap SOS, then "I feel unwell".',
      'Big nights before a quit day are common. They feel like a last chance. They make Day 7 no easier.',
    ],
    button: 'Got it',
  },
  d6: {
    title: 'A quick word about this week',
    body: [
      'Your log shows more drinks than your normal week. Lots of people do this before a quit day. It feels like a last chance.',
      'Drinking more this week makes Day 7 harder on your body. It raises the risk of shakes and sweats when you stop.',
      "Please go back to your normal amount, slowly, over the next days. Don't stop sharply.",
      "If you've had 10 or more drinks a day for several days, please see a doctor before Day 7.",
    ],
    /** Third paragraph for `safe` and `check` users who have not seen D.5. */
    keepNormal: 'Keep to your normal amount until Day 7. A last big week adds nothing.',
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

/* ---------------------------------------------------------------------------
 * Daily exercises, tasks, ongoing exercises and the doctor card, word for word
 * from content/exercises_v2.md. Placement and data rules: exercises_integration_v2.md.
 * ------------------------------------------------------------------------- */

/** The two pregnancy lines that replace "keep drinking" style lines. */
export const pregnancyLines = {
  pregnant_stop_now: "You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife.",
  pregnant_dependent: "You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two.",
} as const;

/** Day 0: How ready am I? (0.5b, 0.5c, 0.6c) and the Day 1 "Before we start" screens (0.5d, 0.5e). */
export const readiness = {
  importance: {
    title: 'How much does this matter to you?',
    body: 'No right or wrong number. Move the slider to the spot that feels true today.',
    sliderLabel: 'How important is it for you to stop drinking?',
    ends: ['0 = not important', '10 = the most important thing in my life'],
    button: 'Next',
  },
  reason: {
    title: 'You picked [importance]',
    question: 'Why [importance], and not a lower number?',
    questionZero: "That's honest. What would have to change for it to be a 1?",
    helper: 'A few words is enough. This is your reason, in your voice.',
    placeholder: 'Because...',
    next: 'Next',
    skip: 'Skip',
  },
  topLine: 'Before we start Day 1',
  confidence: {
    title: 'How sure do you feel?',
    sliderLabel: "If you decide to stop, how sure are you that you'll do it?",
    ends: ['0 = not sure at all', '10 = completely sure'],
    button: 'Next',
  },
  help: {
    title: 'What would move it up by one point?',
    body: 'Tick anything that would help you feel more sure.',
    chips: [
      'Knowing what to do when a craving hits',
      'A plan for evenings',
      'Someone on my side',
      'Better sleep',
      'Knowing how to say no',
      'Help from a doctor',
      'Fewer drinks in the house',
      'Other',
    ],
    otherPlaceholder: 'Write your own',
    button: 'Save',
    reply: "Thanks. Every item you ticked is part of this week. We'll point them out as we go.",
    replyDoctor:
      "Thanks. Every item you ticked is part of this week. You ticked 'Help from a doctor'. That's a good instinct. Tap 'Find a clinic near me' in Profile any time. A doctor is able to help with cravings and sleep, and to make stopping safer.",
  },
  diarySetup: {
    title: 'Your drink diary',
    body: [
      'From tonight until Day 7, keep a simple log. It takes 1 minute. You log at the start of each lesson, or from the card on Home.',
      'You log what you drank, how many, when, where, and how you felt before and the next morning.',
      "You don't need to change anything. Only notice. Most people learn something about themselves in the first 3 days.",
    ],
    switchLabel: 'Remind me to log each morning at [wake-up time]',
    button: 'Start my diary',
    reply: 'Your diary is ready. Your first log is tomorrow.',
  },
  homeCard: { line: 'Log last night. 1 minute.', button: 'Log now' },
  skip: 'Skip',
  skipped: 'Skipped. Do it later.',
} as const;

/** Day 1: My trigger map (1.3b to 1.3e). */
export const triggerMap = {
  strength: {
    title: 'How strong is each one?',
    body: 'On screen 1.2, you ticked your triggers. For each one, how strong is the pull to drink?',
    ends: ['0 = no pull', '10 = the strongest pull'],
    noTriggers: 'Tick at least one. Your best guess is fine.',
    button: 'Next',
  },
  order: {
    title: 'Put them in order',
    body: 'Drag the strongest to the top. We start with your sliders. Move them if the order feels wrong.',
    helper: 'Hold and drag.',
    button: 'This is my order',
  },
  details: {
    whenLabel: 'When does it happen most?',
    when: ['Weekday evenings', 'Weekend afternoons', 'Weekend evenings', 'Late at night', 'After a hard day', 'Payday', 'Other'],
    feelingLabel: 'What do you feel right before?',
    feeling: ['Tired', 'Stressed', 'Bored', 'Lonely', 'Happy', 'Angry', 'Restless', 'Other'],
    nextLabel: 'What usually happens next?',
    next: ['I pour a drink at home', 'I go to the shop', 'I meet people for a drink', 'Someone offers me one', 'Other'],
    button: 'Next',
  },
  map: {
    title: 'Your trigger map',
    top: 'Your top 3:',
    rows: [
      '[trigger 1] · [strength 1]/10 · [when 1] · [feeling 1]',
      '[trigger 2] · [strength 2]/10 · [when 2] · [feeling 2]',
      '[trigger 3] · [strength 3]/10 · [when 3] · [feeling 3]',
    ],
    outro: 'This is your map. On Day 5, you make a plan for each one. After Day 7, LastSip uses it to send help at the right time.',
    button: 'Save my map',
    reply: 'Saved. You now know your three biggest hooks. Most people never look this closely.',
  },
  sosLine: 'Your top trigger: [trigger 1].',
  urgeLine: 'Your urge went from [before] to [after] in 10 minutes.',
} as const;

/** The 10-minute wait timer screen (Day 1 task). */
export const waitTimer = {
  title: 'The 10-minute wait',
  before: 'How strong is the urge now?',
  ends: ['0 = none', '10 = the strongest'],
  line: "Notice it. Don't fight it. Watch what it does.",
  after: 'How strong is it now?',
  reply: "The urge went from [before] to [after]. Whatever happened, you watched it. That's the skill for Day 6.",
} as const;

/** Day 2: My next-morning test (2.2b to 2.2e). */
export const beliefTest = {
  pick: {
    title: 'Which one still feels true?',
    body: 'The facts are one thing. Your gut is another. Which of these still feels true for you, even a little?',
    options: [
      'Alcohol helps me relax.',
      'Alcohol helps me sleep.',
      'Alcohol makes me fun.',
      'Alcohol helps me cope with stress.',
      'Alcohol helps me feel less lonely.',
      'None of these',
    ],
    button: 'Next',
    replyNone: "Great. Then let's test the one most people hold on to: 'Alcohol helps me relax.'",
  },
  /** [belief] when empty, and [belief word] by belief. */
  defaultBelief: 'Alcohol helps me relax',
  words: { relax: 'relaxed', sleep: 'rested', fun: 'fun', stress: 'calm', lonely: 'connected' },
  predict: {
    title: 'Make a prediction',
    body: 'Let\'s test "[belief]" like a scientist. First, guess.',
    slider1: 'If you drink tonight, how [belief word] will you feel one hour after your first drink?',
    slider2: 'How [belief word] will you feel tomorrow morning?',
    ends: ['0 = not at all', '10 = completely'],
    button: 'Save my prediction',
  },
  moodTomorrow: { title: 'Mood tomorrow morning', ends: ['0 = awful', '10 = great'] },
  gains: {
    title: 'What stopping gives you',
    body: 'Now add your own things to the scale. What would stopping give you back? Tick every one you care about.',
    weightTitle: 'How much does each one matter?',
    weightBody: 'Give each one a weight.',
    weights: ['A little', 'A lot', 'More than anything'],
    chips: [
      'Clear mornings',
      'Better sleep',
      'More money',
      'More patience with the people I love',
      'Feeling proud of myself',
      'A healthier body',
      'More time',
      'Being fully there for my family',
      'Less worry about what I said or did',
      'Other',
    ],
    otherPlaceholder: 'Write your own',
    /** 2.2d scale picture: the left pan is fixed and never editable. */
    leftPan: ['A short buzz', 'An hour or two of calm', 'A pause'],
    fieldLabel: 'Which one matters most, and why?',
    placeholder: 'The one I care about most is...',
    button: 'Save',
    reply: 'Saved. This is your side of the scale, in your own words. You see it again on Day 6.',
  },
  worries: {
    title: 'What worries you about stopping?',
    body: "It's normal to have worries. Naming them now means we plan for them later.",
    chips: [
      'Cravings',
      'Sleep',
      'Stress with no way to switch off',
      'Feeling left out with friends',
      'Being bored',
      'What people will think',
      'Feeling low or anxious',
      'Not knowing what to do in the evenings',
      'None right now',
      'Other',
    ],
    otherPlaceholder: 'Write your own',
    button: 'Save my worries',
    reply: 'Thank you. Each worry has a tool. You get them on Days 5 and 6.',
    doctorLine: 'Low mood or worry that lasts more than 2 weeks is worth talking to a doctor about',
  },
  progressLine: "What you're getting back: [top gain].",
  oneHour: { title: 'One hour in', question: 'How [belief word] do you feel, from 0 to 10?', push: 'One hour in. How [belief word] do you feel, from 0 to 10?', pushPrivate: 'You have a new message.' },
} as const;

/** Day 3: My body check and my people (3.3b to 3.3e). */
export const bodyCheck = {
  title: 'Your body today',
  body: 'A quick snapshot. In a few weeks, you do it again and see what changed.',
  sliders: [
    { key: 'sleep', label: 'Sleep', ends: ['Awful', 'Great'] },
    { key: 'energy', label: 'Energy', ends: ['Empty', 'Full'] },
    { key: 'mood', label: 'Mood', ends: ['Low', 'Bright'] },
    { key: 'worry', label: 'Worry', ends: ['Calm', 'Constant worry'] },
    { key: 'focus', label: 'Focus', ends: ['Foggy', 'Sharp'] },
  ],
  button: 'Save my snapshot',
  reply: "Saved. We'll ask again in week 4. Most people are surprised by the difference.",
} as const;

export const supportCircle = {
  circle: {
    title: "Who's on your side?",
    body: 'People who stop with someone on their side do better. Who in your life would want this for you?',
    chips: ['My partner', 'A parent', 'A brother or sister', 'A friend', 'My child (adult)', 'A colleague', 'My doctor', 'A faith leader', 'Someone else', 'Nobody comes to mind'],
    button: 'Next',
    replyNobody:
      "That's honest, and it's more common than you think. Your LastSip buddy and coach are on your side. You get them after Day 0. Want to tell your coach instead?",
    buttons: { coach: 'Message my coach', next: 'Next' },
  },
  person: {
    title: 'Pick one person',
    body: 'From the people you ticked, choose one to tell before Day 7. Pick someone who will be kind, not someone who drinks with you a lot.',
    fieldLabel: 'Their first name (only you see this)',
    button: 'Next',
  },
  message: {
    title: 'What to say to [support name]',
    body: 'Pick a message, or write your own. You choose what to share.',
    options: [
      "I'm stopping drinking on [Day 7 date]. I'd love your support.",
      "I've decided to stop drinking from [Day 7 date]. Would you check in on me that week?",
      "I'm doing a program to stop drinking. My last drink is on [Day 7 date]. Please don't offer me one after that.",
      'Write my own',
    ],
    editLabel: 'Change it so it sounds like you',
    helpLabel: 'What would help most from them? (pick one)',
    help: ['Check in on me', "Don't offer me a drink", 'Do something fun with me', 'Be there if I call', 'Keep it private'],
    button: 'Save my message',
    reply: 'Saved. Tell [support name] today, in person, by phone or by message. Copy the message below if it helps.',
    buttons: { copy: 'Copy message', done: 'Done' },
  },
  /** [support name] when empty. */
  fallbackName: 'someone you trust',
} as const;

/** Day 4: My alcohol-free home (4.3b to 4.3d). */
export const home = {
  places: {
    title: 'Where is alcohol kept?',
    body: 'Tick every place you keep alcohol, or buy it on the way home.',
    items: ['Fridge', 'Kitchen cupboard', 'A drinks shelf or bar', 'Bedroom', 'Car', 'Garage or shed', 'Work desk or locker', 'My bag', 'The shop on my way home', 'Other'],
    otherPlaceholder: 'Write your own',
    button: 'Next',
  },
  today: {
    title: 'Pick one place to clear today',
    body: 'Start small. Pick the easiest place on your list.',
    helper: "Clear it by moving the alcohol to one other place, giving it away, or pouring it out. Don't drink it up to clear it.",
    button: 'This one',
    replyShop: "Good pick. Today, plan a different route home, or one where you don't pass the shop. Write it down so you remember.",
    shopField: 'My new way home is...',
  },
  instead: {
    title: 'What goes there instead?',
    body: 'An empty spot invites the old habit back. Fill it with something you like.',
    chips: ['Sparkling water', 'Alcohol-free beer or wine', 'Juice', 'Herbal tea', 'Fancy soft drinks', 'Kombucha', 'A snack I like', 'Other'],
    helperAf: 'If these remind you too much of drinking, pick something else.',
    button: 'Add to my shopping list',
    reply: "Added. You'll find your list in the Tools tab under 'My shopping list'.",
  },
  shoppingList: 'My shopping list',
  diaryLine: 'Your diary this week: [diary drinks] drinks. Your guess on Day 0 was [drinks per week].',
} as const;

/** Day 5: My if-then plans (5.3b to 5.3d). */
export const plans = {
  trigger: {
    title: 'Plan for [trigger]',
    body: "On Day 1, this was one of your top 3. Let's build a plan for it.",
    line1: 'If [trigger] happens, [when chips], and I feel [feeling chips]...',
    line2: 'then I will...',
    chips: [
      'Breathe 5-5-5',
      'Drink something cold',
      'Step outside for 10 minutes',
      'Eat something',
      'Call or text someone',
      'Play my SOS script',
      'Go for a walk',
      'Have a shower',
      'Say my line: [my no line]',
      'Leave and go home',
      'Other',
    ],
    otherPlaceholder: 'Write your own',
    button: 'Save this plan',
    replyThird: "Three plans done. When a trigger hits, you won't have to think. You already know what to do.",
  },
  worries: {
    title: 'Your worries, with a plan',
    body: "On Day 2, you named some worries. Here's a starting plan for each. Change any of them.",
    rows: [
      ['Cravings', 'If a craving hits, then I ride the wave and play my SOS script.'],
      ['Sleep', "If I'm awake for 20 minutes, then I get up and do something calm in low light."],
      ['Stress with no way to switch off', 'If I feel wound up after work, then I go for a walk or have a shower before dinner.'],
      ['Feeling left out with friends', 'If I feel left out, then I get a soft drink. I find one person to talk to. I leave when I want.'],
      ['Being bored', "If I'm bored in the evening, then I start something from my good things list."],
      ['What people will think', "If someone asks why I'm not drinking, then I say my line and change the subject."],
      ['Feeling low or anxious', 'If I feel low for more than a few days, then I talk to my coach or a doctor.'],
      ['Not knowing what to do in the evenings', 'If the evening feels empty, then I follow my evening plan.'],
      ['Other', 'If [worry], then I...'],
    ],
    button: 'Save',
  },
  events: {
    title: "What's coming up?",
    body: 'Which of these are in the next 2 weeks?',
    chips: ['A party', 'A wedding', 'A brunch', 'A client or work dinner', 'A work trip', 'A work event', 'A birthday', 'A holiday or trip', 'A match night', 'A family visit', 'Payday', 'A hard date (an anniversary)', 'Nothing planned'],
    dateLabel: 'When?',
    button: 'Save',
    reply: 'Saved. LastSip reminds you the day before each one, with your plan ready.',
  },
  myPlan: 'My plan: [trigger plan 1]',
  sosPlan: 'Your plan for [trigger 1]: [trigger plan 1].',
  eventPush: 'Tomorrow: [event]. Your plan is ready. Tap to look at it.',
  eventPushPrivate: 'You have a reminder. Tap to see.',
} as const;

/** Day 6: My first free evening (6.3b to 6.3d). */
export const evening = {
  planner: {
    title: 'Your first free evening',
    body: "The first evening is the one most people worry about. Let's plan it now, while you feel calm. Fill in each slot.",
    chips: [
      'Cook or eat a proper meal',
      'Have a drink from my list',
      'Go for a walk',
      'Shower or bath',
      'Watch a show or film',
      'Call or see someone',
      'Play a game or do a puzzle',
      'Read',
      'Tidy or fix something',
      'Get ready for bed',
      'Play my night script',
      'Other',
    ],
    otherPlaceholder: 'Write your own',
    waveLine: 'This is your trickiest time. Fill it with something that keeps your hands busy.',
    button: 'Next',
  },
  windDown: {
    title: 'Your wind-down',
    body: "Pick the sleep habits you'll use tomorrow night. These come from screen 6.3.",
    items: [
      'I get up at my usual time on Day 8, even after a bad night.',
      'Phone away 1 hour before bed.',
      'No coffee, tea or energy drinks after 2 pm.',
      "If I'm awake for 20 minutes, I get up, sit somewhere dim, and come back when sleepy.",
      "A light snack before bed if I'm hungry.",
      'A glass of water by the bed.',
    ],
    button: 'Save my evening',
    reply: "Saved. Your evening plan is in the Tools tab, under 'My evening plan'. On Day 7, it shows up on Home as your plan for tonight.",
  },
  testRun: {
    title: 'A quick test run',
    body: "Close your eyes. Picture your usual drinking time. We'll ride one small wave together. 2 minutes.",
    button: 'Start',
    voice: [
      "Picture it's your usual drinking time. Where are you? (pause 3s)",
      "Notice if there's a pull toward a drink. It's fine if there is. It's fine if there isn't. (pause 3s)",
      "If there's a pull, find where it sits in your body. Your chest. Your throat. Your hands. (pause 3s)",
      'Breathe in slowly. (pause 2s) And out. (pause 2s)',
      "Don't push the feeling away. Watch it, like a wave out at sea. (pause 5s)",
      "Notice if it's rising, staying the same, or starting to fall. (pause 5s)",
      "Now picture the first slot of your plan. You're doing it. Your hands are busy. (pause 5s)",
      'Breathe in. (pause 2s) And out. (pause 2s)',
      'Notice the pull now. (pause 3s)',
      "Open your eyes when you're ready.",
    ],
    onScreen: "Watch it. Don't fight it.",
    peak: 'How strong was the pull at its peak?',
    now: 'And now?',
    ends: ['0 = none', '10 = the strongest'],
    reply: "That's urge surfing. You rode it in your head. On Day 8, you ride it for real, with a plan.",
  },
  tonightCard: "Tonight's plan",
  slotLine: '[time]: [activity]',
  wavePush: 'Your hard hour is here. Your plan: [activity].',
} as const;

/** Day 7: Your words from Day 0 (7.2b) and Your next 24 hours (7.7b). */
export const day7Words = {
  intro: 'On Day 0, you said stopping matters to you because:',
  quote: '"[importance reason]"',
  gainLine: 'And on Day 2, you said stopping gives you back: [top gain].',
  button: 'Next',
} as const;

export const plan24 = {
  title: 'Your next 24 hours',
  body: 'Fill this in now. It takes 5 minutes. Then the hardest day is planned.',
  contactLabel: "Who you'll contact tonight",
  addToSos: 'Add [support name] to my SOS screen',
  emergency: 'Emergency contact: [contact name]',
  addEmergency: 'Add an emergency contact',
  clearLabel: 'Clear the rest',
  clearLine: 'Pour it away, give it away, or ask someone to take it. Today or tomorrow.',
  bodyLabel: 'Look after your body',
  body4: ['Eat a proper meal tonight', 'Drink water through the evening', 'Food in the house for breakfast', 'Go to bed at my usual time'],
  hardHourLabel: "Tonight's hard hour",
  hardHourLine: '[usual drinking time]: [activity from the Day 6 plan]',
  morningLabel: 'Tomorrow morning',
  morningField: "One thing I'll do tomorrow morning with a clear head",
  morningPlaceholder: 'A walk, breakfast with my family, a swim...',
  unwellLabel: 'If I feel unwell',
  unwellLine:
    'Shaking badly, seeing or hearing things, feeling confused, a fit, walking unsteadily or seeing double, being sick again and again, chest pain, or a high temperature with a racing heart: call [local emergency number] now. Mild shakes or bad sleep: call my doctor or a helpline today.',
  knowsButton: 'I know where the "I feel unwell" button is (SOS, then "I feel unwell")',
  button: 'Save my plan',
  reply: "Saved. Your 24-hour plan is on Home until tomorrow night. You've planned the hardest day. Now live it.",
  extra04b: 'Your doctor\'s plan comes first. Take any medicine exactly as they said. Go to every check-up.',
  homeCard: 'Your 24-hour plan',
  sosMessage: 'Message [support name]',
} as const;

/** "Today in real life" tasks and "Yesterday's task" check-ins. */
export const taskCheck = {
  title: "Yesterday's task",
  question: 'Did you do it?',
  options: { yes: 'Yes', partly: 'Partly', notYet: 'Not yet' },
  button: 'Next',
  doToday: 'Do it today',
  skipIt: 'Skip it',
} as const;

export const tasks = {
  count_tonight: {
    title: 'Count tonight',
    text: 'If you drink tonight, count each drink as you have it. Notice the time of the first one. Tomorrow, you log it in 1 minute.',
    textPregnant: 'Tonight, notice each time you want a drink. Tomorrow, you log it in 1 minute.',
    extra04b: 'Keep drinking as you do now. Counting is all we ask.',
    replies: {
      yes: "Nice work. Counting is a skill. You've started.",
      partly: 'Partly is a good start. Most people lose count after a few. Try putting a mark on your phone or a note each time.',
      notYet: 'No problem. Try it tonight. Count each drink as you have it.',
      notYetPregnant: 'No problem. Try it tonight. Notice each urge.',
    },
  },
  wait_10: {
    title: 'The 10-minute wait',
    text: 'Today, the first time you want a drink, rate the urge from 0 to 10. Then wait 10 minutes. Make a cup of tea or step outside. Then rate it again. After that, have your drink if you want it.',
    textPregnant: 'Today, the first time you want a drink, rate the urge from 0 to 10. Then wait 10 minutes. Make a cup of tea or step outside. Then rate it again. Notice what happened to the urge.',
    button: 'Start a 10-minute timer',
    extra04b: 'This is a short wait, not a cut-down. After 10 minutes, drink as you normally do.',
    replies: {
      yes: 'Well done. You watched an urge for 10 minutes. Did it change? Most people find it dips, then comes back weaker. Day 6 builds on this.',
      partly: "Good effort. Even 3 minutes counts. You saw that an urge is something you're able to watch, not only obey.",
      notYet: 'No problem. Try it today. Tap the timer on Home when the first urge comes.',
    },
  },
  morning_test: {
    title: 'The next-morning test',
    text: 'If you drink tonight, check in with yourself one hour after your first drink. How [belief word] do you feel? Tomorrow morning, check again. You log both numbers in your diary tomorrow.',
    button: 'Remind me in the evening',
    results: [
      'Your prediction: [prediction 1 hour] after one hour, [prediction morning] in the morning.',
      'What happened: [actual 1 hour] after one hour, [actual morning] in the morning.',
    ],
    replies: {
      yesLower: "Thank you for testing it. Look at the morning number. The good feeling from the night before was gone by morning. That's the trap's bill.",
      yes: 'Thank you for testing it. Your morning held up this time. Keep checking. One night is one test, and the pattern shows over a week.',
      partly: 'One number is still useful. Keep checking how you feel the morning after. It tells you more than any study.',
      notYet: 'No problem. Try it tonight. A morning check is enough.',
      didNotDrink: "You didn't drink, so there's nothing to test. That's fine. How did you feel this morning, compared to a morning after drinking?",
    },
  },
  tell_one: {
    title: 'Tell one person',
    text: "Tell [support name] that you're stopping on Day 7. Tell them one way they're able to help.",
    unsafeLink: "Don't feel safe telling anyone at home?",
    unsafeReply: "That's okay. Your safety comes first. Tell your coach instead, or a friend outside your home. If you are in danger, call [local emergency number].",
    replies: {
      yes: 'That took courage. Saying it out loud makes it real. [support name] is now part of your team.',
      partly: 'Good start. Hinting at it still counts. Try saying the full message before Day 7.',
      notYet: "That's okay. It's a big step. You have until Day 7. Want to start with your coach?",
    },
    coach: 'Message my coach',
  },
  clear_one: {
    title: 'Clear one place',
    text: 'Today, clear alcohol from [place]. Move it, give it away, or pour it out. Then put one thing from your list there instead.',
    extra04b: "This is about where alcohol is kept, not how much you drink. Move it to one other place. Don't pour it out yet. Keep drinking as you do now until your doctor has a plan.",
    replies: {
      yes: "Great. One place is clear. It's a small step, and it makes Day 7 easier. On Day 7, you clear the rest.",
      partly: 'Moving it is a good start. Even out of sight helps. Finish it on Day 7.',
      notYet: "That's fine. Some people find this one hard. Try a tiny version: move one bottle to a high shelf.",
    },
  },
  first_af_drink: {
    title: 'First drink, alcohol-free',
    text: 'Buy two alcohol-free drinks you like. Tonight, make the first drink of your evening one of them. Then carry on as you normally would.',
    textPregnant: 'Buy two alcohol-free drinks you like. Tonight, make the first drink of your evening one of them.',
    extra04b: 'After your alcohol-free drink, keep your drinking as it is now.',
    replies: {
      yes: 'Nice. Your hands and your evening learned a new first step. That\'s the same step you take from Day 7.',
      partly: 'Buying them is half the job. Tonight, try having one first.',
      notYet: 'No problem. Pick one up today. It helps to have one cold in the fridge for Day 7.',
    },
  },
  set_up_tomorrow: {
    title: 'Set up tomorrow',
    text: 'Get your evening ready. Buy food for a proper meal. Put an alcohol-free drink in the fridge. Tell [support name] what time your hard hour is, so they know when to check in.',
    checklist: ['Food for tomorrow', 'Alcohol-free drink in the fridge', 'Told [support name] my hard hour', 'One drink only bought for Day 7'],
    extra04b: "Check your doctor's plan for Day 7 and the days after. Follow it, even if it's different from this plan.",
    replies: {
      yes: "You're ready. Tonight is planned, and someone knows. That's how people make it through the first evening.",
      partly: 'Good. Finish the rest before your usual drinking time. The fridge drink matters most.',
      notYet: "That's okay. You have time today. Before your usual drinking time, get one alcohol-free drink and something to eat.",
    },
  },
  first_24h: {
    title: 'Live your first 24 hours',
    shown: 'Your first 24 hours',
    text: 'Follow your plan tonight. Clear the rest of the alcohol. Send [support name] a quick message before your hard hour. Tomorrow morning, do your one thing: [morning thing].',
    replies: {
      yes: 'Your first 24 hours, done to plan. That\'s huge. Most people never plan a day this well.',
      partly: "You got through it. That's what counts. Which part was hardest? Your coach would love to hear.",
      notYet: "That's okay. Today is a new 24 hours. Pick one thing from your plan and do it before lunch.",
    },
    extraPlaces: "There's still alcohol in [place]. Clear it today, or ask someone to take it.",
  },
} as const;

/* ---------- Ongoing exercises (weeks 2 to 12) ---------- */

export const ongoingCommon = {
  toolsTitle: 'Exercises',
  homeCard: 'This week: [exercise name] · [minutes] min',
} as const;

export const urgeSurf = {
  name: 'Urge surfing',
  minutes: '6',
  start: {
    title: 'Urge surfing',
    body: "Use this when you feel a craving now, or to practise with one you remember. You'll watch the urge like a wave. You won't fight it, and you won't give in to it.",
    real: 'I have a craving now',
    memory: 'Practise with a memory',
  },
  rate: { title: 'How strong is it?', ends: ['0 = none', '10 = the strongest'], button: 'Start the guide' },
  onScreen: "Watch it. Don't fight it.",
  voice: [
    'Sit somewhere comfortable. Let your feet rest on the floor. (pause 3s)',
    "If you're practising with a memory, bring back a time you wanted a drink. Where were you? Who was there? (pause 5s)",
    'Now notice the urge. Where do you feel it in your body? Your mouth. Your throat. Your chest. Your stomach. Your hands. (pause 5s)',
    "Pick the spot where it's strongest. Rest your attention there. (pause 5s)",
    'Notice what it feels like. Is it warm or cool? Tight or loose? Still, or moving? (pause 5s)',
    "You don't have to change it. Only watch it. (pause 5s)",
    'Breathe in slowly. (pause 3s) And out. (pause 3s)',
    "Picture the urge as a wave. Notice if it's rising. (pause 5s)",
    "If it gets stronger, that's okay. Waves rise before they fall. Keep breathing. Stay on top of it. (pause 8s)",
    'Breathe in. (pause 3s) And out. (pause 3s)',
    'Notice the edges of the feeling. Has it changed shape? Has it moved? (pause 8s)',
    'Thoughts will come. "I need a drink." "This won\'t stop." Notice them as thoughts. Let them pass, like cars going by. (pause 8s)',
    'Breathe in. (pause 3s) And out. (pause 3s)',
    'Check the wave again. Is it at the top, or starting to fall? (pause 8s)',
    'Stay with it a little longer. (pause 10s)',
    'Every wave you ride makes the next one smaller. (pause 3s)',
    "When you're ready, open your eyes.",
  ],
  again: { title: 'How strong is it now?', ends: ['0 = none', '10 = the strongest'] },
  replyLower: 'It went from [before] to [after]. You rode it. Each wave you ride teaches your brain the urge passes.',
  replySame: "Some waves take longer. That's okay. Let's do 5-5-5 breathing, then check again.",
  sosOption: 'Surf it',
  wavesLine: 'Waves ridden: [count]',
} as const;

export const sleepReset = {
  name: 'Sleep reset',
  minutes: '5',
  setup: {
    title: 'Sleep reset',
    body: 'Sleep after stopping drinking is often patchy at first. It gets better. Two simple rules help most.',
    rule1: 'Get up at the same time every day, even after a bad night.',
    timeLabel: 'My wake-up time for the next 2 weeks',
    rule2: "Bed is for sleep. If you're awake for about 20 minutes, get up. Sit somewhere dim. Go back when you feel sleepy.",
    checklistLabel: 'Pick two more for your wind-down',
    checklist: ['Phone away 1 hour before bed', 'No caffeine after 2 pm', 'A warm shower before bed', 'Dim lights after 9 pm', "Write tomorrow's to-do list before bed", 'No naps longer than 20 minutes'],
    switchLabel: 'Ask me about my sleep each morning',
    button: 'Start my sleep reset',
  },
  log: {
    title: 'Last night',
    asleepLabel: 'About what time did you fall asleep?',
    wakeUpsLabel: 'How many times did you wake up?',
    wakeUps: ['0', '1', '2', '3', '4 or more'],
    restedLabel: 'How rested do you feel?',
    ends: ['0 = exhausted', '10 = fully rested'],
    button: 'Save',
    reply: 'Saved. Night [night number] of 14.',
  },
  result: {
    title: 'Your two weeks of sleep',
    body: 'Your rested score went from [first 3 nights average] to [last 3 nights average].',
    replyUp: "Your sleep is coming back. Keep the same wake time. It's doing the work.",
    replyNotUp:
      "Sleep is still hard for you. That's worth a chat with a doctor. Poor sleep for more than 2 weeks after stopping has good treatments, and most don't need sleeping pills.",
    doctor: 'Find a doctor',
    keepGoing: 'Keep going',
  },
} as const;

export const thoughtCheck = {
  name: 'Thought check',
  minutes: '6',
  catch: {
    title: 'Catch the thought',
    body: 'Some thoughts give us permission to drink. Which one has shown up lately?',
    chips: [
      '"I\'ve proved I\'m in control. One is fine."',
      '"One won\'t hurt."',
      '"I deserve it after today."',
      '"I\'ve done so well, I\'ve earned one."',
      '"Nobody will know."',
      '"It\'s a special day."',
      '"I\'ll start again tomorrow."',
      '"I\'m cured now. I\'m able to drink normally."',
    ],
    other: 'Other',
    otherPlaceholder: 'Write your own',
    sliderLabel: 'How much do you believe it right now?',
    ends: ['0 = not at all', '10 = completely'],
    button: 'Next',
  },
  check: {
    title: 'Check it',
    f1: 'What happened the last time I believed this?',
    f2: 'What would I tell a friend who said this?',
    f3: 'What does my diary or my day count say?',
    helper3: '[day X] days free. [money saved] saved.',
    button: 'Next',
  },
  truer: {
    title: 'A truer thought',
    body: "Write a thought that's fair and true. It doesn't have to be cheerful.",
    examples: ['"I stay in control by not starting."', '"One always leads to more for me."', '"I do deserve something. A good meal and rest."', '"My free days are worth more than one evening."', '"A special day is better with a clear head."'],
    fieldLabel: 'My truer thought',
    sliderLabel: 'Now, how much do you believe the first thought?',
    button: 'Save',
    reply: "Saved. You went from [before] to [after]. Thoughts aren't orders. You checked this one, and it didn't hold up.",
  },
  sosLine: 'Your truer thought: [truer thought].',
} as const;

export const goodThings = {
  name: 'Good things plan',
  minutes: '7',
  enjoy: {
    title: 'What do you enjoy?',
    body: 'Drinking took time from other things. What do you enjoy, or used to, or want to try?',
    chips: ['Walking', 'Running', 'Gym', 'Swimming', 'Cooking', 'Music', 'Reading', 'Films', 'Gaming', 'Gardening', 'Art or crafts', 'Fixing things', 'Time with kids', 'Seeing friends', 'Faith or prayer', 'Volunteering', 'Learning something new', 'Sport', 'Being in nature', 'Other'],
    button: 'Next',
  },
  pick: {
    title: 'Three good things this week',
    slots: ['Something fun', 'Something that matters to me', 'Something with other people'],
    helper: 'Keep them small. A 20-minute walk counts. Put at least one in your old drinking time.',
    button: 'Add to my week',
    reply: "Added. We'll remind you an hour before each one.",
  },
  review: {
    title: '[good thing]',
    s1: 'How much did you enjoy it?',
    s2: 'How much did it matter to you?',
    ends: ['0 = not at all', '10 = a lot'],
    notDone: "I didn't do it",
    reply: 'Saved. Your best ones so far: [top 3 by score].',
    replyNotDone: "That's fine. Was it too big? Try a smaller version this week.",
  },
  doctorLine: 'Low mood that lasts is worth talking to a doctor about.',
} as const;

export const eventPlanner = {
  name: 'Event planner',
  minutes: '6',
  event: {
    title: 'Plan an event',
    chips: ['Party', 'Wedding', 'Brunch', 'Client or work dinner', 'Work trip', 'Work event', 'Dinner out', 'Holiday', 'Match night', 'Family visit', 'Other'],
    dateLabel: 'When?',
    sliderLabel: 'How risky does it feel?',
    ends: ['0 = easy', '10 = the hardest'],
    button: 'Next',
  },
  plan: {
    title: 'Your plan for [event]',
    drink: 'What will I drink?',
    line: 'My line if someone offers:',
    who: "Who there knows I don't drink, or will I tell?",
    leave: 'When will I leave?',
    home: 'How do I get home?',
    homeChips: ['I drive', 'Taxi', 'Lift from someone', 'Walk', 'Public transport'],
    helperHome: 'Driving gives you a reason to say no that nobody argues with.',
    button: 'Save my plan',
    reply: "Saved. We'll show it the morning of [event].",
  },
  after: {
    question: 'How did [event] go?',
    options: ['Went to plan', "Hard, but I didn't drink", 'I had a drink'],
    replyPlan: 'Well done. You planned it and you did it.',
    savePlan: 'Save this plan for next time',
    done: 'Done',
    replyHard: "That's a real win. The hard ones teach you most. What helped?",
  },
} as const;

export const decisionChain = {
  name: 'Decision chain',
  minutes: '7',
  start: {
    title: 'Decision chain',
    body: "A drink rarely starts with the drink. It starts with small choices earlier in the day. Let's trace one.",
    slip: 'A slip',
    closeCall: 'A close call',
  },
  build: {
    title: 'What happened, step by step?',
    body: 'Start with the drink, or the moment you nearly had one. Then go back one step at a time.',
    stepLabel: 'Before that...',
    placeholders: ['I skipped lunch.', 'I said yes to drinks after work "for a soda".', 'I walked past the shop.', "I didn't reply to my buddy."],
    add: 'Add a step',
    done: "That's the start",
  },
  exit: {
    title: "Where's the earliest exit?",
    body: 'Tap the earliest step where a different choice would have changed the end.',
    fieldLabel: 'Next time, at that step, I will...',
    button: 'Save',
    reply: "Saved. Now you know where the chain starts. Next time, you step off earlier, when it's easier.",
  },
  plan: 'If [step], then [new choice]',
} as const;

export const problemSolver = {
  name: 'Problem solver',
  minutes: '8',
  name1: {
    title: "What's weighing on you?",
    chips: ['Work', 'Money', 'A relationship', 'Family', 'Health', 'Loneliness', 'Boredom', 'Housing', 'Other'],
    fieldLabel: 'Say it in one sentence',
    placeholder: 'The problem is...',
    button: 'Next',
  },
  options: {
    title: 'Every option, even silly ones',
    body: "Write anything that comes to mind. Don't judge them yet.",
    fieldLabel: 'Option [n]',
    button: 'Next',
  },
  score: { title: 'Which is most doable?', ends: ['0 = not doable', '10 = easy to do this week'], button: 'Next' },
  step: {
    title: 'Your first step',
    body: 'Your top option is "[top option]". What\'s the first small step?',
    fieldLabel: 'My first step is...',
    dateLabel: 'When?',
    button: 'Save',
    reply: "Saved. We'll check in on [date]. Problems don't need solving in one go.",
  },
  review: {
    question: 'How did "[first step]" go?',
    options: ['Done', 'Partly', 'Not yet'],
    replyDone: "Great. What's the next step?",
    replyPartly: 'Good. What got in the way?',
    replyNotYet: "That's okay. Was the step too big? Make it smaller.",
  },
} as const;

export const lookBack = {
  name: 'Look back',
  minutes: '5',
  rate: { title: 'Week [week number] look back', body: 'Same questions as before. Answer for today.', button: 'See my change' },
  change: {
    title: "What's changed",
    before: 'Before',
    now: 'Now',
    rows: ['How much stopping matters', 'How sure I feel', 'Sleep', 'Energy', 'Mood', 'Worry', 'Focus'],
    line: '[day X] days free · [money saved] saved · [waves ridden] waves ridden',
    fieldLabel: "What's the one change you're proudest of?",
    button: 'Save',
    replyBetter: 'Look at that. This is what [day X] days did. Keep going.',
    replyWorse: "Some changes take longer. Thank you for being honest. Let's talk to someone about it.",
    coach: 'Message my coach',
    doctor: 'Find a doctor',
  },
  doctorLine: "Low mood or worry that lasts beyond 3 to 4 weeks after stopping is worth checking with a doctor. It's common, and it's treatable.",
  progressLine: 'Proudest change: [proudest change]',
} as const;

/* ---------- When to see a doctor ---------- */

export const doctorCard = {
  rowLabel: 'When to see a doctor',
  topProfile: "Here's when to get extra help. Most people never need it. It's good to know.",
  topDay7: "You've stopped. Here's when to get extra help in the weeks ahead.",
  card1: {
    title: 'When to see a doctor or psychiatrist',
    intro: 'Please book a doctor if any of these are true for you:',
    items: [
      'You feel low, flat or hopeless most days, for 2 weeks or more.',
      'You feel worried, tense or on edge most days, for 2 weeks or more.',
      "You get panic attacks: sudden fear, a racing heart, or feeling you'll pass out.",
      'You still have trouble sleeping after 2 weeks without alcohol.',
      "You've ever had a fit (seizure) or seen things when you stopped drinking.",
      'You use other drugs, or take sleeping pills, anxiety pills or strong painkillers.',
      "You're pregnant, or trying to get pregnant.",
      'You keep slipping, even with a plan.',
    ],
    red: "Thoughts of hurting yourself, or that you'd be better off dead? Please talk to someone today.",
    redButton: 'Get support now',
  },
  card2: {
    title: 'What to ask your doctor',
    intro: "You don't have to know the answers. Take this list with you.",
    items: [
      '"Is it safe for me to stop drinking at home?"',
      '"Is there a medicine to help with cravings?" Doctors use medicines like naltrexone and acamprosate. Your doctor decides if one is right for you.',
      '"I drink a lot. Should I take vitamin B1 (thiamine)?"',
      '"Should my liver be checked?"',
      '"How do my other medicines mix with alcohol, and with stopping?"',
      '"My mood, worry or sleep isn\'t getting better. What helps?"',
    ],
    /** Added after "Add this question to my doctor list" on 6.3f. */
    medicineQuestion: '"Is there a medicine to help me stay stopped?"',
    clinic: 'Find a clinic near me',
    save: 'Save this list',
    gotIt: 'Got it',
    replySaved: "Saved to your Profile, under 'When to see a doctor'.",
  },
} as const;
