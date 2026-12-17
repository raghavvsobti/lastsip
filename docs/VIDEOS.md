# Lesson videos

The eight lesson videos are **bundled in the app** from `assets/videos/` (720 x 1280, H.264 CRF 30, mono AAC 64k, about 23 MB in total), so they play offline with no hosting needed. Posters (`assets/posters/*.jpg`) are bundled too.

Optional: set `EXPO_PUBLIC_VIDEO_BASE_URL` to stream full-quality versions from a host instead (steps below). The app falls back to bundled video if streaming fails.

To refresh a bundled video, compress it the same way and replace the file in `assets/videos/` (new build or OTA update):

```bash
ffmpeg -i in.mp4 -vf scale=720:1280 -c:v libx264 -preset veryfast -crf 30 -tune animation -pix_fmt yuv420p -c:a aac -b:a 64k -ac 1 -movflags +faststart assets/videos/Day1_The_trap.mp4
```

## File names the app expects

From `src/config/videos.ts`. The app requests `${EXPO_PUBLIC_VIDEO_BASE_URL}/<file>`:

| Lesson | File |
|---|---|
| 1.1 The trap | `Day1_The_trap.mp4` |
| 2.2 What alcohol gives you | `Day2_What_alcohol_gives_you.mp4` |
| 3.1 Inside your body | `Day3_Inside_your_body.mp4` |
| 4.3 The lost mornings | `Day4_The_lost_mornings.mp4` |
| 6.1 Ride the wave | `Day6_Ride_the_wave.mp4` |
| 7.3 The last sip | `Day7_The_last_sip.mp4` |
| 7.3 The last sip, no-drink version | `Day7_The_last_sip_no_drink.mp4` |
| 7.5 Your script | `Day7_Final_script.mp4` |

Re-rendering a video does not need an app release: upload the new file under the same name. To rename a file, change `src/config/videos.ts` and ship it (OTA is enough, see docs/OTA.md).

## Hosting

Any static HTTPS host that supports HTTP range requests (needed for seeking and for iOS) works. Steps for one good option, then alternatives.

### Cloudflare R2 (no egress fees)

1. Cloudflare dashboard > R2 > Create bucket, e.g. `lastsip-videos`.
2. Upload the eight `.mp4` files (dashboard upload, or `wrangler r2 object put lastsip-videos/Day1_The_trap.mp4 --file Day1_The_trap.mp4 --content-type video/mp4`).
3. Bucket > Settings > Public access: connect a custom domain (e.g. `videos.lastsip.app`) or enable the `r2.dev` URL for testing.
4. Set `EXPO_PUBLIC_VIDEO_BASE_URL=https://videos.lastsip.app` (no trailing slash) in `.env`, in the GitHub repository variables, and in the EAS environment if you build with EAS.

### Alternatives

- **AWS S3 + CloudFront**: private bucket, CloudFront distribution with Origin Access Control, `Content-Type: video/mp4`. Base URL is the CloudFront domain.
- **Bunny.net / other CDNs**: a storage zone plus pull zone; same idea.
- **GitHub Releases**: not recommended. Download URLs redirect and are rate limited.

Set `Cache-Control: public, max-age=31536000` if file names never get reused for different content; otherwise use a shorter max-age, or add a version folder (`/v2/...`) and change the base URL.

### Privacy

The video request carries no user data: same URL for everyone, no query parameters, no cookies. A CDN still sees the phone's IP address, as with any web request; mention video hosting in the privacy policy.

## Offline and missing-URL behaviour

`src/components/video-exercise.tsx`:

- Without `EXPO_PUBLIC_VIDEO_BASE_URL`, playback uses the bundled files.
- If the device is offline, streaming fails, or loading stalls for 15 seconds, the app switches to the bundled version of the same lesson from the beginning. Reconnecting does not interrupt local playback.
- If local playback also fails, the poster, **Try again** and the full transcript appear. Retrying creates a new local player. The transcript includes timestamps and highlights the current scene during playback.
- **Done** always works, so a user is never stuck on a lesson without a connection.
- Scenes whose on-screen text contains personal placeholders (`[reason 1]`, `[my no line]`) get that text drawn over the video, since the videos themselves never contain personal data. When personal text is available, the video stays inline so native fullscreen cannot hide it.
- 7.5 "Your script": if the user recorded their own script on Day 6 and chose "My voice", the video uses the recording in scenes 2 to 8 while the recording is available, then restores the original audio. Scene times come from the `Sec` column of the scene table, so keep the video's scene timing in step with the copy.

## Updating posters

```bash
node scripts/compress-posters.mjs /path/to/folder/with/posters   # needs ImageMagick
```

It reads `*_poster.png` and writes `assets/posters/*_poster.jpg`. Commit the JPGs. Posters are bundled, so new posters ship with the next build or OTA update.
