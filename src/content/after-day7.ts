/**
 * Version 3 copy for everything after Day 7 (workstream E). Parsed from the approved
 * file (content/full_scripts_v3.md) by section, never retyped, so the fidelity test
 * holds by construction. Hand-copied copy for the screens that existed before lives in ./after.ts.
 */
import { body, bulletsOf, cleanTags, field, labelled, list, table, unquote } from './source';

const SLIP = 'After Day 7 > Slip flow >';
const FLOW = 'After Day 7 > Slip flow';

/* ---------------------------------------------------------------- Slip 3, 3b, 4b, Sam */

export const slip3 = {
  thoughtQuestion: field(`${SLIP} Slip 3: What happened?`, 'Second question', 0, true),
  thoughtNone: list(field(`${SLIP} Slip 3: What happened?`, 'Chips')).slice(-1)[0],
  problemRow: field(`${SLIP} Slip 3: What happened?`, 'Third chip row', 0, true),
};

const K = `${SLIP} Slip 3b: What would you say to a friend?`;
export const slip3b = {
  title: field(K, 'Title'),
  body: field(K, 'Body'),
  placeholder: field(K, 'Text box placeholder'),
  examples: list(field(K, 'Examples (tap to use)')),
  button: field(K, 'Button', 0),
  second: { title: field(K, 'Second screen, title'), body: field(K, 'Second screen body'), button: field(K, 'Button', 1) },
  reply: unquote(field(K, 'Reply')),
} as const;

const P = `${SLIP} Slip 4b: Your next 24 hours`;
export const slip4b = {
  title: field(P, 'Title'),
  doctorFirst: field(P, 'Line at the top when a doctor message', 0, true),
  body: field(P, 'Body'),
  tellLabel: field(P, 'Section 1 label'),
  tick: field(P, 'Tick box').replace(/\s*\(.*\)$/, ''),
  clearLabel: field(P, 'Section 2 label'),
  clearItems: list(field(P, 'Checklist', 0)),
  clearOther: 'Other',
  clearLine: field(P, 'Line under the checklist'),
  bodyLabel: field(P, 'Section 3 label'),
  bodyItems: list(field(P, 'Checklist', 1)),
  hardHourLabel: field(P, 'Section 4 label'),
  hardHourLine: field(P, 'Line (filled in)'),
  change: field(P, 'Button under the line'),
  morningLabel: field(P, 'Section 5 label'),
  morningField: field(P, 'Field label'),
  morningPlaceholder: field(P, 'Placeholder'),
  unwellLabel: field(P, 'Section 6 label'),
  unwellLine: field(P, 'Line (fixed)'),
  button: field(P, 'Button'),
  reply: unquote(field(P, 'Reply after saving')),
} as const;

/** Slip 5 buttons and lines that the earlier hand-copied module does not have. */
export const slip5 = {
  oneLine: field(`${SLIP} Slip 5: What would help now?`, 'Line above the buttons when an O11 plan exists'),
  samButton: bulletsOf(`${SLIP} Slip 5: What would help now?`).find((b) => b.startsWith("Watch Sam's story"))!.replace(/\s*\(\d.*$/, '') + ' (2 min)',
} as const;

const S6 = "After Day 7 > S.6 Video: Sam's slip";
export const sam = {
  title: field(S6, 'Title'),
  timeLabel: field(S6, 'Time label'),
  hook: unquote(field(S6, 'Hook (first 5 seconds)')),
  slipButton: field(S6, 'Button (slip flow)').replace(/\s*\(.*\)$/, ''),
  day30Button: field(S6, 'Button (Day 30)'),
  scenes: table(S6).map((r) => ({ scene: Number(r['Scene']), onScreen: r['On-screen text'], voice: r['Voice-over'], seconds: Number(r['Sec']) })),
} as const;

export const slipFlowNote = body(FLOW);

export const skipLink = 'Skip';

/* ---------------------------------------------------------------- Check-in Question 5 and frequency */

const CQ = 'After Day 7 > Daily check-in > Questions 1 to 5';
const CF = 'After Day 7 > Daily check-in > Check-in frequency';
const goodBullet = bulletsOf(CQ).find((b) => b.startsWith('Question 5 filled in'))!;

export const checkinQ5 = {
  text: field(CQ, 'Question 5', 0, true),
  placeholder: field(CQ, 'Text box placeholder'),
  skip: field(CQ, 'Link', 0),
  /** Replies when Question 5 is filled in (rotate). */
  replies: goodBullet.slice(goodBullet.indexOf(':') + 1).split(' / ').map((x) => unquote(x.trim())),
} as const;

export const checkinFrequency = {
  d31: {
    title: field(CF, 'Frequency screen (once, at the Day 31', 0, true),
    body: field(CF, 'Body', 0),
    options: list(field(CF, 'Options', 0)),
    reply: unquote(field(CF, 'Reply', 0)),
  },
  d91: {
    title: field(CF, 'Frequency screen (once, at the first check-in', 0, true),
    body: field(CF, 'Body', 1),
    options: list(field(CF, 'Options', 1)),
    reply: unquote(field(CF, 'Reply', 1)),
  },
  backToDaily: field(CF, 'Line when check-ins go back to daily', 0, true),
  /** Check-in card on days with no planned check-in (from Day 31). */
  anyTime: 'Check in any time.',
  anyTimeButton: 'Check in now',
} as const;

/* ---------------------------------------------------------------- Home cards after Day 7 */

const HT = 'App tabs and SOS > Home tab >';
const HA = `${HT} Home, after Day 7`;
const OTH = `${HT} Other Home cards after Day 7`;

export const homeAfterE = {
  /** "[total free days] free days · This run: Day [day X]" for 30 days after a slip. */
  slipHeader: labelled(HA, 'Header, for 30 days after a slip'),
} as const;

const dayCard = (key: string) => ({
  title: field(key, 'Card title'),
  paragraphs: body(key),
  buttons: list(field(key, 'Buttons')),
});
const d8 = dayCard(`${HT} Home card, Day 8: Your first full day`);
const d9 = dayCard(`${HT} Home card, Day 9: Day two`);
export const day8Card = { title: d8.title, lines: d8.paragraphs, play: d8.buttons[0], gotIt: d8.buttons[1] } as const;
/** Day 9: the first paragraph shows only when the Day 8 check-in answered "Did you drink?" with No. */
export const day9Card = { title: d9.title, yesterday: d9.paragraphs[0], lines: d9.paragraphs.slice(1, 3), play: d9.buttons[0], gotIt: d9.buttons[1] } as const;

const FW = `${HT} Home card FW: Your first weekend free`;
const fwBody = body(FW);
export const firstWeekendCard = {
  title: field(FW, 'Title'),
  intro: fwBody[0],
  planLabel: fwBody[1],
  steps: bulletsOf(FW),
  buttons: list(field(FW, 'Buttons')),
  morning: {
    question: field(FW, 'Morning-after screen, question'),
    options: list(field(FW, 'Morning-after buttons')),
    replyEasy: unquote(field(FW, 'Reply after "Easier than I thought"')),
    replyHard: unquote(field(FW, 'Reply after "Hard, but I didn',0,true)),
    sliderTitle: field(FW, 'After either of the first two replies, title'),
    sliderBody: field(FW, 'Body', 1),
    sliderEnds: list(field(FW, 'Slider')).map((x) => x),
    sliderReply: unquote(field(FW, 'Reply', 0)),
  },
} as const;

const W2 = `${HT} Home card W2: A big wave later is normal (Day 12 to Day 14)`;
export const week2Card = {
  title: field(W2, 'Title'),
  lines: body(W2),
  link: field(W2, 'Link under the body').replace(/\s*\(.*\)$/, ''),
  buttons: list(field(W2, 'Buttons')),
} as const;

const W3 = `${HT} Home card W3: Dreamt about drinking? (Day 18, for 3 days)`;
export const dreamCard = { title: field(W3, 'Title'), body: field(W3, 'Body'), buttons: list(field(W3, 'Buttons')) } as const;

const split = (s: string) => ({ line: s.replace(/\s*Buttons?:.*$/, '').trim(), buttons: (/Buttons?: (.*)$/.exec(s)?.[1] ?? '').replace(/\s*\(.*\)$/, '').split(' / ') });
const slipResume = split(labelled(OTH, 'Slip resume card (the day after a slip check stopped at the crisis card or Emergency screen)'));
const missed = split(labelled(OTH, 'Missed check-ins card (two planned check-ins missed in a row, before Day 90, at most once a week)'));
const noDate = split(labelled(OTH, 'Firsts with no date (first Monday of each month)'));
const story = split(labelled(OTH, 'Story card (Day 30, for 3 days)'));
export const otherCards = {
  slipResume: { line: slipResume.line, button: slipResume.buttons[0] },
  missed: { line: missed.line, buttons: missed.buttons },
  firstsNoDate: { line: noDate.line, button: noDate.buttons[0] },
  story: { line: story.line, buttons: story.buttons },
  thought: {
    title: labelled(OTH, 'Thought check re-offer (60 and 180 days after the last drink), title'),
    body: labelled(OTH, 'Thought check re-offer body'),
    buttons: labelled(OTH, 'Thought check re-offer buttons').split(' / '),
  },
} as const;

/* ---------------------------------------------------------------- Monthly cards M4 to M12 */

const MC = 'After Day 7 > Monthly cards (months 4 to 12) >';
const MKEYS: { id: string; day: number; key: string }[] = [
  { id: 'm4', day: 91, key: 'M4 (Day 91): The "one won\'t hurt" month' },
  { id: 'm5', day: 121, key: 'M5 (Day 121): Dating and new people' },
  { id: 'm6', day: 151, key: 'M6 (Day 151): Who am I now?' },
  { id: 'm7', day: 181, key: 'M7 (Day 181): Drinking dreams' },
  { id: 'm8', day: 211, key: 'M8 (Day 211): Big days and big feelings' },
  { id: 'm9', day: 241, key: 'M9 (Day 241, or earlier): Holidays and trips' },
  { id: 'm10', day: 271, key: 'M10 (Day 271): Helping someone else' },
  { id: 'm11', day: 301, key: 'M11 (Day 301): Check your plan' },
  { id: 'm12', day: 331, key: 'M12 (Day 331): Your first year is close' },
];

export type MonthlyId = 'm4' | 'm5' | 'm6' | 'm7' | 'm8' | 'm9' | 'm10' | 'm11' | 'm12';

export interface MonthlyCardCopy {
  id: MonthlyId;
  /** Free days since the last drink on which the card first shows. */
  day: number;
  title: string;
  paragraphs: string[];
  numbered: string[];
  buttons: string[];
  examples: string[];
  placeholder?: string;
  fieldLabels: string[];
  saveButton?: string;
  reply?: string;
  /** M11 only. */
  buttonNoPlan?: string;
}

const optField = (key: string, label: string, prefix = false): string | undefined => {
  try {
    return field(key, label, 0, prefix);
  } catch {
    return undefined;
  }
};

export const monthlyCards: MonthlyCardCopy[] = MKEYS.map(({ id, day, key }) => {
  const k = `${MC} ${key}`;
  const buttons = optField(k, 'Buttons');
  const single = optField(k, 'Button');
  const examples = optField(k, 'Examples (tap to use)');
  const reply = optField(k, 'Reply');
  return {
    id: id as MonthlyId,
    day,
    title: field(k, 'Title'),
    paragraphs: id === 'm11' ? [field(k, 'Body')] : body(k),
    // M10's three numbered ways; the other cards' bullet lists are dev notes.
    numbered: id === 'm10' ? bulletsOf(k) : [],
    buttons: buttons ? list(buttons) : single ? [single.replace(/\s*\(.*\)$/, '')] : [],
    examples: examples ? list(examples) : [],
    placeholder: optField(k, 'Text box placeholder'),
    fieldLabels: ['Field 1 label', 'Field 2 label', 'Field 3 label'].map((l) => optField(k, l)).filter(Boolean) as string[],
    saveButton: id === 'm6' || id === 'm8' || id === 'm12' ? single : undefined,
    reply: reply ? unquote(reply) : undefined,
    buttonNoPlan: optField(k, 'Button when no plan exists'),
  };
});


/* ---------------------------------------------------------------- Day 28 check and Your body numbers */

const D28 = 'After Day 7 > Day 28 check >';
const DI = `${D28} Day 28 intro`;
const DM = `${D28} Day 28 mood questions`;
const DD = `${D28} Day 28 drinking questions`;
const DR = `${D28} Day 28 results card`;
const DB = `${D28} Your body numbers`;
const dr = (f: string, prefix = true) => unquote(field(DR, f, 0, prefix));

export const day28 = {
  intro: {
    title28: field(DI, 'Title', 0),
    title84: field(DI, 'Title (84 days)'),
    body: field(DI, 'Body'),
    button: field(DI, 'Button'),
  },
  mood: {
    intro: field(DM, 'Intro text'),
    questions: [1, 2, 3, 4].map((n) => field(DM, `Question ${n}`)),
    options: list(field(DM, 'Answer options', 0, true)),
    crisisLink: field(DM, 'Link under every question').replace(/\s*\(.*\)$/, ''),
    more: {
      title: field(DM, 'One more question', 0, true),
      body: field(DM, 'Body'),
      question: field(DM, 'Question', 0),
      options: list(field(DM, 'Options')),
      replyNo: unquote(field(DM, 'Reply if "No"')),
      replyRather: unquote(field(DM, 'Reply if "I', 0, true)),
      ratherButtons: list(field(DM, 'Buttons after "I', 0, true)),
    },
  },
  drinking: {
    intro: field(DD, 'Intro text'),
    q5: { text: field(DD, 'Question 5'), options: list(field(DD, 'Options', 0)) },
    q6: { text: field(DD, 'Question 6', 0, true), options: list(field(DD, 'Options', 1)) },
    q7: { text: field(DD, 'Question 7', 0, true), options: list(field(DD, 'Options', 2)) },
    button: field(DD, 'Button'),
  },
  results: {
    title: field(DR, 'Title'),
    rows: table(DR).map((r) => ({ label: r[''], day0: r['Day 0'], today: r['Today'] })),
    line: field(DR, 'Line under the table'),
    replyZero: dr('Reply (drinking score today is 0'),
    replySome: dr('Reply (drinking score today is 1'),
    someButtons: list(field(DR, 'Buttons after this reply')),
    moodLine: dr('Mood line'),
    moodButtons: list(field(DR, 'Buttons under the mood line')),
    next: field(DR, 'Button'),
    /** The "Day 0" cell for users who did Day 0 before the release. */
    notAsked: 'Not asked',
    /** The 84-day table adds a "Day 28" column. */
    headers: { day0: 'Day 0', day28: 'Day 28', today: 'Today' },
  },
  body: {
    title: field(DB, 'Title'),
    body: field(DB, 'Body'),
    headers: { before: 'Before', now: 'Now' },
    rows: table(DB).map((r) => ({ label: r[''], before: r['Before'], now: r['Now'] })),
    noBefore: field(DB, 'Line when there are no', 0, true),
    button: field(DB, 'Button'),
    replyLower: dr2('Reply when a new number is lower'),
    replyOther: dr2('Reply in every other case'),
    high: dr2('Extra line when the new blood pressure is 140/90'),
    urgent: dr2('Extra line when the new blood pressure is 180/120'),
  },
} as const;

function dr2(label: string): string {
  return unquote(field(DB, label, 0, true));
}

/* ---------------------------------------------------------------- Guide invite (Day 180) and Mentor invite (Day 365) */

const GI = 'After Day 7 > Milestone screens > Guide invite (Day 180)';
const MI = 'After Day 7 > Milestone screens > Mentor invite (Day 365)';
export const guideInvite = {
  title: field(GI, 'Title'),
  paragraphs: body(GI),
  training: bulletsOf(GI),
  buttons: list(field(GI, 'Buttons')),
  replyStart: unquote(field(GI, 'Reply after "Start the training"')),
  replyDone: unquote(field(GI, 'Reply after finishing the training')),
  pausedMessage: cleanTags(field(GI, 'Private message to a guide who logs a slip')),
} as const;
export const mentorInvite = {
  title: field(MI, 'Title'),
  paragraphs: body(MI),
  buttons: list(field(MI, 'Buttons')),
  reply: unquote(field(MI, 'Reply after "Yes, tell me more"')),
} as const;

/* ---------------------------------------------------------------- Progress tab (after a slip, identity line, Block 6) */

const PG = 'After Day 7 > Progress tab';
const slipLine = field(PG, 'Line under it for 30 days after a slip');
export const progressE = {
  slipLabel: field(PG, 'Label for 30 days after a slip'),
  slipRun: /This run: \[day X\] days/.exec(slipLine)![0],
  slipRunZero: /"([^"]+)"\s*\.?$/.exec(slipLine)![1],
  identity: field(PG, 'Line under Block 1 once M6 is saved'),
  goodThingsTitle: field(PG, 'Block 6 title'),
  goodThingsEmpty: field(PG, 'Block 6 empty state'),
} as const;

/* ---------------------------------------------------------------- SOS screen additions */

const SOS = 'App tabs and SOS > SOS screen';
export const sosE = {
  /** Day 15 to Day 90, the first SOS tap after 7 days with no SOS use. */
  bigWave: field(SOS, 'Extra line above the player', 0, true),
  /** Link under the player once M8 is saved. */
  kitLink: field(SOS, 'Link under the player', 0, true),
} as const;

/* ---------------------------------------------------------------- Tools tab additions */

const AF = 'After Day 7 > Tools tab > About alcohol-free beer and wine';
const toolRows = table('After Day 7 > Tools tab');
const toolRow = (label: string) => {
  const r = toolRows.find((x) => x['Row'] === label);
  if (!r) throw new Error(`Tools row not found: ${label}`);
  return { label: r['Row'], line: r['One line'], action: r['Button'] };
};
export const toolsE = {
  afRow: toolRow('About alcohol-free beer and wine'),
  monthlyRow: toolRow('Monthly cards'),
} as const;
export const afDrinks = {
  title: field(AF, 'Title'),
  paragraphs: body(AF),
  button: field(AF, 'Button'),
} as const;

const PF = 'App tabs and SOS > Profile tab';
const profileRows = table(PF);
const profileRow = (label: string) => {
  const r = profileRows.find((x) => x['Row'] === label);
  if (!r) throw new Error(`Profile row not found: ${label}`);
  return { label: r['Row'], line: r['Line or value'], action: r['Action'] };
};
export const profileE = {
  checkIn: profileRow('Check-in'),
  datingTips: profileRow('Show dating tips'),
  guideTraining: profileRow('Guide training'),
} as const;

/* ---------------------------------------------------------------- Community */

const CS = 'App tabs and SOS > Community tab > Stories';
const CB = 'App tabs and SOS > Community tab > My buddy';
const CG = 'App tabs and SOS > Community tab > How to be a good buddy';
const CGR = 'App tabs and SOS > Community tab > Groups';
const quoted = (s: string) => s.split(' / ').map((x) => unquote(x.trim()));
export const communityE = {
  stories: {
    filters: list(labelled(CS, 'Filter chips').replace(/ \(default\)/, '')),
    /** "Week 1" / "Month 1" / "Month 6" / "[N] years" / "Never drank". */
    stageLabels: quoted(labelled(CS, 'Stage labels')),
    helped: labelled(CS, 'Button on a story'),
    report: labelled(CS, 'Link'),
    reportReply: unquote(labelled(CS, 'Report reply')),
    emptyStage: labelled(CS, 'Empty state for one filter'),
    loadFailed: labelled(CS, 'Empty state if the whole list fails to load'),
    meta: labelled(CS, 'Story card meta'),
  },
  buddy: {
    guideLine: labelled(CB, 'Guide line under the body'),
    matched: unquote(labelled(CB, 'Matched')),
    chips: quoted(labelled(CB, 'First-message chips (empty chat)')),
    guideRow: labelled(CB, 'Guide row (under the buddy chat)'),
    placeholder: labelled(CB, 'Chat input placeholder'),
    banner: labelled(CB, 'Chat banner'),
    link: labelled(CB, 'Link at the top of the chat'),
    menu: list(labelled(CB, 'Menu items')),
    leaveConfirm: unquote(labelled(CB, 'Leave confirm')),
    leaveButtons: list(labelled(CB, 'Leave confirm buttons')),
  },
  goodBuddy: { title: field(CG, 'Title'), items: bulletsOf(CG).length ? bulletsOf(CG) : body(CG), button: field(CG, 'Button') },
  groups: {
    header: labelled(CGR, 'In-app group header'),
    mentorTag: labelled(CGR, 'Mentor tag on messages'),
    guideTag: labelled(CGR, 'Guide tag on messages'),
    banner: labelled(CGR, 'Banner for guides and mentors in every chat'),
  },
} as const;
