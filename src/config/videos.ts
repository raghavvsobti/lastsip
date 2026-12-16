/**
 * Lesson videos are NOT bundled or committed. They stream from
 * EXPO_PUBLIC_VIDEO_BASE_URL (see docs/VIDEOS.md). Posters are bundled for thumbnails.
 */
import type { VideoId } from '@/content/generated-modules';

import { env } from './env';

export const VIDEO_FILES: Record<VideoId, { file: string; poster: number | null }> = {
  trap: { file: 'Day1_The_trap.mp4', poster: require('@/assets/posters/Day1_The_trap_poster.jpg') },
  gives: { file: 'Day2_What_alcohol_gives_you.mp4', poster: require('@/assets/posters/Day2_What_alcohol_gives_you_poster.jpg') },
  body: { file: 'Day3_Inside_your_body.mp4', poster: require('@/assets/posters/Day3_Inside_your_body_poster.jpg') },
  mornings: { file: 'Day4_The_lost_mornings.mp4', poster: require('@/assets/posters/Day4_The_lost_mornings_poster.jpg') },
  wave: { file: 'Day6_Ride_the_wave.mp4', poster: require('@/assets/posters/Day6_Ride_the_wave_poster.jpg') },
  lastSip: { file: 'Day7_The_last_sip.mp4', poster: require('@/assets/posters/Day7_The_last_sip_poster.jpg') },
  // Not rendered yet: the 3-minute no-drink version of 7.3. Upload it under this name.
  lastSipNoDrink: { file: 'Day7_The_last_sip_no_drink.mp4', poster: require('@/assets/posters/Day7_The_last_sip_poster.jpg') },
  yourScript: { file: 'Day7_Final_script.mp4', poster: require('@/assets/posters/Day7_Final_script_poster.jpg') },
};

export function videoUrl(id: VideoId): string | null {
  if (!env.videoBaseUrl) return null;
  return `${env.videoBaseUrl}/${VIDEO_FILES[id].file}`;
}
