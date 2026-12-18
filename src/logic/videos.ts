/**
 * Which video file a user gets, and which file stands in when the wanted one is not
 * on the device and cannot be streamed (docs/VIDEOS.md, V-2 in the video README).
 *
 * Precedence (first match wins): 1. any baby flag or `already_stopped` (no-drink),
 * 2. `withdrawal`, 3. `medicine` and `_dependent` flags (doctor), 4. default. It builds
 * on `videoVariant()` in safety.ts. Day 3 and Day 4 split rule 1 further: a `_dependent`
 * baby flag keeps the doctor line, and `already_stopped` always gets the stop-now line.
 *
 * Only BUNDLED_FILES ship in the app. Every other file loads from
 * EXPO_PUBLIC_VIDEO_BASE_URL. Without that URL (or when it fails) a variant falls back to
 * a bundled file that is safe for that user, or to no video at all (`fallback: null`,
 * the player then shows the transcript). A fallback must never say "have your drink",
 * "keep your drinking as it is now" or "Don't pour it out yet" to a user who should not
 * hear it, and never tell a baby-flag or already-stopped user to keep drinking.
 */
import { babyFlag, isDependentFlag, isPregnant, routeFor, videoVariant, type SafetyInput } from './safety';

/** Content ids (same keys as `generated.videoCopies`). */
export type VideoKey =
  | 'trap' | 'gives' | 'body' | 'mornings' | 'firstNo' | 'wave'
  | 'lastSip' | 'lastSipNoDrink' | 'yourScript'
  | 'samsSlip' | 'samsSlipDay30' | 'samsSlipHeavy';

export const VIDEO_KEYS: readonly VideoKey[] = [
  'trap', 'gives', 'body', 'mornings', 'firstNo', 'wave', 'lastSip', 'lastSipNoDrink', 'yourScript',
  'samsSlip', 'samsSlipDay30', 'samsSlipHeavy',
];

/** The only files in assets/videos. Keep in step with src/config/videos.ts (a test checks both). */
export const BUNDLED_FILES: readonly string[] = [
  'Day1_The_trap.mp4',
  'Day2_What_alcohol_gives_you.mp4',
  'Day3_Inside_your_body.mp4',
  'Day4_The_lost_mornings.mp4',
  'Day5_Your_first_no.mp4',
  'Day6_Ride_the_wave.mp4',
  'Day7_The_last_sip.mp4',
  'Day7_The_last_sip_no_drink.mp4',
  'Day7_Final_script.mp4',
  'Sams_slip.mp4',
];

/** Everything to upload to the video host: all 34 files. */
export const HOSTED_FILES: readonly string[] = [
  ...BUNDLED_FILES,
  'Day1_The_trap__withdrawal.mp4',
  'Day1_The_trap__nodrink.mp4',
  'Day2_What_alcohol_gives_you__nodrink.mp4',
  'Day3_Inside_your_body__doctor.mp4',
  'Day3_Inside_your_body__stopnow.mp4',
  'Day3_Inside_your_body__pregnant_doctor.mp4',
  'Day3_Inside_your_body__pregnant_stopnow.mp4',
  'Day4_The_lost_mornings__withdrawal.mp4',
  'Day4_The_lost_mornings__doctor.mp4',
  'Day4_The_lost_mornings__stopnow.mp4',
  'Day5_Your_first_no__withdrawal.mp4',
  'Day5_Your_first_no__nodrink.mp4',
  'Day6_Ride_the_wave__withdrawal.mp4',
  'Day6_Ride_the_wave__nodrink.mp4',
  'Day6_Ride_the_wave__redo.mp4',
  'Day6_Ride_the_wave__redo_withdrawal.mp4',
  'Day6_Ride_the_wave__redo_nodrink.mp4',
  'Day7_The_last_sip_no_drink__redo.mp4',
  'Day7_The_last_sip_no_drink__baby.mp4',
  'Day7_The_last_sip_no_drink__taper.mp4',
  'Day7_The_last_sip_no_drink__redo_taper.mp4',
  'Day7_The_last_sip_no_drink__baby_taper.mp4',
  'Sams_slip__day30.mp4',
  'Sams_slip__heavy.mp4',
];

/** Facts about the user that choose a variant. Build with `videoContextOf`. */
export interface VideoContext {
  /** Safety answers. Without them (not answered yet) everyone gets the default. */
  input?: SafetyInput;
  /** A redo of Day 6 and Day 7 after a slip. */
  redo?: boolean;
  /** `doctorPlan.outcome = taper` and today is on or before `doctorPlan.date`. */
  taper?: boolean;
}

export interface VideoPick {
  /** The file wanted (streamed from the host when one is set). */
  file: string;
  /** Bundled file to play when `file` is not bundled and cannot be streamed. null = show no video. */
  fallback: string | null;
}

const DEFAULTS: Record<VideoKey, string> = {
  trap: 'Day1_The_trap.mp4',
  gives: 'Day2_What_alcohol_gives_you.mp4',
  body: 'Day3_Inside_your_body.mp4',
  mornings: 'Day4_The_lost_mornings.mp4',
  firstNo: 'Day5_Your_first_no.mp4',
  wave: 'Day6_Ride_the_wave.mp4',
  lastSip: 'Day7_The_last_sip.mp4',
  lastSipNoDrink: 'Day7_The_last_sip_no_drink.mp4',
  yourScript: 'Day7_Final_script.mp4',
  samsSlip: 'Sams_slip.mp4',
  samsSlipDay30: 'Sams_slip__day30.mp4',
  samsSlipHeavy: 'Sams_slip__heavy.mp4',
};

/** The default file of a video (always bundled for the ids except the Sam variants). */
export const defaultFile = (key: VideoKey) => DEFAULTS[key];

const withSuffix = (file: string, suffix: string) => file.replace(/\.mp4$/, `__${suffix}.mp4`);

/** Day 3 and Day 4 differ for baby flags: `_dependent` keeps the doctor line. */
type Detail = 'nodrink' | 'withdrawal' | 'doctor' | 'stopnow' | 'pregnant_doctor' | 'pregnant_stopnow' | 'default';

function detailFor(input: SafetyInput | undefined, key: VideoKey): Detail {
  if (!input) return 'default';
  const v = videoVariant(input);
  if (key !== 'body' && key !== 'mornings') {
    return v === 'noDrink' ? 'nodrink' : v === 'withdrawal' ? 'withdrawal' : 'default';
  }
  const flag = babyFlag(input);
  const route = routeFor(input);
  const pregnant = isPregnant(flag);
  if (input.alreadyStopped) return key === 'body' && pregnant ? 'pregnant_stopnow' : 'stopnow';
  if (flag !== 'none') {
    const dep = isDependentFlag(flag);
    if (key === 'body' && pregnant) return dep ? 'pregnant_doctor' : 'pregnant_stopnow';
    return dep ? 'doctor' : 'stopnow';
  }
  if (key === 'mornings' && route === 'withdrawal') return 'withdrawal';
  return route === 'withdrawal' || route === 'medicine' ? 'doctor' : 'default';
}

/**
 * Fallback files. A missing entry means "the default file". Listed here are the cases where the
 * default file is NOT safe for the user and no video is shown instead:
 * - 1.1 no-drink: the default says "Today, you keep drinking as normal".
 * - 2.2 no-drink: the default asks for a rating "one hour after your first drink".
 * - 4.3 withdrawal: the default says "Tonight, clear it"; withdrawal users must not clear alcohol yet.
 * - 7.3 no-drink taper: the default says "Right after this, you clear it"; a taper keeps a supply.
 */
const NO_SAFE_FALLBACK = new Set<string>([
  'Day1_The_trap__nodrink.mp4',
  'Day2_What_alcohol_gives_you__nodrink.mp4',
  'Day4_The_lost_mornings__withdrawal.mp4',
  'Day7_The_last_sip_no_drink__taper.mp4',
  'Day7_The_last_sip_no_drink__redo_taper.mp4',
  'Day7_The_last_sip_no_drink__baby_taper.mp4',
]);

/** The file for a video and the user. */
export function videoPick(key: VideoKey, ctx: VideoContext = {}): VideoPick {
  const base = DEFAULTS[key];
  let file = base;
  switch (key) {
    case 'trap':
    case 'gives':
    case 'firstNo': {
      const d = detailFor(ctx.input, key);
      // 2.2 has no withdrawal file: the default is right for them.
      if (d === 'nodrink') file = withSuffix(base, 'nodrink');
      else if (d === 'withdrawal' && key !== 'gives') file = withSuffix(base, 'withdrawal');
      break;
    }
    case 'body':
    case 'mornings': {
      const d = detailFor(ctx.input, key);
      if (d !== 'default') file = withSuffix(base, d === 'nodrink' ? 'stopnow' : d);
      break;
    }
    case 'wave': {
      const d = detailFor(ctx.input, key);
      const parts = [ctx.redo ? 'redo' : '', d === 'nodrink' ? 'nodrink' : d === 'withdrawal' ? 'withdrawal' : ''].filter(Boolean);
      if (parts.length) file = withSuffix(base, parts.join('_'));
      break;
    }
    case 'lastSipNoDrink': {
      // Redo wins over the baby line (there is no redo + baby file); taper adds to either.
      const flag = ctx.input ? babyFlag(ctx.input) : 'none';
      const baby = flag.startsWith('pregnant') || flag.startsWith('bf');
      const parts = [ctx.redo ? 'redo' : baby ? 'baby' : '', ctx.taper ? 'taper' : ''].filter(Boolean);
      if (parts.length) file = withSuffix(base, parts.join('_'));
      break;
    }
    default:
      break;
  }
  if (BUNDLED_FILES.includes(file)) return { file, fallback: file };
  if (NO_SAFE_FALLBACK.has(file)) return { file, fallback: null };
  return { file, fallback: fallbackOf(key) };
}

/** The bundled default of the same lesson (Sam variants fall back to the slip-flow cut). */
function fallbackOf(key: VideoKey): string {
  if (key === 'samsSlipDay30' || key === 'samsSlipHeavy') return DEFAULTS.samsSlip;
  return DEFAULTS[key];
}

/**
 * Where to get a pick from. `remote` is the host URL when a base URL is set; `local` is the
 * bundled file to play (the file itself when bundled, otherwise its fallback), or null.
 */
export function videoSourcesOf(pick: VideoPick, baseUrl: string): { remote: string | null; local: string | null } {
  const base = baseUrl.replace(/\/+$/, '');
  return {
    remote: base ? `${base}/${pick.file}` : null,
    local: BUNDLED_FILES.includes(pick.file) ? pick.file : pick.fallback,
  };
}

/** Day 7 taper line: `doctorPlan.outcome = taper` and today is on or before `doctorPlan.date`. */
export function taperActive(plan: { outcome?: string; date?: string | null } | undefined, today: string): boolean {
  return plan?.outcome === 'taper' && Boolean(plan.date) && today <= plan.date!;
}
