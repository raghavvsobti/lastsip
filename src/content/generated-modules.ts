/**
 * Copy that the approved file keeps in tables or script blocks: badges, push
 * texts, craving scripts and video scene tables. Parsed from the generated copy
 * tree, never retyped.
 */
import { section, table } from './source';

// ---------------------------------------------------------------- Badges

export const badgesScreen = {
  title: 'Badges',
  program: 'Program badges',
  milestone: 'Milestone badges',
  locked: 'In [N] days',
} as const;

export interface BadgeDef {
  id: string;
  group: 'program' | 'milestone';
  /** Program day (1-7) or milestone day free (1, 3, 7, 14, 30 ... 1825). For `total` badges: total free days (100, 365). */
  day: number;
  /** Total-free-days badge (users with a slip). */
  total?: boolean;
  name: string;
  message: string;
}

export const badges: BadgeDef[] = [
  ...table('Badges > Program badges').map((r) => ({
    id: `program-${r['Badge'].replace('Day ', '')}`,
    group: 'program' as const,
    day: Number(r['Badge'].replace('Day ', '')),
    name: r['Name'],
    message: r['One-line message'],
  })),
  ...table('Badges > Milestone badges').map((r) => {
    const total = /^Total /.test(r['Milestone']);
    const n = Number(r['Milestone'].replace(/^(Day|Total) /, ''));
    return {
      id: total ? `milestone-total-${n}` : `milestone-${n}`,
      group: 'milestone' as const,
      day: n,
      ...(total ? { total: true } : {}),
      name: r['Name'],
      message: r['One-line message'],
    };
  }),
];

// ---------------------------------------------------------------- Push

export interface PushText {
  full: string;
  private: string;
}

const pushRows = (key: string): PushText[] =>
  table(`Push notifications > ${key}`).map((r) => ({ full: r['Full text'], private: r['Private text'] }));

const pushRowsWhere = (key: string, col: string, re: RegExp): PushText =>
  pushRows(key).filter((_, i) => re.test(table(`Push notifications > ${key}`)[i][col]))[0];

const lessonRows = table('Push notifications > Daily lesson reminders');
const lessonRow = (day: string): PushText => {
  const r = lessonRows.find((row) => row['Day'] === day);
  if (!r) throw new Error(`Missing lesson push for ${day}`);
  return { full: r['Full text'], private: r['Private text'] };
};

export const push = {
  lesson: {
    1: lessonRow('1'),
    2: lessonRow('2'),
    3: lessonRow('3'),
    4: lessonRow('4'),
    5: lessonRow('5'),
    6: lessonRow('6'),
    7: lessonRow('7'),
    7.5: lessonRow('7 (doctor-plan users)'),
    redo7: lessonRow('7 (redo after a slip)'),
    evening: lessonRow('7 (evening)'),
  } as Record<number | 'evening' | 'redo7', PushText>,
  morning: pushRows('Morning'),
  trigger: pushRows('Before trigger time'),
  night: pushRows('Night'),
  checkIn: pushRows('Daily check-in'),
  milestones: table('Push notifications > Milestone alerts')
    .filter((r) => /^Day \d+$/.test(r['Milestone']))
    .map((r) => ({
      day: Number(r['Milestone'].replace('Day ', '')),
      full: r['Full text'],
      private: r['Private text'],
    })),
  /** "2, 3, 5 years and each year after": [N] years free. */
  milestoneYears: pushRowsWhere('Milestone alerts', 'Milestone', /years/),
  /** "Total 100 or 365": [total free days] free days in total. */
  milestoneTotal: pushRowsWhere('Milestone alerts', 'Milestone', /^Total/),
  /** Merged evening push, Days 8 to 10 only. */
  eveningMerged: pushRows('Merged evening push, Days 8 to 10 only'),
  /** Check-in merged with the night script (Days 8 to 90). */
  checkInMerged: pushRows('Check-in, merged with the night script (Days 8 to 90)'),
  /** Check-in from Day 31 (3 a week, then weekly). */
  checkInLater: pushRows('Check-in from Day 31 (3 a week, then weekly)'),
  missedCheckIn: pushRows('Missed check-ins'),
  /** Morning and good things (Days 15 to 90). */
  morningGood: pushRows('Morning and good things (Days 15 to 90)'),
  /** Weekend rows, in table order: eve of first weekend, first weekend, Monday after, weekend eve (Days 31 to 90). */
  weekend: pushRows('Weekend'),
  /** Events and firsts: day before an event, day before a first, morning after. */
  events: pushRows('Events and firsts'),
  /** Slip follow-up: morning after, 3 days after. */
  slip: pushRows('Slip follow-up'),
  /** Week-2 warning, weekly exercise, Day 28 check, 60 and 180 thought check. */
  week2: pushRows('Week-2 warning and exercises'),
  /** Monthly cards M4 to M12, in order. */
  monthly: pushRows('Monthly cards'),
  healthWin: pushRows('Health wins'),
  doctor: pushRows('Doctor reminder'),
  /** Safety pushes, in table order: 0.4c Day 3, recentStop mornings, 12-hour body check, Days 8 to 10. */
  safety: pushRows('Safety pushes'),
  /** Day before Day 7: drink path, no-drink path. */
  dayBefore7: pushRows('Day before Day 7'),
  /** 0.6e "Remind me to book": next day, 2 hours after wake-up time. */
  health: pushRows('Health numbers'),
  coachCall: pushRows('Coach call reminder'),
  buddy: pushRows('Buddy'),
  missed: pushRows('Missed lesson nudge'),
};

// ---------------------------------------------------------------- Craving scripts

export interface ScriptSegment {
  /** Spoken words. Never contains personal data. */
  text: string;
  /** Silence after the words, in seconds. */
  pauseAfter: number;
}

export interface ScriptLine {
  /** The voice line as written (pause markers included), for on-screen reading. */
  voice: string;
  segments: ScriptSegment[];
  /** On-screen only lines shown while this voice line plays, e.g. "[reason 1] / [reason 2] / [reason 3]". */
  screen: string[];
}

export interface CravingScriptVersion {
  id: string;
  script: 1 | 2 | 3 | 4 | 5;
  version: 'A' | 'B' | 'C' | 'D' | 'E';
  /** Day free from which this version can play (Script 1 D at 30, E at 90). */
  unlockDay: number;
  lines: ScriptLine[];
}

const SCRIPT_SECTIONS: Record<number, string> = {
  1: 'Script 1: Main (SOS button)',
  2: 'Script 2: Morning',
  3: 'Script 3: Before trigger time',
  4: 'Script 4: Night (sleep)',
  5: 'Script 5: After a slip',
};

/** Splits "Breathe in slowly. (pause) And out. (pause)" into timed segments. */
export function parseSegments(voice: string): ScriptSegment[] {
  const out: ScriptSegment[] = [];
  const re = /\(pause(?: (\d+)s)?\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(voice))) {
    const text = voice.slice(last, m.index).trim();
    const secs = m[1] ? Number(m[1]) : 2;
    if (text) out.push({ text, pauseAfter: secs });
    else if (out.length) out[out.length - 1].pauseAfter += secs;
    last = m.index + m[0].length;
  }
  const tail = voice.slice(last).trim();
  if (tail) out.push({ text: tail, pauseAfter: 0 });
  return out;
}

function parseVersion(script: number, title: string): CravingScriptVersion {
  const key = `Craving scripts > ${SCRIPT_SECTIONS[script]} > ${title}`;
  const lines: ScriptLine[] = [];
  for (const p of section(key).paragraphs) {
    const screen = /^> Screen: (.*)$/.exec(p);
    if (screen) {
      lines[lines.length - 1]?.screen.push(screen[1]);
      continue;
    }
    lines.push({ voice: p, segments: parseSegments(p), screen: [] });
  }
  const version = title.charAt('Version '.length) as CravingScriptVersion['version'];
  const unlock = /opens at day (\d+)/.exec(title);
  return {
    id: `script${script}${version}`,
    script: script as CravingScriptVersion['script'],
    version,
    unlockDay: unlock ? Number(unlock[1]) : 0,
    lines,
  };
}

export const cravingScripts: CravingScriptVersion[] = [
  ...['Version A', 'Version B', 'Version C', 'Version D (opens at day 30)', 'Version E (opens at day 90)'].map((t) =>
    parseVersion(1, t),
  ),
  ...[2, 3, 4, 5].flatMap((n) => ['Version A', 'Version B', 'Version C'].map((t) => parseVersion(n, t))),
];

export const slipScriptNote = section('Craving scripts > Script 5: After a slip').fields[0].value;

// ---------------------------------------------------------------- Videos

export interface VideoScene {
  scene: number;
  onScreen: string;
  voice: string;
  seconds: number;
}

export interface VideoCopy {
  title: string;
  timeLabel: string;
  button: string;
  scenes: VideoScene[];
}

const scenesOf = (key: string): VideoScene[] =>
  table(key).map((r) => ({
    scene: Number(r['Scene']),
    onScreen: r['On-screen text'],
    voice: r['Voice-over'],
    seconds: Number(r['Sec']),
  }));

function fieldOf(key: string, label: string): string {
  const hit = section(key).fields.find((x) => x.label === label);
  if (!hit) throw new Error(`Missing field "${label}" in ${key}`);
  return hit.value;
}

function videoCopy(key: string): VideoCopy {
  const f = Object.fromEntries(section(key).fields.map((x) => [x.label, x.value]));
  return { title: f['Title'], timeLabel: f['Time label'], button: f['Button'], scenes: scenesOf(key) };
}

const noDrinkKey = 'Day 7 > 7.3 Video: The last sip > 7.3 No-drink version';
const samKey = "After Day 7 > S.6 Video: Sam's slip";

/** Text of the bullet whose first words match `start` (S.6 variant lines). */
function bulletStarting(key: string, start: string): string {
  const hit = section(key).bullets.find((b) => b.text.startsWith(start));
  if (!hit) throw new Error(`Missing bullet "${start}" in ${key}`);
  return hit.text;
}

/** S.6 scene 10 played from Day 30 (M30): own on-screen text, voice-over and length. */
function samDay30Scenes(): VideoScene[] {
  const text = bulletStarting(samKey, 'Scene 10, played from M30');
  const onScreen = /On-screen text: "([^"]+)"/.exec(text)?.[1];
  const m = /Voice-over: "(.*)"\s+(\d+) seconds/.exec(text);
  if (!onScreen || !m) throw new Error('Cannot read the S.6 Day 30 scene 10');
  return [...scenesOf(samKey).slice(0, 9), { scene: 10, onScreen, voice: m[1], seconds: Number(m[2]) }];
}

/**
 * S.6 played after "A lot, on more than one day" on Slip 2: scenes 1 to 8, scene 8 again,
 * then the doctor line. The video ends there and the button reads "Find a doctor".
 */
function samHeavy(): { scenes: VideoScene[]; button: string } {
  const text = bulletStarting(samKey, 'Scene 9, played from S.6 when the user chose');
  const voice = /then: "([^"]+)"/.exec(text)?.[1];
  const button = /button reads "([^"]+)"/.exec(text)?.[1];
  if (!voice || !button) throw new Error('Cannot read the S.6 heavy-slip ending');
  const eight = scenesOf(samKey)[7];
  // The 2 min 2 s render ends 8 seconds after the repeated doctor card.
  return { scenes: [...scenesOf(samKey).slice(0, 8), { ...eight, scene: 9 }, { scene: 10, onScreen: eight.onScreen, voice, seconds: 8 }], button };
}

export const videoCopies = {
  trap: videoCopy('Day 1 > 1.1 Video: The trap'),
  gives: videoCopy('Day 2 > 2.2 Video: What alcohol gives you'),
  body: videoCopy('Day 3 > 3.1 Video: Inside your body'),
  mornings: videoCopy('Day 4 > 4.3 Video: The lost mornings'),
  wave: videoCopy('Day 6 > 6.1 Video: Ride the wave'),
  lastSip: videoCopy('Day 7 > 7.3 Video: The last sip'),
  lastSipNoDrink: {
    ...videoCopy('Day 7 > 7.3 Video: The last sip'),
    timeLabel: '3 min',
    scenes: scenesOf(noDrinkKey),
  },
  yourScript: videoCopy('Day 7 > 7.5 Video: Your script'),
  firstNo: videoCopy('Day 5 > 5.0 Video: Your first no'),
  // S.6 Sam's slip. The slip-flow and Day 30 buttons differ, so the table's "Button" field is not used.
  samsSlip: {
    ...videoCopy(samKey),
    button: fieldOf(samKey, 'Button (slip flow)').replace(/ \(opens .*\)$/, ''),
  },
  samsSlipDay30: {
    ...videoCopy(samKey),
    button: fieldOf(samKey, 'Button (Day 30)'),
    timeLabel: '2 min',
    scenes: samDay30Scenes(),
  },
  samsSlipHeavy: {
    ...videoCopy(samKey),
    button: samHeavy().button,
    scenes: samHeavy().scenes,
  },
} satisfies Record<string, VideoCopy>;

export type VideoId = keyof typeof videoCopies;
