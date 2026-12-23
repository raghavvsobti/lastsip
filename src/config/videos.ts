/**
 * Lesson videos (720x1280). Eleven files are bundled in the app (assets/videos, about 80 MB): the
 * default of every lesson, Sam's slip and the Day 1 no-drink cut. The other 23 variants load from
 * EXPO_PUBLIC_VIDEO_BASE_URL; without it a variant uses a safe bundled file (src/logic/videos.ts,
 * docs/VIDEOS.md). Posters (one per lesson) are bundled for thumbnails.
 */
import type { VideoId } from '@/content/generated-modules';
import { videoPick, videoSourcesOf, type VideoContext, type VideoPick } from '@/logic/videos';

import { env } from './env';

/** Bundled files by name. Metro needs literal require() paths, so every bundled file is listed here. */
export const BUNDLED: Record<string, number> = {
  'Day1_The_trap.mp4': require('@/assets/videos/Day1_The_trap.mp4'),
  'Day1_The_trap__nodrink.mp4': require('@/assets/videos/Day1_The_trap__nodrink.mp4'),
  'Day2_What_alcohol_gives_you.mp4': require('@/assets/videos/Day2_What_alcohol_gives_you.mp4'),
  'Day3_Inside_your_body.mp4': require('@/assets/videos/Day3_Inside_your_body.mp4'),
  'Day4_The_lost_mornings.mp4': require('@/assets/videos/Day4_The_lost_mornings.mp4'),
  'Day5_Your_first_no.mp4': require('@/assets/videos/Day5_Your_first_no.mp4'),
  'Day6_Ride_the_wave.mp4': require('@/assets/videos/Day6_Ride_the_wave.mp4'),
  'Day7_The_last_sip.mp4': require('@/assets/videos/Day7_The_last_sip.mp4'),
  'Day7_The_last_sip_no_drink.mp4': require('@/assets/videos/Day7_The_last_sip_no_drink.mp4'),
  'Day7_Final_script.mp4': require('@/assets/videos/Day7_Final_script.mp4'),
  'Sams_slip.mp4': require('@/assets/videos/Sams_slip.mp4'),
};

const poster = {
  trap: require('@/assets/posters/Day1_The_trap_poster.jpg'),
  gives: require('@/assets/posters/Day2_What_alcohol_gives_you_poster.jpg'),
  body: require('@/assets/posters/Day3_Inside_your_body_poster.jpg'),
  mornings: require('@/assets/posters/Day4_The_lost_mornings_poster.jpg'),
  firstNo: require('@/assets/posters/Day5_Your_first_no_poster.jpg'),
  wave: require('@/assets/posters/Day6_Ride_the_wave_poster.jpg'),
  lastSip: require('@/assets/posters/Day7_The_last_sip_poster.jpg'),
  lastSipNoDrink: require('@/assets/posters/Day7_The_last_sip_no_drink_poster.jpg'),
  yourScript: require('@/assets/posters/Day7_Final_script_poster.jpg'),
  sam: require('@/assets/posters/Sams_slip_poster.jpg'),
};

/** Default file, bundled copy and poster of every video id. */
export const VIDEO_FILES: Record<VideoId, { file: string; bundled: number; poster: number | null }> = {
  trap: { file: 'Day1_The_trap.mp4', bundled: BUNDLED['Day1_The_trap.mp4'], poster: poster.trap },
  gives: { file: 'Day2_What_alcohol_gives_you.mp4', bundled: BUNDLED['Day2_What_alcohol_gives_you.mp4'], poster: poster.gives },
  body: { file: 'Day3_Inside_your_body.mp4', bundled: BUNDLED['Day3_Inside_your_body.mp4'], poster: poster.body },
  mornings: { file: 'Day4_The_lost_mornings.mp4', bundled: BUNDLED['Day4_The_lost_mornings.mp4'], poster: poster.mornings },
  firstNo: { file: 'Day5_Your_first_no.mp4', bundled: BUNDLED['Day5_Your_first_no.mp4'], poster: poster.firstNo },
  wave: { file: 'Day6_Ride_the_wave.mp4', bundled: BUNDLED['Day6_Ride_the_wave.mp4'], poster: poster.wave },
  lastSip: { file: 'Day7_The_last_sip.mp4', bundled: BUNDLED['Day7_The_last_sip.mp4'], poster: poster.lastSip },
  // The 3-minute no-drink version of 7.3.
  lastSipNoDrink: { file: 'Day7_The_last_sip_no_drink.mp4', bundled: BUNDLED['Day7_The_last_sip_no_drink.mp4'], poster: poster.lastSipNoDrink },
  yourScript: { file: 'Day7_Final_script.mp4', bundled: BUNDLED['Day7_Final_script.mp4'], poster: poster.yourScript },
  // S.6 Sam's slip. The Day 30 and heavy-slip cuts are hosted; the slip-flow cut is bundled.
  samsSlip: { file: 'Sams_slip.mp4', bundled: BUNDLED['Sams_slip.mp4'], poster: poster.sam },
  samsSlipDay30: { file: 'Sams_slip__day30.mp4', bundled: BUNDLED['Sams_slip.mp4'], poster: poster.sam },
  samsSlipHeavy: { file: 'Sams_slip__heavy.mp4', bundled: BUNDLED['Sams_slip.mp4'], poster: poster.sam },
};

/** What to play for a video and user: the file wanted, the stream URL (if hosted) and the bundled file (if any). */
export interface VideoPlan {
  pick: VideoPick;
  /** Stream URL when EXPO_PUBLIC_VIDEO_BASE_URL is set. */
  remote: string | null;
  /** Bundled file to play offline or on failure. null = no safe bundled file: show the transcript only. */
  bundled: number | null;
}

export function videoPlan(id: VideoId, ctx: VideoContext = {}, baseUrl = env.videoBaseUrl): VideoPlan {
  const pick = videoPick(id, ctx);
  const { remote, local } = videoSourcesOf(pick, baseUrl);
  return { pick, remote, bundled: local ? BUNDLED[local] : null };
}
