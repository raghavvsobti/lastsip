/**
 * Life coach, WhatsApp groups and Emergency copy, word for word from
 * content/full_scripts_v3.md.
 */

export const coach = {
  card: {
    title: 'Your coach',
    nextCheckIn: 'Next check-in: [date]',
    button: 'Message your coach',
    smallPrint: 'Replies within 12 hours. In an emergency, tap SOS.',
  },
  chat: {
    header: '[coach name], your coach',
    placeholder: 'Type a message...',
    voiceNote: 'Hold to talk',
    replyTime: 'Usually replies within 12 hours',
    banner: 'Your coach is not a doctor. In an emergency, call [local emergency number].',
  },
  book: {
    /** Screen-reader label of the calendar button in the chat header (canvas: CoachChat). */
    entryLabel: 'Book a call',
    title: 'Book a call with [coach name]',
    line: 'Pick a time that suits you.',
    q1: 'How long?',
    durations: ['15 minutes', '30 minutes'],
    q2: 'Pick a day',
    q3: 'Pick a time',
    smallPrint: 'Times are in your time zone ([time zone]).',
    button: 'Book this time',
    reply: "Booked. We'll remind you 1 hour before.",
  },
  rate: {
    title: 'How was your chat?',
    placeholder: 'Anything we should do better?',
    button: 'Send',
    reply: 'Thanks. This helps us help you.',
  },
  outOfHours:
    'Thanks for your message. [coach name] is away right now and replies within 12 hours. Having a craving? Tap SOS for your script. Feeling unwell? Call [local emergency number].',
  messages: {
    welcome:
      "Hi [first name], I'm [coach name], your coach for the next few months. I'm here to help you plan for the hard moments, and to cheer you on. You don't have to change anything yet. Do Day 1 when it opens. Want to tell me a bit about why you're here? Reply any time.",
    day3: "Hi [first name], you're halfway through the lessons. How is it going? Has anything surprised you so far? I'd love to hear.",
    day7: '[first name], today was a big day. Well done. How are you feeling tonight? The first days after stopping are often when cravings are strongest. Your SOS script is ready. And I\'m here.',
    day14: "Two weeks, [first name]. How have the evenings been? Here's a heads-up. Somewhere in the next few weeks, a big craving might hit out of nowhere. It's normal, and it passes. Some people also feel flat around now. If the flat feeling hasn't lifted in 2 more weeks, tell me. Want to book a short call to plan your hardest time of day?",
    day30:
      "One month free, [first name]. That's a real achievement. What has changed for you? Sleep, money, mood? Tell me one thing you've noticed.",
    day90:
      "Three months, [first name]. Let's plan for what's coming: holidays, big events, stressful weeks. What's on your calendar that worries you?",
    slip: "Hi [first name], I saw you logged a drink. Thank you for being honest. You still have [total free days] free days behind you. The next 24 hours matter most. Want to plan them with me, or talk through what happened? No judgement. I'm here.",
  },
} as const;

export const whatsapp = {
  title: 'Join a group',
  body: [
    'Talk with 20 to 30 people who started this week. Share wins. Ask for help on hard days.',
    'One of our trained team runs each group.',
  ],
  knowIntro: 'Before you join, please know:',
  know: [
    'Everyone in the group sees your phone number and your WhatsApp name.',
    'What you share is seen by everyone in the group.',
    'You are free to leave at any time.',
  ],
  private: 'Prefer to stay private? Use our in-app group chat. Nobody sees your number there.',
  choose: 'Choose a group:',
  language: 'Language',
  groupType: 'Group type',
  groupTypes: ['Everyone', 'Women only', 'Men only'],
  tick: 'I understand my phone number is visible, and I agree to the group rules.',
  buttons: { join: 'Join on WhatsApp', inApp: 'Use the in-app chat instead', notNow: 'Not now' },
  rules: {
    intro: 'Welcome to the group. A few rules keep this a safe place for everyone.',
    items: [
      'Be kind. No shaming, ever.',
      'No photos, videos or stories that make others want a drink.',
      'No selling or ads.',
      'No medical advice. Ask a doctor instead.',
      'What is shared here stays here. No screenshots.',
      "Feeling unwell, or in danger? Don't wait for a reply here. Tap SOS in LastSip, or call your local emergency number.",
    ],
    moderator: 'Your moderator is [moderator name]. Message them with any problem.',
  },
} as const;

/** The crisis card ("You're not alone"). Opens from "I feel unwell", the mood card, the coach word list and the doctor card. */
export const crisis = {
  title: "You're not alone",
  body: [
    "Thank you for telling us. You matter, and you don't have to carry this on your own.",
    'Please talk to someone now. These people are trained to help, day or night. The call is private.',
  ],
  call: 'Call [local crisis line]',
  callContact: 'Call my emergency contact ([contact name])',
  callEmergency: 'Call [local emergency number] if you are in danger right now',
  waitTitle: 'While you wait:',
  wait: [
    'Stay with someone, or go where there are other people.',
    'Put anything you might use to hurt yourself out of reach.',
    'Try not to drink any more right now. Alcohol makes these thoughts stronger and makes acting on them more likely.',
  ],
  footer: 'LastSip does not replace a doctor.',
  /** Bottom button by entry point: Day 0 (back to the mood card), Slip 2c, the Day 28 check. */
  back: { setup: 'Back to setup', home: 'Back to Home', check: 'Back to my check' },
} as const;

/**
 * The master danger list (7.7, word for word). It is shared by 0.4d, 7.7, the 0.7
 * recent-stop box and Slip 4b, and is never hidden or shortened for any route.
 */
export const dangerList = {
  signs: [
    'have a fit (seizure)',
    'shake badly',
    'see or hear things no one else does',
    'feel confused about where you are',
    'walk unsteadily, see double, or your eyes move in a strange way',
    "are sick again and again, and water won't stay down",
    'have chest pain',
    'have a high temperature, with a racing heart or heavy sweating',
  ],
  timing: 'Danger signs most often start in the first 3 days after your last drink. Some start within hours. Keep watching for a full week [NICE CG100] [ASAM 2020].',
} as const;

export const emergency = {
  entry: {
    label: 'I feel unwell',
    question: 'Are you shaking a lot, sweating a lot, confused, seeing or hearing things, walking unsteadily, seeing double, or being sick again and again?',
    yes: 'Yes',
    no: 'No, I have a craving',
    crisis: "I'm having thoughts of hurting myself",
  },
  title: 'Get help now',
  lead: 'If you have any of these signs, call [local emergency number] now.',
  signs: [
    'A fit (seizure): shaking you have no control over, or passing out.',
    'Seeing, hearing or feeling things no one else does.',
    'Severe shaking of your hands or body.',
    'Confusion: not knowing where you are, what day it is, or who people are.',
    'Walking unsteadily, seeing double, or eyes moving strangely.',
    "Being sick again and again, so water won't stay down.",
    'Chest pain.',
    'A high temperature, with a racing heart or heavy sweating.',
  ],
  call: 'Call [local emergency number] now',
  callContact: 'Call my emergency contact ([contact name])',
  addContact: 'Add an emergency contact',
  tell: 'Tell them: "I stopped drinking alcohol on [date of last drink]." Then tell them which signs above you have.',
  tellNoDate: 'Tell them when you last had a drink. Then tell them which signs above you have.',
  waitTitle: 'While you wait:',
  wait: [
    'Do not stay alone. Ask someone to stay with you.',
    'Do not drive.',
    'Sit or lie down somewhere safe.',
    'Open the front door if you are able, or tell someone where you are.',
  ],
  fitTitle: 'If someone else is having a fit:',
  fit: [
    'Move hard or sharp things away from them. Put something soft under their head.',
    'Do not hold them down. Do not put anything in their mouth.',
    'When the shaking stops, gently roll them onto their side.',
    'Stay with them until help arrives. [NHS]',
  ],
  why: 'If you drank a lot and stop all at once, your body reacts. These signs most often start in the first 3 days after the last drink. Some start within hours [NICE CG100] [ASAM 2020]. They need a doctor straight away. Getting help fast keeps you safe.',
  notEmergency: {
    heading: 'Feeling unwell, but none of the signs above?',
    text: "Mild shakes, sweating, feeling sick, feeling anxious or poor sleep are common after stopping [NHS]. Call your doctor or a helpline today. Tell them you stopped drinking. If you're sick more than twice, or a sign above starts, call [local emergency number].",
    helpline: 'Call a helpline',
    doctor: 'Find a doctor',
  },
  footer: 'LastSip does not replace a doctor.',
} as const;

/** Play release-only service availability, source copy above; no live coach backend. */
export const playCoach = {
  title: 'Coach support',
  notice: 'Live coach chat and call booking are not available in this version. No message is sent and no call is scheduled. If you need urgent help, contact local emergency services.',
  urgent: 'Urgent help',
} as const;
