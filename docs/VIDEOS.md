# Lesson videos

Version 4 has 34 video files (720 x 1280, H.264 CRF 33, mono AAC 56k, 4 to 11 MB each). The art, voice, music and sounds are new; scripts and scene times are the same as version 3. **Eleven of them are bundled in the app** from `assets/videos/` (about 76 MB): the 8 default lesson videos, `Day5_Your_first_no.mp4`, `Sams_slip.mp4` and `Day1_The_trap__nodrink.mp4`. They play offline with no hosting. The other 23 files are variants that load from `EXPO_PUBLIC_VIDEO_BASE_URL`. Posters (`assets/posters/*.jpg`, one per lesson, 720 px wide) are bundled too.

## Which file a user gets

`src/logic/videos.ts` (`videoPick`) builds on `videoVariant()` in `src/logic/safety.ts`. Precedence, first match wins (V-2):

1. Any baby flag (`pregnant_*`, `trying_*`, `bf_*`) or `already_stopped`: the no-drink file (`__nodrink`; Day 3 and Day 4 use `__stopnow`, see below).
2. `withdrawal` route: the `__withdrawal` file (Days 1, 4, 5, 6).
3. `medicine` route and `_dependent` flags: the `__doctor` file (Days 3 and 4); everyone else gets the default.
4. Default.

Only `__withdrawal` files say "have your drink as normal", "keep your drinking as it is now" or "Don't pour it out yet". A baby-flag, `already_stopped` or medicine user never gets one. Day 3 and Day 4 keep the doctor file for `_dependent` baby flags and always give `already_stopped` the `__stopnow` file. Day 6 adds `redo` (a redo after a slip). Day 7 no-drink adds `baby` (`pregnant_*` and `bf_*` only), `redo` and `taper` (`doctorPlan.outcome = taper` and today on or before `doctorPlan.date`); `redo` wins over `baby` because no redo + baby file exists. Sam: Slip 5 button gets `Sams_slip.mp4`, or `Sams_slip__heavy.mp4` when the last slip is "A lot, on more than one day"; the Day 30 card gets `Sams_slip__day30.mp4`. The tests in `src/logic/videos.test.ts` list every row.

## What plays without hosting (or when streaming fails)

A file that is not bundled streams from `${EXPO_PUBLIC_VIDEO_BASE_URL}/<file>`. If no URL is set, the device is offline, or streaming errors or stalls for 15 seconds, the app plays the bundled default of the same lesson (Sam's variants play `Sams_slip.mp4`). These variants have **no safe bundled stand-in** and show the poster, a short note and the full transcript instead of a video:

| Hosted file | Why the default must not stand in |
|---|---|
| `Day2_What_alcohol_gives_you__nodrink.mp4` | Default scene 12 asks for a rating one hour after the first drink. |
| `Day4_The_lost_mornings__withdrawal.mp4` | Default says "Tonight, clear it"; withdrawal users must not clear alcohol yet. |
| `Day7_The_last_sip_no_drink__taper.mp4`, `__redo_taper`, `__baby_taper` | Default says "Right after this, you clear it"; a taper keeps a supply. |

So **upload at least these five files** (they are on the list below as well) before a store release that has no video host: without them, baby-flag, already-stopped, 4.3 withdrawal and taper users get a transcript, not a video. Done always works. The rule lives in `NO_SAFE_FALLBACK` in `src/logic/videos.ts`, and a test checks every fallback against the approved copy.

## Files to upload to the host

Upload all 34 files, names exactly as listed (the app never renames them). Bundled files are listed too: when a URL is set the app streams them and uses the bundled copy only as the offline fallback. At minimum, upload the 23 variants.

| Group | Files |
|---|---|
| Bundled (11) | `Day1_The_trap.mp4`, `Day1_The_trap__nodrink.mp4`, `Day2_What_alcohol_gives_you.mp4`, `Day3_Inside_your_body.mp4`, `Day4_The_lost_mornings.mp4`, `Day5_Your_first_no.mp4`, `Day6_Ride_the_wave.mp4`, `Day7_The_last_sip.mp4`, `Day7_The_last_sip_no_drink.mp4`, `Day7_Final_script.mp4`, `Sams_slip.mp4` |
| Day 1 (1) | `Day1_The_trap__withdrawal.mp4` |
| Day 2 (1) | `Day2_What_alcohol_gives_you__nodrink.mp4` |
| Day 3 (4) | `Day3_Inside_your_body__doctor.mp4`, `__stopnow`, `__pregnant_doctor`, `__pregnant_stopnow` (all `.mp4`) |
| Day 4 (3) | `Day4_The_lost_mornings__withdrawal.mp4`, `__doctor`, `__stopnow` |
| Day 5 (2) | `Day5_Your_first_no__withdrawal.mp4`, `Day5_Your_first_no__nodrink.mp4` |
| Day 6 (5) | `Day6_Ride_the_wave__withdrawal.mp4`, `__nodrink`, `__redo`, `__redo_withdrawal`, `__redo_nodrink` |
| Day 7 no-drink (5) | `Day7_The_last_sip_no_drink__redo.mp4`, `__baby`, `__taper`, `__redo_taper`, `__baby_taper` |
| Sam (2) | `Sams_slip__day30.mp4`, `Sams_slip__heavy.mp4` |

The source files are in the `videos_v4/720/` folder of the render. The full list is `HOSTED_FILES` in `src/logic/videos.ts`.

## Updating the bundled videos

Compress a new render the same way and replace the file in `assets/videos/` (new build or OTA update). Do not add more files to `assets/videos/` without updating `BUNDLED_FILES` (`src/logic/videos.ts`) and `BUNDLED` (`src/config/videos.ts`); a test fails if the folder and the list differ, or if the bundle passes 90 MB.

```bash
ffmpeg -i in.mp4 -vf scale=720:1280 -c:v libx264 -preset slow -crf 33 -tune animation -pix_fmt yuv420p -c:a aac -b:a 56k -ac 1 -movflags +faststart assets/videos/Day1_The_trap.mp4
```

Re-rendering a hosted video needs no app release: upload the new file under the same name. To rename a file, change `src/logic/videos.ts` and `src/config/videos.ts` and ship it (OTA is enough, see docs/OTA.md).

## Your own words on the video

The films show sample text for `[reason 1-3]` and `[my no line]`. The app draws the user's own words over the film during those scenes (6.1 scene 9, 7.3 scenes 8, 7.5 scenes 5 and 7), timed from the scene table, and also lists them on the "What the video says" card. Native fullscreen is switched off for these videos because it cannot show the overlay. Lines that add data ("When data exists, add: ...", 7.3 scene 13 "Text [support name] before [hard hour time]", the 6.1 scene 11 button "See what to do") and the flag-specific safety line under 1.1 scene 3 are not drawn yet; they appear only in the transcript when their data exists. Variant files can differ from the default by a few seconds in Day 3 (the pregnancy cuts are 8 seconds shorter), so scene highlighting in the transcript can drift there.

## Hosting

Any static HTTPS host that supports HTTP range requests (needed for seeking and for iOS) works. Steps for one good option, then alternatives.

### Cloudflare R2 (no egress fees)

1. Cloudflare dashboard > R2 > Create bucket, e.g. `lastsip-videos`.
2. Upload the 34 `.mp4` files (dashboard upload, or `wrangler r2 object put lastsip-videos/Day1_The_trap.mp4 --file Day1_The_trap.mp4 --content-type video/mp4`).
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

- Without `EXPO_PUBLIC_VIDEO_BASE_URL`, playback uses the bundled files (see "What plays without hosting" above for variants).
- If the device is offline, streaming fails, or loading stalls for 15 seconds, the app switches to the bundled file chosen for that user from the beginning, or to the transcript when none is safe. Reconnecting does not interrupt local playback.
- If local playback also fails, the poster, **Try again** and the full transcript appear. Retrying creates a new local player. The transcript includes timestamps and highlights the current scene during playback.
- **Done** always works, so a user is never stuck on a lesson without a connection.
- Scenes whose on-screen text contains personal placeholders (`[reason 1]`, `[my no line]`) get that text drawn over the video, since the videos themselves never contain personal data. When personal text is available, the video stays inline so native fullscreen cannot hide it.
- 7.5 "Your script": if the user recorded their own script on Day 6 and chose "My voice", the video uses the recording in scenes 2 to 8 while the recording is available, then restores the original audio. Scene times come from the `Sec` column of the scene table, so keep the video's scene timing in step with the copy.

## Updating posters

```bash
node scripts/compress-posters.mjs /path/to/folder/with/posters   # needs ImageMagick
```

It reads `*_poster.png` and writes `assets/posters/*_poster.jpg`. Commit the JPGs. Posters are bundled, so new posters ship with the next build or OTA update.
