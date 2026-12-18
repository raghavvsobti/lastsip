# Version 3 handoff

The foundation for content v3 is on `main`: the copy source (`full_scripts_v3.md`, `exercises_v2.md`, `exercises_integration_v2.md`), the safety model, Day 7 date rules, the Day 0 safety screens, and v3 wording on every screen that already existed. This file lists what is left and where each piece plugs in.

Read first: `docs/CONTENT.md` ("Safety model (version 3)"), `src/logic/safety.ts`, `src/logic/day7.ts`, `src/store/state.ts`.

## Rules for every remaining screen

- Copy goes in `src/content/*` word for word. The fidelity test checks it against all three content files.
- Routes, flags and Day 7 behaviour come from `programState(s)` (`route`, `pregnancy` = baby flag, `alreadyStopped`, `doctorPlan`, `day7Date`, `redo`), `safetyInputOf(s)` and the pure helpers. Never re-derive a route in a screen.
- "Keep drinking" lines: use `useKeepDrinking()` and `replacementText()` from `src/screens/safety/common.tsx`. The original line shows for `withdrawal` only.
- The danger list is `<DangerList />` (never shortened).
- Feature flags: `featureOn()` from `src/config/features.ts`. All four stay off.
- Add every new route to `scripts/smoke-android.sh`. Check all six themes (docs/THEMES.md).

## Hook steps (lesson)

`src/screens/lesson/steps.ts` has `HOOK_STEPS`. Each hook step is already in the day's step list, with its visibility rule, and renders `HookStub` (skips itself) in `src/screens/lesson/index.tsx`. To build one: write the component, register it in `STEP_COMPONENTS`, set its flag to `true`, update `steps.test.ts`.

| Hook kind | Screen | Owner | Visibility (already coded) | Helpers and fields |
|---|---|---|---|---|
| `auditResult` | 0.2r Your result | B | hidden for `oldStop` | `state.audit.score`, `alreadyStopped`, `showsUaeLine()` (UAE line is a hard gate) |
| `normsCard` | 0.6r Your week in numbers | B | `feature.normsCard` and not `already_stopped` | add AUDIT-C 3+ and percentile 67+ (table in integration 7.7, still to code) |
| `pickDay7` | 0.6d Pick your Day 7 | B / D | `showsDay7DatePicker(ctx, '0.6d')` | `pickDay7Range`, `suggestedDay7`, `actions.setDay7Date`, `state.numbers.drinkDays` |
| `healthNumbers` | 0.6e Two numbers worth knowing | B | always | `state.health` (bp1, ggt1, date1, remindBookAt) |
| `confirmDay7` | 6.5d Your Day 7 | D | `showsDay7DatePicker(ctx, '6.5d')` | `confirmDay7Range`, `day7DateTooEarly`, `actions.setDay7Date` |

## B: Day 0 personal screens

- 0.2r, 0.6r, 0.6d, 0.6e: hook steps above.
- Home "Move your Day 7?" card: `moveDay7Prompt()` in `logic/day7.ts`. Copy is under 0.6d in the v3 file.
- Profile rows: `app.profile.rows.day7` and `app.profile.rows.health` exist in content, not rendered yet. "My doctor's plan" is done.
- Push "Remind me to book" (Health numbers table): not scheduled yet.

## C: new lesson screens, Days 1 to 6

Not built: 2.2a Your scale (`scale.day2`), 2.2d weights step (`gainsWeights`; 2.2d copy for title, body, placeholder, reply and weights is in `exercises.beliefTest.gains`), 3.4a / 4.4a / 5.4a / 6.5a Try the words (`identity[]`), 5.2b When they ask why ("My lines" in Tools), 6.0 Am I giving something up? (`scale.day6`), 6.3e The first few weeks, 6.3f Medicine helps too. Add each as a step in `DAYS` in `steps.ts`.

Done on existing screens: 1.3 card 2 no-drink body, 2.1 seven myths with Half true, 3.2 order, 3.3 What I want to protect (`protect.text`), 4.1 extras (`cost.extrasPerWeek`), 5.1, 5.2 (6 lines, tip), 5.3 (6 situations, pregnancy version of 5), all day-complete messages, 6.3 sleep messages.

## D: Day 7

- 7.1a Quick check: not built. Use `showsDay7DatePicker(ctx, '7.1a')`, `actions.setDay7Date(date, true)` (sets `plan.day7Moved`) and `actions.setEventPlanFlag()`.
- 7.3b Pour it away: not built. 7.3 / no-drink video buttons "Clear my home" should open it.
- 7.4 My promise: lines are pre-filled with the 7.4 fallbacks and shown read-only. On signing, the slip line is saved as `promise.slipPlan` and `promise.length = 'forever'`. Still to build: editable lines (120 chars), the "empty slip line" rule, the practice sentence from `identity[]`, the "My promise" Tools row.
- 7.4a Start with 30 days and "Your 30 days": behind `featureOn('thirtyDayPromise')`; the de Visser sentence behind `featureOn('deVisserSecondSentence')`. Fields `promise.length`, `promise.day30Date` exist.
- 7.6 "Day one" badge: the badge label in `days.day7.celebration.badge` is still "Free"; the message is v3.
- Day before Day 7 push: texts parsed as `generated.push.dayBefore7` (drink, no-drink), not scheduled.

Done: 7.0a bodies by lock, 7.0 drink-button and question rules plus the sedative line, 7.1 no-drink doctor line, 7.7 low-risk lead and shared danger list, 7.8 new body.

## E: after Day 7

Not built: Slip 3 thought and problem chip rows, Slip 3b (`slipKindWords`, crisis word list), Slip 4b (`slipPlan24`, button copy in `after.slip.counts.buttons.plan`), Slip 5 "Watch Sam's story" (`after.slip.help.buttons.sam`) and the O11 plan line, check-in Question 5 (`goodThingsDaily[]`; the Days 8 to 30 intro already says "one good thing"), Day 31 wording (`checkIn.introLater`, `questions[].textLater`) and frequency screens (`checkinFrequency`), Home cards after Day 7 (Day 8, Day 9, FW, W2, W3, slip resume, missed check-ins, firsts, story, Thought check re-offer, weekly exercise), slip header, Progress Blocks 1 and 6, new milestone rows, Your 30 days, Guide and Mentor invites, Day 28 check (crisis card `?from=check` already returns "Back to my check"), monthly cards, Community changes, Tools rows, About alcohol-free beer and wine, SOS lines, push cap, priority and phases.

Done: Slip 1, 2, 2b, 2c, 3 options, 4 (never "Days free: 0"), 5 lines and redo rules, check-in Question 0 and its replies, check-in replies, coach messages, Progress drinks counted on drinking days (plus extras), evening card on drinking days, safety pushes (0.4c Day 3, recent-stop mornings, 12-hour body check, Days 9 and 10), doctor reminder frequency.

## Videos

Videos are wired (`logic/videos.ts`, `config/videos.ts`, docs/VIDEOS.md): 5.0 is step `5.0c`, S.6 opens from Slip 5 and the Day 30 card at `/sams-story?from=slip|day30`. Open hooks: the slip button "Make my 24-hour plan" returns to Slip 5 until Slip 4b has a route; the Day 30 button opens the Thought check with the first chip selected (`?item=sam`).

## Known gaps in the foundation

- Days 8 to 10 for 0.4b-plan option 2 count from "I'm home" in the check-in, but the body-check pushes still count from Day 7.
- The anonymous "withdrawal users who log I stopped before any outcome" metric is not tracked.
- "Talk to a doctor first" on Slip 5 opens the doctor summary only (the clinic list is one tap away there).
