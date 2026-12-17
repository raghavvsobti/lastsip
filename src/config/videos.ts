/**
 * Lesson videos are bundled in the app (720x1280, about 23 MB in total, in assets/videos),
 * so they play offline. If EXPO_PUBLIC_VIDEO_BASE_URL is set, they stream from there instead
 * (see docs/VIDEOS.md). Posters are bundled for thumbnails.
 */
import type { VideoId } from '@/content/generated-modules';

import { env } from './env';

export const VIDEO_FILES: Record<VideoId, { file: string; bundled: number; poster: number | null }> = {
  trap: { file: 'Day1_The_trap.mp4', bundled: require('@/assets/videos/Day1_The_trap.mp4'), poster: require('@/assets/posters/Day1_The_trap_poster.jpg') },
  gives: { file: 'Day2_What_alcohol_gives_you.mp4', bundled: require('@/assets/videos/Day2_What_alcohol_gives_you.mp4'), poster: require('@/assets/posters/Day2_What_alcohol_gives_you_poster.jpg') },
  body: { file: 'Day3_Inside_your_body.mp4', bundled: require('@/assets/videos/Day3_Inside_your_body.mp4'), poster: require('@/assets/posters/Day3_Inside_your_body_poster.jpg') },
  mornings: { file: 'Day4_The_lost_mornings.mp4', bundled: require('@/assets/videos/Day4_The_lost_mornings.mp4'), poster: require('@/assets/posters/Day4_The_lost_mornings_poster.jpg') },
  wave: { file: 'Day6_Ride_the_wave.mp4', bundled: require('@/assets/videos/Day6_Ride_the_wave.mp4'), poster: require('@/assets/posters/Day6_Ride_the_wave_poster.jpg') },
  lastSip: { file: 'Day7_The_last_sip.mp4', bundled: require('@/assets/videos/Day7_The_last_sip.mp4'), poster: require('@/assets/posters/Day7_The_last_sip_poster.jpg') },
  // The 3-minute no-drink version of 7.3.
  lastSipNoDrink: { file: 'Day7_The_last_sip_no_drink.mp4', bundled: require('@/assets/videos/Day7_The_last_sip_no_drink.mp4'), poster: require('@/assets/posters/Day7_The_last_sip_no_drink_poster.jpg') },
  yourScript: { file: 'Day7_Final_script.mp4', bundled: require('@/assets/videos/Day7_Final_script.mp4'), poster: require('@/assets/posters/Day7_Final_script_poster.jpg') },
};

/** Remote URL when EXPO_PUBLIC_VIDEO_BASE_URL is set, otherwise the bundled file. */
export function videoSource(id: VideoId): string | number {
  if (env.videoBaseUrl) return `${env.videoBaseUrl}/${VIDEO_FILES[id].file}`;
  return VIDEO_FILES[id].bundled;
}
