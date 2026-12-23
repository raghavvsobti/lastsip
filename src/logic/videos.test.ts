/**
 * Video routing (videos_v3 README, V-2): which file each user gets, which file stands in when the
 * wanted one is not bundled, and that no stand-in says the wrong thing to the wrong user.
 */
import fs from 'node:fs';
import path from 'node:path';

import { generated } from '@/content';

import { emptyAnswers, routeFor, babyFlag, type SafetyAnswers, type SafetyInput } from './safety';
import { BUNDLED_FILES, HOSTED_FILES, VIDEO_KEYS, defaultFile, taperActive, videoPick, videoSourcesOf, type VideoContext, type VideoKey } from './videos';

type Who = 'default' | 'withdrawal' | 'medicine' | 'stopped' | 'pregnant_dep' | 'pregnant_stop' | 'trying_dep' | 'trying_stop' | 'bf_dep' | 'bf_stop' | 'stopped_pregnant' | 'stopped_withdrawal' | 'withdrawal_s8';

const SAFE: [number, number, number] = [3, 1, 0];
const HEAVY: [number, number, number] = [4, 3, 3];

function user(over: Partial<SafetyAnswers>, audit: [number, number, number], extra: Partial<SafetyInput> = {}): SafetyInput {
  return { audit, answers: { ...emptyAnswers(), ...over }, ...extra };
}

const USERS: Record<Who, SafetyInput> = {
  default: user({}, SAFE),
  withdrawal: user({}, HEAVY),
  medicine: user({ s8: true }, SAFE),
  stopped: user({}, SAFE, { alreadyStopped: true, stopDaysAgo: 2 }),
  pregnant_dep: user({ s7: ['pregnant'] }, HEAVY),
  pregnant_stop: user({ s7: ['pregnant'] }, SAFE),
  trying_dep: user({ s7: ['trying'] }, HEAVY),
  trying_stop: user({ s7: ['trying'] }, SAFE),
  bf_dep: user({ s7: ['breastfeeding'] }, HEAVY),
  bf_stop: user({ s7: ['breastfeeding'] }, SAFE),
  stopped_pregnant: user({ s7: ['pregnant'] }, SAFE, { alreadyStopped: true, stopDaysAgo: 2 }),
  stopped_withdrawal: user({}, HEAVY, { alreadyStopped: true, stopDaysAgo: 2 }),
  withdrawal_s8: user({ s8: true }, HEAVY),
};

const file = (key: VideoKey, who: Who, ctx: Omit<VideoContext, 'input'> = {}) => videoPick(key, { input: USERS[who], ...ctx }).file;

describe('the test users sit on the routes they claim', () => {
  it('has the expected route and baby flag', () => {
    expect(routeFor(USERS.default)).toBe('safe');
    expect(routeFor(USERS.withdrawal)).toBe('withdrawal');
    expect(routeFor(USERS.medicine)).toBe('medicine');
    expect(babyFlag(USERS.pregnant_dep)).toBe('pregnant_dependent');
    expect(babyFlag(USERS.pregnant_stop)).toBe('pregnant_stop_now');
    expect(babyFlag(USERS.bf_dep)).toBe('bf_dependent');
    expect(babyFlag(USERS.trying_stop)).toBe('trying_stop_now');
  });
});

describe('Day 1 to Day 2, Day 5 (default / withdrawal / nodrink)', () => {
  it.each([
    ['trap', 'default', 'Day1_The_trap.mp4'],
    ['trap', 'medicine', 'Day1_The_trap.mp4'],
    ['trap', 'withdrawal', 'Day1_The_trap__withdrawal.mp4'],
    ['trap', 'withdrawal_s8', 'Day1_The_trap__withdrawal.mp4'],
    ['trap', 'stopped', 'Day1_The_trap__nodrink.mp4'],
    ['trap', 'stopped_withdrawal', 'Day1_The_trap__nodrink.mp4'],
    ['trap', 'pregnant_dep', 'Day1_The_trap__nodrink.mp4'],
    ['trap', 'trying_stop', 'Day1_The_trap__nodrink.mp4'],
    ['trap', 'bf_dep', 'Day1_The_trap__nodrink.mp4'],
    ['gives', 'default', 'Day2_What_alcohol_gives_you.mp4'],
    ['gives', 'withdrawal', 'Day2_What_alcohol_gives_you.mp4'],
    ['gives', 'stopped', 'Day2_What_alcohol_gives_you__nodrink.mp4'],
    ['gives', 'bf_stop', 'Day2_What_alcohol_gives_you__nodrink.mp4'],
    ['firstNo', 'default', 'Day5_Your_first_no.mp4'],
    ['firstNo', 'medicine', 'Day5_Your_first_no.mp4'],
    ['firstNo', 'withdrawal', 'Day5_Your_first_no__withdrawal.mp4'],
    ['firstNo', 'pregnant_dep', 'Day5_Your_first_no__nodrink.mp4'],
    ['firstNo', 'stopped_withdrawal', 'Day5_Your_first_no__nodrink.mp4'],
  ] as const)('%s for %s is %s', (key, who, expected) => {
    expect(file(key, who)).toBe(expected);
  });
});

describe('Day 3 Inside your body', () => {
  it.each([
    ['default', 'Day3_Inside_your_body.mp4'],
    ['withdrawal', 'Day3_Inside_your_body__doctor.mp4'],
    ['medicine', 'Day3_Inside_your_body__doctor.mp4'],
    ['trying_dep', 'Day3_Inside_your_body__doctor.mp4'],
    ['bf_dep', 'Day3_Inside_your_body__doctor.mp4'],
    ['trying_stop', 'Day3_Inside_your_body__stopnow.mp4'],
    ['bf_stop', 'Day3_Inside_your_body__stopnow.mp4'],
    ['stopped', 'Day3_Inside_your_body__stopnow.mp4'],
    ['stopped_withdrawal', 'Day3_Inside_your_body__stopnow.mp4'],
    ['pregnant_dep', 'Day3_Inside_your_body__pregnant_doctor.mp4'],
    ['pregnant_stop', 'Day3_Inside_your_body__pregnant_stopnow.mp4'],
    ['stopped_pregnant', 'Day3_Inside_your_body__pregnant_stopnow.mp4'],
  ] as const)('%s gets %s', (who, expected) => {
    expect(file('body', who)).toBe(expected);
  });
});

describe('Day 4 The lost mornings', () => {
  it.each([
    ['default', 'Day4_The_lost_mornings.mp4'],
    ['withdrawal', 'Day4_The_lost_mornings__withdrawal.mp4'],
    ['medicine', 'Day4_The_lost_mornings__doctor.mp4'],
    // baby _dependent flags on withdrawal keep the doctor file, never the withdrawal one (V-2)
    ['pregnant_dep', 'Day4_The_lost_mornings__doctor.mp4'],
    ['trying_dep', 'Day4_The_lost_mornings__doctor.mp4'],
    ['bf_dep', 'Day4_The_lost_mornings__doctor.mp4'],
    ['pregnant_stop', 'Day4_The_lost_mornings__stopnow.mp4'],
    ['trying_stop', 'Day4_The_lost_mornings__stopnow.mp4'],
    ['stopped', 'Day4_The_lost_mornings__stopnow.mp4'],
    ['stopped_withdrawal', 'Day4_The_lost_mornings__stopnow.mp4'],
  ] as const)('%s gets %s', (who, expected) => {
    expect(file('mornings', who)).toBe(expected);
  });
});

describe('Day 6 Ride the wave', () => {
  it.each([
    ['default', false, 'Day6_Ride_the_wave.mp4'],
    ['medicine', false, 'Day6_Ride_the_wave.mp4'],
    ['withdrawal', false, 'Day6_Ride_the_wave__withdrawal.mp4'],
    ['stopped', false, 'Day6_Ride_the_wave__nodrink.mp4'],
    ['bf_dep', false, 'Day6_Ride_the_wave__nodrink.mp4'],
    ['default', true, 'Day6_Ride_the_wave__redo.mp4'],
    ['withdrawal', true, 'Day6_Ride_the_wave__redo_withdrawal.mp4'],
    ['pregnant_stop', true, 'Day6_Ride_the_wave__redo_nodrink.mp4'],
    ['stopped_withdrawal', true, 'Day6_Ride_the_wave__redo_nodrink.mp4'],
  ] as const)('%s, redo %s gets %s', (who, redo, expected) => {
    expect(file('wave', who, { redo })).toBe(expected);
  });
});

describe('Day 7 and Sam', () => {
  it.each([
    ['default', {}, 'Day7_The_last_sip_no_drink.mp4'],
    ['default', { redo: true }, 'Day7_The_last_sip_no_drink__redo.mp4'],
    ['pregnant_stop', {}, 'Day7_The_last_sip_no_drink__baby.mp4'],
    ['bf_dep', {}, 'Day7_The_last_sip_no_drink__baby.mp4'],
    // trying_* hears the default
    ['trying_stop', {}, 'Day7_The_last_sip_no_drink.mp4'],
    ['default', { taper: true }, 'Day7_The_last_sip_no_drink__taper.mp4'],
    ['default', { redo: true, taper: true }, 'Day7_The_last_sip_no_drink__redo_taper.mp4'],
    ['pregnant_dep', { taper: true }, 'Day7_The_last_sip_no_drink__baby_taper.mp4'],
    // no redo + baby file exists: the redo line wins
    ['pregnant_stop', { redo: true }, 'Day7_The_last_sip_no_drink__redo.mp4'],
  ] as const)('7.3 no-drink for %s %j gets %s', (who, ctx, expected) => {
    expect(file('lastSipNoDrink', who, ctx)).toBe(expected);
  });

  it('keeps the drink version, the script and Sam on their own files', () => {
    expect(file('lastSip', 'default')).toBe('Day7_The_last_sip.mp4');
    expect(file('yourScript', 'pregnant_dep')).toBe('Day7_Final_script.mp4');
    expect(file('samsSlip', 'default')).toBe('Sams_slip.mp4');
    expect(file('samsSlipDay30', 'default')).toBe('Sams_slip__day30.mp4');
    expect(file('samsSlipHeavy', 'default')).toBe('Sams_slip__heavy.mp4');
  });

  it('gives everyone the default when the safety answers are missing', () => {
    expect(videoPick('trap').file).toBe('Day1_The_trap.mp4');
    expect(videoPick('body', { input: undefined }).file).toBe('Day3_Inside_your_body.mp4');
  });

  it('plays the taper line only while the taper date has not passed', () => {
    expect(taperActive({ outcome: 'taper', date: '2026-12-20' }, '2026-12-20')).toBe(true);
    expect(taperActive({ outcome: 'taper', date: '2026-12-20' }, '2026-12-21')).toBe(false);
    expect(taperActive({ outcome: 'taper', date: null }, '2026-12-01')).toBe(false);
    expect(taperActive({ outcome: 'medicine', date: '2026-12-20' }, '2026-12-01')).toBe(false);
    expect(taperActive(undefined, '2026-12-01')).toBe(false);
  });
});

/** Every file the routing can pick, over every kind of user and context. */
const ALL_WHO = Object.keys(USERS) as Who[];
const CONTEXTS: Omit<VideoContext, 'input'>[] = [{}, { redo: true }, { taper: true }, { redo: true, taper: true }];
function everyPick() {
  const out: { key: VideoKey; who: Who; ctx: Omit<VideoContext, 'input'>; pick: ReturnType<typeof videoPick> }[] = [];
  for (const key of VIDEO_KEYS) for (const who of ALL_WHO) for (const ctx of CONTEXTS) out.push({ key, who, ctx, pick: videoPick(key, { input: USERS[who], ...ctx }) });
  return out;
}

describe('the file list', () => {
  const picks = everyPick();
  it('only routes to files that exist in the host list, and every hosted file is reachable', () => {
    for (const { pick } of picks) expect(HOSTED_FILES).toContain(pick.file);
    expect(new Set(picks.map((p) => p.pick.file))).toEqual(new Set(HOSTED_FILES));
    expect(HOSTED_FILES).toHaveLength(34);
    expect(new Set(HOSTED_FILES).size).toBe(34);
  });

  it('bundles exactly the 8 defaults plus Day 5, Sam and the Day 1 no-drink cut, and they are the files in assets/videos', () => {
    expect(BUNDLED_FILES).toHaveLength(11);
    const dir = path.join(__dirname, '../../assets/videos');
    expect(fs.readdirSync(dir).filter((f) => f.endsWith('.mp4')).sort()).toEqual([...BUNDLED_FILES].sort());
    const mb = BUNDLED_FILES.reduce((n, f) => n + fs.statSync(path.join(dir, f)).size, 0) / 1e6;
    expect(mb).toBeLessThan(90);
  });

  it('has a default file for every content id, bundled except the two Sam variants', () => {
    for (const key of VIDEO_KEYS) expect(Object.keys(generated.videoCopies)).toContain(key);
    expect(VIDEO_KEYS).toHaveLength(Object.keys(generated.videoCopies).length);
    for (const key of VIDEO_KEYS) if (!key.startsWith('samsSlipDay30') && key !== 'samsSlipHeavy') expect(BUNDLED_FILES).toContain(defaultFile(key));
  });
});

describe('bundled fallback (no EXPO_PUBLIC_VIDEO_BASE_URL, or the stream failed)', () => {
  it('streams hosted variants and plays the bundled file offline', () => {
    const p = videoPick('trap', { input: USERS.withdrawal });
    expect(videoSourcesOf(p, 'https://cdn.example.org/')).toEqual({ remote: 'https://cdn.example.org/Day1_The_trap__withdrawal.mp4', local: 'Day1_The_trap.mp4' });
    expect(videoSourcesOf(p, '')).toEqual({ remote: null, local: 'Day1_The_trap.mp4' });
    const d = videoPick('trap', { input: USERS.default });
    expect(videoSourcesOf(d, '')).toEqual({ remote: null, local: 'Day1_The_trap.mp4' });
  });

  it('falls back to the bundled default of the same lesson, Sam variants to the slip cut', () => {
    expect(videoPick('body', { input: USERS.pregnant_dep }).fallback).toBe('Day3_Inside_your_body.mp4');
    expect(videoPick('wave', { input: USERS.stopped }, ).fallback).toBe('Day6_Ride_the_wave.mp4');
    expect(videoPick('samsSlipDay30').fallback).toBe('Sams_slip.mp4');
    expect(videoPick('samsSlipHeavy').fallback).toBe('Sams_slip.mp4');
  });

  it('shows no video when the bundled default would give that user the wrong advice', () => {
    // The Day 1 no-drink cut is bundled, so these users play their own file offline.
    expect(videoPick('trap', { input: USERS.pregnant_stop }).fallback).toBe('Day1_The_trap__nodrink.mp4');
    expect(videoPick('trap', { input: USERS.stopped }).fallback).toBe('Day1_The_trap__nodrink.mp4');
    expect(videoPick('gives', { input: USERS.bf_stop }).fallback).toBeNull();
    expect(videoPick('mornings', { input: USERS.withdrawal }).fallback).toBeNull();
    expect(videoPick('lastSipNoDrink', { input: USERS.default, taper: true }).fallback).toBeNull();
    expect(videoPick('lastSipNoDrink', { input: USERS.pregnant_stop, redo: true, taper: true }).fallback).toBeNull();
    expect(videoSourcesOf(videoPick('mornings', { input: USERS.withdrawal }), '').local).toBeNull();
  });

  /** Spoken text of a bundled file, from the approved copy (the default scenes of its lesson). */
  const spoken = (bundled: string) => {
    const key = VIDEO_KEYS.find((k) => defaultFile(k) === bundled)!;
    return generated.videoCopies[key].scenes.map((s) => `${s.voice} ${s.onScreen}`).join(' ');
  };
  const KEEP_DRINKING = /have your drink as normal|keep your drinking as it is now|don't pour it out yet/i;
  const CARRY_ON = /keep drinking as normal|one hour after your first drink/i;

  it('never falls back to a file with a "keep drinking" line for the users who must not hear it', () => {
    for (const { key, who, ctx, pick } of everyPick()) {
      if (!pick.fallback) continue;
      if (pick.fallback === 'Day1_The_trap__nodrink.mp4') { expect(pick.file).toBe(pick.fallback); continue; } // a cut made for this user, never a stand-in
      const text = spoken(pick.fallback);
      const route = routeFor(USERS[who]);
      // Only withdrawal users with no baby flag and not already stopped may hear the withdrawal lines, and then only in their own file.
      expect({ key, who, ctx, bad: KEEP_DRINKING.test(text) }).toEqual({ key, who, ctx, bad: false });
      const nodrinkUser = babyFlag(USERS[who]) !== 'none' || USERS[who].alreadyStopped;
      if (nodrinkUser) expect({ key, who, ctx, bad: CARRY_ON.test(text) }).toEqual({ key, who, ctx, bad: false });
      // Withdrawal users (no baby flag; baby _dependent flags keep the doctor cut by V-2) must not be told to clear alcohol tonight (4.3) or after the taper video (7.3).
      if (route === 'withdrawal' && babyFlag(USERS[who]) === 'none' && !USERS[who].alreadyStopped && (key === 'mornings' || ctx.taper)) {
        expect({ key, who, ctx, bad: /Tonight, clear it|you clear it/i.test(text) && pick.file !== pick.fallback }).toEqual({ key, who, ctx, bad: false });
      }
    }
  });

  it('only bundled files carry the "have your drink" style lines in their own default text for the withdrawal route', () => {
    // The default scenes never say them; only the __withdrawal files do (README).
    for (const f of BUNDLED_FILES.filter((x) => !x.includes('__'))) expect(KEEP_DRINKING.test(spoken(f))).toBe(false);
  });
});
