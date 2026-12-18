/**
 * Version 3 copy for everything after Day 7 (workstream E). Parsed from the approved
 * file (content/full_scripts_v3.md) by section, never retyped, so the fidelity test
 * holds by construction. Hand-copied copy for the screens that existed before lives in ./after.ts.
 */
import { body, bulletsOf, field, list, table, unquote } from './source';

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
