# Content: how the copy maps into the app

## Sources

- **Scope** (what each screen does): the product spec doc, "LastSip: quit alcohol in 7 days, scope of work".
- **Copy** (every word the user sees): `content/full_scripts_v3.md` (version 3) and `content/exercises_v2.md` (the daily exercises), both approved. `content/CHANGES_v3.md` lists every change from version 2 by screen. They are committed so the app and its tests always build from the same text. `content/exercises_integration_v2.md` says where each exercise sits, what it saves and the safety rules; the rules are implemented in `src/logic/safety.ts`.

## The rule

Every user-facing string comes from `content/full_scripts_v3.md` exactly. Nothing is paraphrased. A test enforces it.

## How it is wired

```
content/full_scripts_v3.md
   |  node scripts/build-content.mjs        (structure only: headings, tables, **Label:** fields, bullets)
   v
src/content/generated/scripts.json
   |
   +--> src/content/generated-modules.ts    tables and script blocks, parsed, never retyped:
   |       badges, push texts (full + private), 17 craving scripts with pauses and
   |       "Screen:" lines, 8 video scene tables, Home day titles, milestones, timeline
   |
   +--> src/content/day0.ts, days.ts, app.ts, after.ts, support.ts
           screen copy copied verbatim into typed objects (one export per screen)
```

`src/content/content-fidelity.test.ts` walks every string exported from `src/content` and checks it appears character for character in `full_scripts_v3.md`, `exercises_v2.md` or `exercises_integration_v2.md` (bold markers removed). Identifier keys are skipped below the top level only, so `content.days` is checked too. About 1,200 strings are checked on every CI run. Keys that hold identifiers (`id`, `icon`, `tags`, `days`, ...) are skipped.

### Placeholders

Placeholders keep their exact text from the copy, e.g. `Day [day X] free`, and are filled at render time by `fill()` in `src/logic/copy.ts`. The "If empty" rules from the placeholder table in the copy are applied in `src/hooks/use-script-vars.ts` and in the screens (for example `[day X]` = 0 shows "Your first day starts now." on Progress, the reasons strip hides with no reasons, `[buddy name]` falls back to "my buddy").

### Source tags

Tags such as `[NHS]` or `[WHO 2023]` are never shown inline and never spoken. `stripSources()` removes them from the text and `<SourceLinks>` shows them as "Source: NHS" links under the card. The link targets live in `src/config/sources.ts` and must be replaced by the medical advisor with the exact page for each of the 35 facts before launch.

### Pauses and spoken lines

Craving scripts are parsed into segments with their pauses (`(pause)` = 2 s, `(pause 3s)` = 3 s). Spoken text never contains personal data or source tags (tested in `src/logic/scripts.test.ts`). Personal data appears only in the on-screen "Screen:" lines.

### Recent copy additions

- Profile "Badges" row (`[earned] of 13 earned`) and the Badges screen (title, section headings, "In [N] days" locked label): `app.profile.rows.badges`, `generated.badgesScreen`, route `src/app/badges.tsx`.
- Home reasons strip with two reasons, one reason, or hidden: `reasonsStrip()` in `src/logic/copy.ts` (tested).

## Where each part of the copy lives

| Copy section | Module | Screen / route |
|---|---|---|
| Day 0 (0.0a to 0.7) | `day0.ts` | `src/app/age.tsx`, `consent.tsx`, lesson steps in `screens/lesson/day0-steps.tsx` |
| Days 1 to 7 | `days.ts`, video tables in `generated-modules.ts` | `screens/lesson/day-steps.tsx`, `day7-steps.tsx`, `day7-closed.tsx` |
| Home, lesson list, SOS, Community, Profile, clinic list | `app.ts` | `screens/home.tsx`, `app/day/[day].tsx`, `app/sos.tsx`, tabs |
| Check-in, Progress, milestones, timeline, Tools, evening plan, slip | `after.ts` | `app/check-in.tsx`, `(tabs)/progress.tsx`, `milestone.tsx`, `timeline.tsx`, `(tabs)/tools.tsx`, `evening-plan.tsx`, `slip.tsx` |
| Life coach, WhatsApp groups, Emergency | `support.ts` | `app/coach/*`, `app/groups/*`, `unwell.tsx`, `emergency.tsx` |
| Craving scripts, push notifications, badges | `generated-modules.ts` | `components/script-player.tsx`, `logic/notify-plan.ts`, `app/badges.tsx` |

## Decisions where the copy is silent

- **Continue buttons.** Some screens in the copy have no button after their reply (for example after "Saved. These are your reasons."). The app reuses the nearest approved label: "Next" (from 0.2) to move on, "Close" (0.7) to leave a day-complete screen, "Continue" (0.4a) after "Remind me later" on 0.4b, and "Done" after a tool.
- **Lesson list labels.** The copy defines six step labels (Video, Read card, Quiz, Write-in, Fact cards, Day complete). Steps with other screen types use the closest one: calculator (4.1) is "Fact cards"; swipe practice (5.2), breathing (6.2), 7.1 and 7.2 are "Read card"; the numbers form, contact form, recorder (6.4) and the promise (7.4) are "Write-in"; 7.0 is "Quiz".
- **Step minutes** (`src/screens/lesson/steps.ts`) are estimates that keep each day within 20 to 30 minutes; videos use their time labels.
- **Hangover mornings** (4.1): each answer counts as the middle of its range (0, 2, 6, 12) and "More than 15" counts as 20 (team estimate, like the 0.5 h and 4 h figures).
- **Money saved and drinks not taken** use all alcohol-free days so far (slips included), so savings never go backwards after a slip. "Days alcohol-free" is the current run.
- **Check-in "I feel unwell" link** shows on Days 8 to 14, i.e. days free 1 to 7.
- **Coach check-ins** on Days 14, 30 and 90 are counted from the Day 7 promise (Day 14 = 7 days after it).
- **Evening card** on Home shows from 2 hours before the usual drinking time until that time.
- **SOS "Talk to someone now"**: buttons for people who are not set are hidden. Buddy matching has no backend in v1, so "Text my buddy" is hidden; "Play my script again" and "Find a clinic near me" show when no emergency contact is set.
- **Version 3 personal screens** (`src/content/personal.ts`). After a reply with no button of its own, 0.6d, 0.6e, 6.5d, 7.1a and 7.3b use "Next". 7.3b for a doctor's taper (before the stop date) shows only its title and top line, then "Next": the copy never tells a taper user to pour away the supply. 7.3b "Done" needs every place answered (or the "No alcohol at home" tick). After "Move Day 7" on 7.1a the user sees the 6.5d reply, then "Next" leaves the lesson (Day 7 is closed until the new date). The 0.6e top line for a pregnancy flag wins over the doctor-route line. UAE users see no 0.6r card until a UAE source exists. "Your 30 days" hides `[snapshot changes]` (no source yet). The practice sentence on 7.4 names the first and last days that have a rating.
- **App voice.** Recorded app-voice audio for the scripts does not exist yet, so the device's text-to-speech reads the voice lines (female or male voice picked by name where the device offers one). Replace `ScriptPlayer`'s speech with recorded files when they are ready.

## Strings outside the approved copy (need copy review)

All of them are in `src/content/app-strings.ts` or marked `NOT IN APPROVED COPY` in code:

| Where | Text |
|---|---|
| Theme picker | "Theme", "Choose a theme", Harbour, Sienna, Nocturne, Pulse, Bloom and Grove |
| Screen-reader labels | "Back", "Close", "Play script", "SOS: help with a craving now", signature area label, "Day [N] done / locked / today", "Locked", "[N] of 5 stars" |
| Validation | "Please enter a real date.", "Please pick a time." |
| Video offline states | "This video needs the internet", offline body, "Videos are not set up in this build yet...", "Try again", "What the video says" |
| Account and sync (`pending.auth`) | Sign-in screen (title, body, "Continue with Google", privacy line, error lines, "Continue without account"), Profile Account rows ("Signed in as [email]", "Sign out" and its warning, "Delete my account and data" and its confirm), sync status lines, developer panel "Saved copies". Review them with the privacy policy: data now leaves the phone (docs/AUTH.md). |
| Calls | "Calls are not available on this device. Please dial [number]." |
| OS permission prompts (`app.config.ts`) | microphone and contacts permission texts |
| Android notification channel | "Reminders" |
| Small composed labels | step counters such as "2 / 7", date field hints "DD", "MM", "YYYY", "Call 998" on the empty clinic list, the "LastSip" name on a share card when the user ticks the box |

## Changing copy

1. Change `content/full_scripts_v3.md` (after review).
2. Run `node scripts/build-content.mjs` if a table, script, heading or push text changed.
3. Update the matching string in `src/content/*.ts` if it is hand-copied.
4. Run `npm test`. The fidelity test fails on any string that no longer matches the approved file.
5. Copy-only changes can ship over the air (docs/OTA.md).


## Safety model (version 3)

All rules from `content/exercises_integration_v2.md` section 7 live in pure functions with Jest tests:

- `src/logic/safety.ts`: inputs A1, A2, AUDIT-C, S1 to S9b, `already_stopped` with the stop date, D.5 and slip escalations. Derived flags (`mostDays`, `heavyMostDays`, `midMostDays`, `bingeHeavy`, `withdrawalSigns`, `epilepsyRisk`, `recentStop`, `oldStop`), the route table (`routeOf`, first match wins), the 0.4 screen (`routeScreen`), 0.4c reason lines, 0.4b top lines and bodies, the six baby flags, the keep-drinking replacement line, video variants (V-2), PHQ-2 and GAD-2, D.5, D.5b, D.6 and D.7, Question 0 triage, Slip 2b routing, the repeat heavy slip rule and the 7.7 low-risk lead. `safety.test.ts` has one test per worked case 1 to 23 (and 12b).
- `src/logic/day7.ts`: 0.4b-plan outcomes, the Day 7 lock, open time (00:00 on `plan.day7Date`, never sooner than Day 6 + 12 h, V-1 fallback, event locks, slip redo), the no-drink version, who sees 0.6d, 6.5d and 7.1a, date ranges, doctor reminder frequency. `src/logic/program.ts` uses it for Day 7.
- `src/config/features.ts`: `normsCard`, `recentStopShakesLine`, `deVisserSecondSentence` and `thirtyDayPromise` are off. Developer builds may switch them on with `EXPO_PUBLIC_FEATURES`. The UAE figure is a hard gate (empty string, never rendered).
- Stored fields: `src/store/state.ts` (`safety`, `alreadyStopped`, `stopDate`, `mood`, `doctorPlan`, `plan`, `bodyChecks`, `slipLowAt`, and the hook fields other engineers fill). `src/store/migrate.ts` loads version 2 saves: old answers map to S1 to S9 as the 0.3 dev note says, old `dependence` stays `withdrawal`, everything else is re-run; a confirmed doctor plan becomes option 4. Tested in `src/store/migrate.test.ts`.
- The shared danger list is `support.dangerList` (7.7 list and timing line), used by 0.4d, 7.7 and the 0.7 recent-stop box.
- Handoff for the remaining version 3 screens: `docs/V3_HANDOFF.md`.

| Where | Text (not in the approved copy, needs copy review) |
|---|---|
| 0.7 [Day 1 open time] | "today", "tomorrow" (named in the 0.7 dev note) |

## Safety and exercises (version 2 notes, still valid where not replaced above)

- **Safety check** has 9 questions (7 pregnancy, 8 medicine, 9 other drugs), then 0.3b Your mood (PHQ-2, `phq2Score`, mood card at 3 or more) and the crisis card (`src/app/crisis.tsx`, copy in `support.crisis`). The mood score never changes the route.
- **Routing** (`routeKind`, `pregnancyFlag`, `day7Locked`, `noDrinkDay7`, `skipsDiary`, D.5 to D.7 in `src/logic/safety.ts`) is pure and covered by `src/logic/safety.test.ts`. `slipRedo` (set by "Redo Day 6 and Day 7") forces the no-drink Day 7 and skips the diary on Days 6 and 7.
- **Drink diary** D.1 to D.4 with D.5 to D.7 is the first step of Days 1 to 7 (`src/screens/lesson/diary-step.tsx`, copy in `src/content/exercises.ts`, checked word for word against `content/exercises_v2.md`).
- **Developer shortcut** never opens Day 7 for a 0.4b user without the doctor-plan flag, and is ignored in builds without `EXPO_PUBLIC_DEV_TOOLS`.

| Where | Text |
|---|---|
| Lesson list | "Diary" (step label named in `exercises_integration_v2.md`) |

### Daily and ongoing exercises

- Copy: `src/content/exercises.ts` (word for word from `content/exercises_v2.md`). Rules: `src/logic/exercises.ts` (tasks, trigger map order, evening slots, sleep rules, ongoing unlocks, doctor rules) and `src/logic/exercise-notify.ts` (One hour in, event and wave-slot pushes), both tested.
- Lesson steps (`src/screens/lesson/steps.ts`): 0.5b/0.5c and 0.6c on Day 0; 0.5d/0.5e first on Day 1; "Yesterday's task" after the diary on Days 1 to 7 (hidden on a redo and on Day 3 for the pregnancy flags); the day's exercise before the day-complete screen; 7.2b (hidden when empty), 7.7b and the doctor card on Day 7. Task cards sit on the day-complete screens, 7.8 and Home.
- Skipped exercises show "Skipped. Do it later." on the lesson list and open at `/exercise/[id]` until Day 7 ends.
- Ongoing exercises open at `/ongoing/[id]` and in Tools under "Exercises" from their first week (urge surfing Day 8, sleep reset Day 11 or from the 3-bad-nights message, thought check week 3, good things and look back week 4, event planner week 5, decision chain week 6 or after a slip, problem solver week 8).
- Sleep rules: a rested score of 3 or lower, or "Badly", is a bad night. 3 in a row: the 6.3 message with "Start my sleep reset". 10 of the last 14: the doctor card (at most once every 14 days).

| Where | Text (pending copy review, `pending` in app-strings.ts) |
|---|---|
| Lesson list | "Slider", "Chips", "Rank", "Timer", "Checklist", "Planner", "Guide" (named in exercises_integration_v2.md) |
| Screen-reader actions on the rank list | "Move up", "Move down" |
| Empty-state fallbacks | "your event", "not logged" (from the exercises_integration_v2.md placeholder table) |
