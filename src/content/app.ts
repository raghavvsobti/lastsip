/**
 * Tabs, SOS, Community, Profile and clinic list copy, word for word from
 * content/full_scripts_v3.md, section "App tabs and SOS".
 */
import { table } from './source';

export const brandName = 'LastSip';

export const tabs = {
  home: 'Home',
  progress: 'Progress',
  community: 'Community',
  tools: 'Tools',
  profile: 'Profile',
} as const;

export const homeProgram = {
  header: 'Day [current day] of 7',
  progress: '[days done]/7',
  todayMeta: '[steps] steps · about [minutes] min',
  start: 'Start Day [N]',
  keepGoing: 'Keep going',
  locked: 'Day [N] opens in [hours] h [minutes] min',
  reasonsTwo: 'You stop for [reason 1] and [reason 2].',
  reasonsOne: 'You stop for [reason 1].',
  sos: 'SOS',
} as const;

/** Day titles and lines for the Today card ("Home, Days 0 to 7" table). */
export const dayCards = table('App tabs and SOS > Home tab > Home, Days 0 to 7').map((r) => {
  // A cell can carry a variant note: 'Line. (On a redo after a slip, or with the pregnancy flag: "Other line.")'
  const m = /^(.*?)\s*\(On a redo after a slip, or with (?:the pregnancy flag|a baby flag or `already_stopped`): "([^"]+)"\)\s*$/.exec(r['Day line']);
  return {
    day: Number(r['Day']),
    title: r['Day title'],
    line: m ? m[1] : r['Day line'],
    /** Used on a redo after a slip or with a pregnancy flag. */
    freshStartLine: m ? m[2] : undefined,
  };
});

export const lessonList = {
  progress: '[done] of [total] done',
  types: {
    video: 'Video',
    read: 'Read card',
    quiz: 'Quiz',
    writeIn: 'Write-in',
    facts: 'Fact cards',
    complete: 'Day complete',
  },
  meta: '[type] · [minutes] min',
  states: { done: 'Done', next: 'Up next', locked: 'Locked' },
} as const;

export const homeAfter = {
  header: 'Day [day X] free',
  checkIn: 'Daily check-in. 30 seconds.',
  checkInButton: 'Start',
  checkInDone: 'Checked in today. See you tomorrow.',
  evening: 'Evening is coming. Got something good to drink ready? Tea, juice, sparkling water. Your script is one tap away.',
  health: 'Next health win in [N] days.',
  healthButton: 'See all',
  sos: 'SOS',
} as const;

export const sos = {
  header: 'SOS',
  title: 'Your craving script',
  playerMine: 'Your voice · [time left]',
  playerApp: 'App voice · [time left]',
  pauseLabel: 'Pause script',
  unwell: 'I feel unwell',
  question: 'How do you feel now?',
  better: 'Better',
  stillStrong: 'Still strong',
  afterBetter: 'Well done. You rode that wave.',
  close: 'Close',
  afterStrong: "Let's breathe together.",
  talk: {
    title: 'Talk to someone now',
    body: 'Saying a craving out loud to someone often helps it pass.',
    buddy: 'Text my buddy',
    coach: 'Message my coach',
    contact: 'Call [contact name]',
    again: 'Play my script again',
    clinic: 'Find a clinic near me',
  },
} as const;

export const community = {
  title: 'Community',
  sections: { stories: 'Stories', buddy: 'My buddy', groups: 'Groups' },
  stories: {
    heading: 'Stories from people who stopped',
    line: 'Our team checks every story before it goes up.',
    meta: '[first name or initial] · [stage label]',
    helped: 'This helped me ([count])',
    report: 'Report this story',
    reportReply: 'Thanks. Our team will look at it today.',
    empty: 'No stories at this stage yet. Here are stories from the stages around it.',
    failed: "We couldn't load stories right now. Pull down to try again. Your SOS button works without the internet.",
  },
  buddy: {
    title: 'Find a buddy',
    body: 'A buddy is someone at the same stage as you. You face the same days together. You chat in LastSip. Nobody sees your phone number.',
    button: 'Find me a buddy',
    searching: "Looking for someone at your stage. We'll let you know.",
    matched: "Meet [buddy name]. They're on Day [buddy day]. Say hi.",
    placeholder: 'Type a message...',
    banner: 'Your buddy is not a doctor. In an emergency, call [local emergency number].',
    menu: { report: 'Report', leave: 'Leave buddy chat' },
    leaveConfirm: "Leave this buddy chat? We'll find you a new buddy if you want one.",
    leaveButtons: { leave: 'Leave', stay: 'Stay' },
  },
  groups: {
    join: 'Join a group',
    header: '[group name] · [member count] members',
    rules: 'Group rules',
    mentor: 'Mentor',
  },
} as const;

export const profile = {
  title: 'Profile',
  rows: {
    firstName: { label: 'Your first name', empty: 'Add your first name. Your coach uses it.', action: 'Edit' },
    reasons: { label: 'My reasons', action: 'Edit' },
    numbers: { label: 'My numbers', line: 'Drinks, price and times from Day 0', action: 'Edit' },
    day7: { label: 'My Day 7', line: '[Day 7 weekday], [Day 7 date]', action: 'Change' },
    doctorPlan: { label: "My doctor's plan", line: '[plan outcome]', action: 'Change' },
    health: { label: 'My health numbers', line: 'Blood pressure and liver test', action: 'Open' },
    reminders: {
      label: 'Reminders',
      morning: 'Morning script [time]',
      trigger: 'Before drinking time [time]',
      night: 'Night script [time]',
      checkIn: 'Daily check-in',
      on: 'On',
      off: 'Off',
    },
    privateNotifications: {
      label: 'Private notifications',
      line: 'Your lock screen shows "You have a new message" only.',
      on: 'On',
      off: 'Off',
    },
    voice: {
      label: 'Voice',
      female: 'App voice (female)',
      male: 'App voice (male)',
      mine: 'My voice',
      action: 'Choose',
    },
    contact: { label: 'Emergency contact', empty: 'Add an emergency contact', action: 'Edit' },
    badges: { label: 'Badges', line: '[earned] of 22 earned', action: 'Open' },
    clinic: { label: 'Find a clinic near me', line: 'Help to stop safely', action: 'Open' },
    unwell: { label: 'I feel unwell', line: 'Shaking, sweating or confused? Tap here.', action: 'Open' },
    privacy: { label: 'Privacy policy', line: 'Read how we keep your data safe.', action: 'Open' },
    delete: { label: 'Delete my data', line: 'Removes everything you told us.', action: 'Open' },
  },
  deleteConfirm: {
    title: 'Delete everything?',
    body: 'This removes your answers, reasons, recordings and progress. There is no way to undo this.',
    confirm: 'Delete everything',
    cancel: 'Keep my data',
    done: 'Done. Your data is deleted.',
  },
  footer: 'LastSip does not replace a doctor.',
} as const;

export const clinicList = {
  title: 'Get help to stop safely',
  top: 'Here are places near you that help people stop drinking safely. Many helplines are free to call.',
  row: '[name] · [Clinic or Helpline] · [distance or "Phone"]',
  kinds: { clinic: 'Clinic', helpline: 'Helpline' },
  phone: 'Phone',
  buttons: { call: 'Call', directions: 'Directions' },
  empty: "We don't have a list for your area yet. Please call your own doctor, or [local emergency number] in an emergency.",
} as const;
