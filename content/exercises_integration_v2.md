# LastSip: exercises integration notes (for the engineer)

Copy lives in "exercises_v2.md" and "full_scripts_v3.md". This file says where each piece sits, what it saves, and where the data is reused. All data is health data: store it on the device, encrypted, and include it in "Delete my data". Version 2 of this file adds the routing, data and push rules from drafts A to F of the 5-viewpoint review (section 7). The change list is content/CHANGES_v3.md.

## 1. Where each exercise sits in the flow

| Day | New screens | Insert after | Insert before |
|:--|:--|:--|:--|
| 0 | 0.5b and 0.5c (importance ruler and why) | 0.5 Your why | 0.6 Your numbers |
| 0 | 0.6c Your drink diary (the doctor card is no longer on Day 0) | 0.6b Emergency contact | 0.7 Day 0 complete |
| 0 | Task card "Count tonight" | inside 0.7, above the message | |
| 1 | 0.5d and 0.5e, under the top line "Before we start Day 1" (field names stay `readiness.*`) | day start | D.1 drink diary |
| 1 to 7 | D.1 to D.4 drink diary (D.5, D.6, D.7 are conditional), then "Yesterday's task" check-in. Not shown on a redo of Day 6 or Day 7 after a slip. The daily check-in covers drinking on those days. From Day 4, D.3 shows only the time picker, with "where" and "who" prefilled from the most common answers. | day start | first lesson screen of the day (1.1, 2.1, 3.1, 4.1, 5.1, 6.1, 7.0a or 7.0) |
| 1 | 1.3b to 1.3e Trigger map | 1.3 The craving is a liar | 1.4 Day 1 complete |
| 1 | Task card "The 10-minute wait" plus timer screen | inside 1.4, under the message | |
| 2 | 2.2b to 2.2e Next-morning test | 2.2 Video | 2.3 Day 2 complete |
| 0 | 0.2n (after "Never"), 0.2r Your result | 0.2 Question 1 or 3 | 0.3 Safety check |
| 0 | 0.4c or 0.4d (route screens), 0.4b-plan, 0.4b-help, Doctor summary | 0.3b and mood card | 0.5 Your why |
| 0 | 0.6r (flag), 0.6d Pick your Day 7, 0.6e Two numbers | 0.6 Your numbers | 0.6b Emergency contact |
| 2 | 2.2a Your scale | 2.2 Video | 2.2b |
| 3 | 3.3b Body today, 3.3c to 3.3e Support circle | 3.3 What I want to protect | 3.4a Try the words |
| 3, 4, 5, 6 | 3.4a, 4.4a, 5.4a, 6.5a Try the words | the day's exercise | day-complete screen |
| 5 | 5.0 Video: Your first no | day start (after the diary) | 5.1 |
| 5 | 5.2b When they ask why | 5.2 Ways to say no | 5.3 Quiz |
| 6 | 6.0 Am I giving something up? | diary and task check-in | 6.1 Video |
| 6 | 6.3e The first few weeks, 6.3f Medicine helps too (6.3f only for its audience) | 6.3d | 6.4 Record your script |
| 6 | 6.5d Your Day 7 | 6.5a | 6.5 message |
| 7 | 7.1a Quick check | 7.0 | 7.1 Get ready |
| 7 | 7.3b Pour it away | 7.3 Video | 7.4 My promise |
| 7 | 7.4a Start with 30 days (owner decision) | 7.4 link | 7.4 |
| 1 to 7 | D.5b A big night (conditional) | D.4 | next diary screen |
| 8+ | O9 My firsts, O10 Values check, O11 My plan if things go wrong, Day 28 check, monthly cards | Home cards and Tools | |
| 4 | 4.3b to 4.3d Alcohol-free home | 4.3 Video | 4.4 Day 4 complete |
| 5 | 5.3b to 5.3d If-then plans | 5.3 Quiz | 5.4 Day 5 complete |
| 6 | 6.3b to 6.3d First free evening and test run | 6.3 Sleep card | 6.4 Record your script |
| 7 | 7.2b Your words from Day 0 | 7.2 Your reasons | 7.3 Video |
| 7 | 7.7b Next 24 hours, then Doctor card (Day 7 top line) | 7.7 Stay safe | 7.8 Tonight |
| 8 | Day 7 task check-in | first daily check-in | Question 1 |
| 8+ | Ongoing exercises 1 to 8 | Home card "This week" and Tools tab "Exercises" | |

Lesson list step type labels to add: Diary / Slider / Chips / Rank / Timer / Checklist / Planner / Guide.

Day 7 order for users on the 0.4b path stays the same. 7.0a still blocks the whole day, including the diary.

**Redo after a slip.** When the user picks "Redo Day 6 and Day 7" in the Slip flow: set `slip.redo = true`. On those two days, skip the diary and "Yesterday's task", use the redo lines listed under the Slip rule in full_scripts_v3.md (6.1 scene 2, 6.5 message, Home Day 7 line, Day 7 push), and always play the no-drink versions of 7.1 and 7.3. Hide "Do it with a drink" and the Day 6 item "One drink only bought for Day 7". Clear `slip.redo` when Day 7 is done.

**Baby flags (version 3).** S7 sets `safety.baby` (pregnant, breastfeeding or trying, in this order of precedence) and `safety.babyDependent` (= route is `withdrawal`). The six copy flags are `pregnant_stop_now`, `pregnant_dependent`, `trying_stop_now`, `trying_dependent`, `bf_stop_now`, `bf_dependent`. Rules are in section 7 and under "Baby flags" in full_scripts_v3.md. Old `safety.pregnantStopNow` and `safety.pregnantDependent` map to `safety.baby = pregnant` with `babyDependent` false or true. The paragraph below is the version 2 rule, kept for the migration.

**Pregnancy flag (version 2).** `safety.pregnant = true` when safety Question 7 is "Yes". It then splits in two. `safety.pregnantStopNow = true` when pregnant AND `safety.route` is not `dependence`. `safety.pregnantDependent = true` when pregnant AND `safety.route` is `dependence`. In code and copy these are `pregnant_stop_now` and `pregnant_dependent`. Dependence routes are safety Questions 1 to 5, AUDIT-C 8 or more, "10 or more" drinks a day, or D.5. Both flags route to 0.4b with their own top line and plan item 1. Both swap every "keep drinking", "have your drink" and "do not stop suddenly" line for the matching pregnancy line, hide "Do it with a drink" and the "one drink" checklist item, make Day 7 always the no-drink version, and switch D.1 "No" and D.6 to their pregnancy versions. The Day 1 task text is replaced by the pregnancy version (the `pregnant_dependent` version adds the pregnancy line). Day 7 lock: `pregnant_dependent` stays closed until "I have seen a doctor" and "Yes, I have a plan". `pregnant_stop_now` opens Day 7 after "I have seen a doctor" only, and 7.0a uses its own last paragraph. If D.5 fires for a `pregnant_stop_now` user, move her to `pregnant_dependent`. Never reverse either flag automatically. The user changes them in Profile only by answering the safety check again.

## 2. Data saved (field names and types)

Use one local store keyed by user. Types: `int` (0 to 10 unless noted), `string`, `string[]`, `date` (ISO date), `datetime` (ISO, local time zone), `time` (HH:mm), `bool`, `enum`.

### Day 0

| Field | Type | Notes |
|:--|:--|:--|
| `readiness.importance` | int | 0.5b |
| `readiness.importanceReason` | string | 0.5c, up to 280 chars |
| `readiness.confidence` | int | 0.5d |
| `readiness.helpChips` | string[] | 0.5e, ids: craving_tools, evening_plan, support, sleep, say_no, doctor, fewer_drinks_home, other |
| `readiness.helpOther` | string | |
| `readiness.ratedAt` | datetime | |
| `diary.reminderOn` | bool | 0.6c, default true |

### Drink diary (one entry per D.1 to D.4 run)

| Field | Type | Notes |
|:--|:--|:--|
| `diary[].id` | string | |
| `diary[].loggedAt` | datetime | |
| `diary[].drank` | bool | D.1 |
| `diary[].drinkTypes` | string[] | beer, wine, spirits, cider, mixed, other |
| `diary[].count` | int (1 to 31) | 31 = "More than 30" |
| `diary[].firstDrinkAt` | time | |
| `diary[].where` | enum | home, friend_home, bar, work_event, outside, other |
| `diary[].withWhom` | string[] | alone, partner, friends, family, work, other |
| `diary[].moodBefore` | int | |
| `diary[].moodMorning` | int | |
| `diary[].morningFlags` | string[] | slept_badly, anxious, headache, shakes, morning_drink, none |
| `diary[].oneHourRating` | int or null | from the Day 2 evening push |
| `safety.pregnant` | bool | safety Question 7 = Yes. See "Pregnancy flag" in section 1 |
| `safety.pregnantStopNow` | bool | `pregnant_stop_now`: pregnant and `safety.route` is not `dependence` |
| `safety.pregnantDependent` | bool | `pregnant_dependent`: pregnant and `safety.route` is `dependence` (includes D.5) |
| `safety.route` | enum | dependence (Questions 1 to 5, AUDIT-C 8+, 10 or more, or D.5), other (Questions 6 to 9 only). Picks the 0.4b body |
| `slip.redo` | bool | true during a redo of Day 6 and Day 7 after a slip |
| `safety.diaryEscalated` | bool | true once D.5 has shown, moves user to 0.4b path |
| `safety.preQuitRiseShown` | bool | D.6 |
| `safety.moodCheckAnswer` | enum | yes, no, prefer_not, with `safety.moodCheckAt` datetime |

### Task check-ins

| Field | Type | Notes |
|:--|:--|:--|
| `tasks[day].id` | enum | count_tonight, wait_10, morning_test, tell_one, clear_one, first_af_drink, set_up_tomorrow, first_24h |
| `tasks[day].status` | enum | yes, partly, not_yet, skipped |
| `tasks[day].answeredAt` | datetime | |
| `tasks[day].carriedToToday` | bool | "Do it today" |

### Day 1

| Field | Type | Notes |
|:--|:--|:--|
| `triggers[].id` | string | from 1.2 option ids, plus custom |
| `triggers[].label` | string | |
| `triggers[].strength` | int | 1.3b |
| `triggers[].rank` | int | 1.3c, 1 = strongest |
| `triggers[].when` | string[] | 1.3d, top 3 only |
| `triggers[].feeling` | string[] | |
| `triggers[].next` | string[] | |
| `triggers[].source` | enum | day1, slip |
| `urgeWait[]` | {before: int, after: int, at: datetime} | 1.4 timer, also O1 |

### Day 2

| Field | Type | Notes |
|:--|:--|:--|
| `beliefTest.belief` | enum | relax, sleep, fun, stress, lonely |
| `beliefTest.moodTomorrow` | int | users with the pregnancy flag only. From the "Mood tomorrow morning" slider at the top of tomorrow's diary |
| `beliefTest.predict1h` | int | |
| `beliefTest.predictMorning` | int | |
| `beliefTest.actual1h` | int or null | from the push screen |
| `beliefTest.actualMorning` | int or null | copied from next diary `moodMorning` only if the user drank, else null |
| `gains.chips` | string[] | 2.2d |
| `gains.top` | string | the text answer, or first chip if empty |
| `worries` | string[] | 2.2e |

### Day 3

| Field | Type | Notes |
|:--|:--|:--|
| `bodyCheck[]` | {sleep, energy, mood, worry, focus: int, at: date, source: enum day3, week4, week8, week12} | worry is reversed: high = bad |
| `support.circle` | string[] | 3.3c |
| `support.name` | string | 3.3d, first name only, no phone |
| `support.message` | string | 3.3e |
| `support.helpType` | enum | check_in, no_offers, fun, be_there, private |

### Day 4

| Field | Type | Notes |
|:--|:--|:--|
| `home.places[]` | {id: string, label: string, cleared: bool, clearedAt: date or null} | 4.3b |
| `home.todayPlace` | string | 4.3c |
| `home.newRoute` | string | shop only |
| `home.shoppingList` | string[] | 4.3d, shown in Tools |

### Day 5

| Field | Type | Notes |
|:--|:--|:--|
| `plans[]` | {id, kind: enum trigger, worry, chain, ifText: string, thenChips: string[], thenText: string, triggerId: string or null} | 5.3b, 5.3c, and O6 adds kind chain |
| `events[]` | {id, type: enum, date: date, risk: int or null, plan: object or null, outcome: enum or null, helped: string} | 5.3d, O5 |

### Day 6

| Field | Type | Notes |
|:--|:--|:--|
| `evening.slots[]` | {time: time, activity: string, isWave: bool} | 6.3b |
| `evening.windDown` | string[] | 6.3c |
| `evening.testRun` | {peak: int, after: int} | 6.3d |
| `evening.setUp` | string[] | task card checklist |

`evening` replaces the old `myPlan` value. `[my plan]` = the slot at the usual drinking time. Keep the old Tools "My evening plan" chips as a fallback for users who skip.

### Day 7

| Field | Type | Notes |
|:--|:--|:--|
| `plan24.supportName` | string | defaults to `support.name` |
| `plan24.addSupportToSos` | bool | |
| `plan24.cleared` | string[] | place ids ticked |
| `plan24.body` | string[] | meal, water, breakfast_food, usual_bed |
| `plan24.morningThing` | string | |
| `plan24.knowsUnwellButton` | bool | not required |
| `plan24.savedAt` | datetime | card shows until savedAt + 24 h |

### Ongoing

| Exercise | Fields |
|:--|:--|
| O1 Urge surfing | `urgeSurf[]`: {before: int, after: int, mode: enum real, memory, at: datetime} |
| O2 Sleep reset | `sleepReset`: {wakeTime: time, windDown: string[], logOn: bool, startedAt: date}, `sleepLog[]`: {night: int 1 to 14, asleepAt: time, wakeUps: int 0 to 4, rested: int} |
| O3 Thought check | `thoughts[]`: {thought: string, beliefBefore: int, lastTime, friend, evidence, truer: string, beliefAfter: int, at: datetime} |
| O4 Good things | `interests: string[]`, `goodThings[]`: {title, type: enum fun, matters, people, at: datetime, enjoy: int or null, meaning: int or null, done: bool} |
| O5 Event planner | stored in `events[]` |
| O6 Decision chain | `chains[]`: {kind: enum slip, close_call, steps: string[], exitIndex: int, newChoice: string, at: datetime} |
| O7 Problem solver | `problems[]`: {area: enum, text: string, options: {text: string, score: int}[], firstStep: string, due: date, review: enum done, partly, not_yet or null} |
| O8 Look back | adds to `readiness` history (`readinessHistory[]`) and `bodyCheck[]`, plus `proudest[]`: {text, week: int} |

### Doctor and crisis cards

| Field | Type | Notes |
|:--|:--|:--|
| `doctorCard.seenProfile` | bool | the doctor card is no longer shown on Day 0 |
| `doctorCard.seenDay7` | bool | |
| `doctorCard.listSaved` | bool | |
| `crisis.openedAt[]` | datetime[] | for the counsellor alert only if coach consent is on |

## 3. How data is reused

| Data | Reused in |
|:--|:--|
| `readiness.importanceReason` | 7.2b. O8 table. |
| `readiness.helpChips` | Day-complete tip line (1.4 to 6.5): show one tip per day that matches a chip. doctor chip: show "Find a clinic near me" link on every day-complete screen. |
| `diary[]` | D.5, D.6, D.7 rules. 4.1 extra line ("Your diary this week"). Day 3 check-in results (moodMorning). Coach view: no diary data unless the user shares it. |
| `triggers` (top 3) | 5.3b. 6.3b wave slot. SOS line "Your top trigger". Push "Before trigger time" uses top trigger time if set. Slip screen 3 adds new triggers with `source: slip`. |
| `urgeWait[]`, `urgeSurf[]`, `evening.testRun` | Day 6 video (on-screen line only, scene 4). O1 reply. O8 "waves ridden" (count of entries where after < before). |
| `beliefTest` | Day 3 check-in results card. 7.3 scene 7 on-screen text. O3 first chip. |
| `gains.top` | 7.2b. Progress tab line under the goal bar. |
| `worries` | 5.3c rows. 6.3b tip. "feeling low or anxious" shows the doctor line on 2.3. |
| `bodyCheck[]` | O8 before and after. |
| `support.name` | Day 3 task. 6.5 task. 7.7b. SOS "Message [support name]" when `plan24.addSupportToSos` (opens native SMS with no body and no number, the user picks the contact). |
| `home.places` | 7.7b "Clear the rest". Day 8 check-in extra reply. |
| `home.shoppingList` | Tools "My shopping list". O5 field 1 chips. |
| `plans[]` | Craving script screen line "My plan: [trigger plan 1]". SOS after first "Still strong". Event pushes. |
| `events[]` | Push the day before (full: "Tomorrow: [event]. Your plan is ready. Tap to look at it." Private: "You have a reminder. Tap to see."). Morning-of card. |
| `evening` | Home "Tonight's plan" card Day 7 and Day 8. Wave-slot push Day 7 and Day 8. `[my plan]` everywhere. O2 starting checklist. |
| `plan24` | Home card for 24 h. Day 8 morning script screen line. Coach sees only that a plan exists. |
| `sleepLog` | Daily check-in Q2 skipped when filled. A rested score of 3 or lower counts as a bad night. 3 bad nights in a row: sleep tips and "Start sleep reset" (plus the "I feel unwell" line in the first 7 days after Day 7). 10 bad nights in the last 14: doctor message. O2 result card. |
| `thoughts[].truer` | SOS line for 7 days. Slip screen 3 chips. |
| `goodThings` | Evening plan and worry plan chips. Script 3 `[my plan]` fallback. O4 low-score doctor rule. |
| `chains[]` | Adds a `plans[]` row with `kind: chain`. |

## 4. New placeholders

| Placeholder | Source | If empty |
|:--|:--|:--|
| [importance], [importance reason] | `readiness` | hide 0.5c title number, hide 7.2b |
| [trigger], [trigger 1] to [trigger 3], [strength n], [when n], [feeling n] | `triggers` | hide the line |
| [before], [after] | urge ratings | always filled on that screen |
| [belief], [belief word] | `beliefTest.belief` | "Alcohol helps me relax", "relaxed" |
| [prediction 1 hour], [prediction morning], [actual 1 hour], [actual morning] | `beliefTest` | show "not logged" |
| [top gain] | `gains.top` | hide the line |
| [support name] | `support.name` | "someone you trust" |
| [Day 7 date] | `plan.day7Date` (version 3, see section 7.3). For users with no date: on Day 3, the date 4 days after the Day 3 lesson is done, as a weekday ("Sunday"). After Day 6 is done: Day 6 done time + 12 h | always filled |
| [place] | `home.todayPlace` or uncleared place | hide the line |
| [trigger plan 1] | `plans[]` for trigger rank 1 | hide the line |
| [event] | `events[].type` | "your event" |
| [time], [activity] | `evening.slots` | [my plan] fallback |
| [morning thing] | `plan24.morningThing` | hide the line |
| [yesterday's task title] | `tasks` | always filled |
| [wake-up time], [bedtime] | screen 0.6 | 7:00, 23:00 |
| [diary drinks] | sum of `diary[].count` since Day 0 | hide the line |
| [night number], [first 3 nights average], [last 3 nights average] | `sleepLog` | always filled on O2 |
| [truer thought], [top option], [first step], [good thing], [top 3 by score] | ongoing exercises | hide the line |
| [week number], [waves ridden], [proudest change] | O8 | hide the line |

Version 3 placeholders are listed in the placeholder table under "Craving scripts" in full_scripts_v3.md.

Voice lines never use any of these. The only new recorded audio is the Day 6 test run (about 2 min) and the O1 urge-surfing guide (about 5 min).

## 5. Safety logic (must ship with the exercises)

1. **D.5 escalation:** `morningFlags` contains shakes or morning_drink, or `count >= 10` on 2 or more days in the last 7, or `count >= 10` on one day with 0.2 Question 1 "4 or more times a week" → show D.5 once, set `safety.diaryEscalated = true` and set `safety.route = withdrawal`, then recompute the baby flags. Apply every `withdrawal` rule (Day 7 lock, 0.4b-plan, doctor pushes, extra lines). Never reverse it automatically. `count >= 10` on one day with none of the above → D.5b (no route change, at most once a week). `diary[].count` now takes halves (0.5 to 30, 31 = "More than 30").
2. **D.6 pre-quit rise:** from Day 4, if diary drinks since Day 0 > 1.5 × (drinks per week from 0.6 × days since Day 0 ÷ 7) → show D.6 once.
3. **D.7 mood check:** `moodMorning <= 2` on two entries in a row → D.7. "Yes" opens the crisis card. Repeat no more than once every 7 days.
4. **Crisis card** ("You're not alone", opened by buttons labelled "Get support now") is reachable from: the mood card and the suicide question (0.3b), the doctor card, D.7, the "I feel unwell" screen (new third option), Slip 2c, the Day 28 check, 6.3e, the coach chat self-harm word list, and O7, Slip 3b and M8 free text with the same word list. Bottom button: "Back to setup" (Day 0), "Back to Home" (Slip 2c), "Back to my check" (Day 28).
5. **No cut-down prompts before Day 7.** No exercise copy on Days 0 to 6 asks the user to drink less. The 10-minute wait and the alcohol-free first drink are delays and swaps only. The one exception is D.6, which asks a user who is drinking more than usual to go back, slowly, to their normal amount. It never asks for less than normal. Users with `pregnant_stop_now` get "please don't drink" lines. Users with `pregnant_dependent` follow their doctor's or midwife's plan instead. In version 3 the same applies to all six baby flags and `already_stopped`, and D.6's "go back slowly" paragraph shows for `withdrawal` only (`safe` and `check` users see "Keep to your normal amount until Day 7").
6. **0.4b extra lines** are required wherever the copy lists one. In version 3 they show for the `withdrawal` route only.
7. **Slip safety comes first.** O6 never replaces the Slip 2 doctor message.
8. **Doctor rules from ongoing data:** O2 rested score not up after 14 nights, O4 enjoyment 2 or lower for 2 weeks, O8 mood 3 or lower or worry 7 or higher → doctor card with the matching top line.

## 6. Dev shortcut

The 5-tap "open next day" developer shortcut exists only in internal test builds (EXPO_PUBLIC_DEV_TOOLS) and is always off in production builds. Debug and internal test builds only. Not in any build users install. It never opens Day 7 for a user on the `withdrawal` or `medicine` route (or a `_dependent` baby flag) unless the test also sets a 0.4b-plan outcome.

The 5-tap "open next day" developer shortcut must also open that day's diary and check-in screens, and must not set any `tasks[]` status. Test builds should seed one `diary[]` entry per day so the D.5, D.6 and D.7 rules are testable.

## 7. Version 3 routing, Day 7 dates, pushes and flags

Source: drafts A to F of the 5-viewpoint review, the conflict decisions X1 to X25 and the verification fixes V-1 to V-5. Every line here is logic, not copy.

### 7.1 Safety routing

**Inputs**

| Code | Screen | Values |
|:--|:--|:--|
| A1 | 0.2 Q1 | never, monthly, 2-4/month, 2-3/week, 4+/week |
| A2 | 0.2 Q2 | 1-2, 3-4, 5-6, 7-9, 10+ |
| AC | AUDIT-C total | 0 to 12 |
| S1 | morning drink | yes, no |
| S2 | shakes or sweats | yes, no |
| S3 | after 2 days | fine, slept badly, symptoms, long time, not asked |
| S4 | past fit or hallucinations | yes, no |
| S5 | past detox, hospital or DTs | yes, no |
| S6 | conditions | any of liver, heart, epilepsy, mental, or none |
| S7 | baby | any of pregnant, trying, breastfeeding, or none |
| S8 | sedative or opioid medicine | yes, no |
| S8b | mood medicine | yes, no |
| S9 | other drugs | yes, no |
| S9b | daily opioids or non-prescribed sedatives | yes, no, not asked |
| P | PHQ-2 | 0 to 6 |
| G | GAD-2 | 0 to 6 |
| SQ | suicide question | yes, no, rather not say, not asked |

**Derived flags**

- `mostDays` = A1 is 4+/week.
- `heavyMostDays` = `mostDays` AND A2 is 7-9 or 10+ `[advisor]`.
- `midMostDays` = `mostDays` AND A2 is 5-6.
- `bingeHeavy` = AC is 8 or more, OR A2 is 10+ `[advisor]`.
- `withdrawalSigns` = S1 yes, OR S2 yes, OR S3 is symptoms or long time, OR S4 yes, OR S5 yes.
- `epilepsyRisk` = S6 includes epilepsy AND (`midMostDays` OR `heavyMostDays`) `[advisor]`. Epilepsy with `bingeHeavy` alone goes to `check` with the epilepsy-binge line.
- `recentStop` = `already_stopped` AND `stopDate` in the last 7 days. `oldStop` = `already_stopped` AND `stopDate` 8 or more days ago.

**Route, decided in this order (first match wins)**

| Order | Condition | `safety.route` | Screen | Day 7 status |
|:--|:--|:--|:--|:--|
| 0 | A1 = never and not `already_stopped` | none | 0.2n | Program does not start |
| 1 | Not `oldStop`, AND (`heavyMostDays` OR `withdrawalSigns` OR `epilepsyRisk` OR later D.5 OR the slip rule) | `withdrawal` | 0.4b, Body A. For `recentStop`: 0.4d in place of 0.4b | Closed until a 0.4b-plan outcome. Outcome sets day and version. |
| 2 | S8 yes OR S9b yes | `medicine` | 0.4b, Body B | Closed until a 0.4b-plan outcome. No-drink version always. |
| 3 | `bingeHeavy` OR `midMostDays` OR any S6 box OR S8b yes OR S9 yes OR (`oldStop` AND S4 or S5 yes) | `check` | 0.4c, one reason line per match | Opens on `plan.day7Date` (7.3). Liver flag: no-drink version only. |
| 4 | None of the above | `safe` | 0.4a (copy unchanged) | Opens on `plan.day7Date` (7.3). |

**Overlays (added on top of the route, never change it)**

A baby flag never removes a route lock. On the `medicine` route, every baby flag waits for a 0.4b-plan outcome. Off the `medicine` and `withdrawal` routes: `pregnant_stop_now` opens after "I've talked to a doctor", and `trying_stop_now` and `bf_stop_now` have no lock.

| Overlay | Condition | Effect | Day 7 effect |
|:--|:--|:--|:--|
| S8 extra line | S8 yes | Top line on 0.4b | None beyond the route |
| S9 extra line | S9 yes | Top line on 0.4b, or reason line on 0.4c | None beyond the route |
| Liver or heart line | S6 liver or heart, route `withdrawal` or `medicine` | Top line on 0.4b | Liver: no-drink only |
| `pregnant_stop_now` | S7 pregnant, route not `withdrawal` | Baby flag lines. Top line on 0.4c (or 0.4b if `medicine`) | Opens after "I've talked to a doctor". No-drink only. |
| `pregnant_dependent` | S7 pregnant, route `withdrawal` | Baby flag lines on 0.4b | Closed until a 0.4b-plan outcome. Clinic option shown first. No-drink only. |
| `bf_stop_now` | S7 breastfeeding (not pregnant), route not `withdrawal` | Baby flag lines | No lock, unless the route has one. No-drink only. |
| `bf_dependent` | S7 breastfeeding (not pregnant), route `withdrawal` | Baby flag lines | Closed until a 0.4b-plan outcome. No-drink only. |
| `trying_stop_now` | S7 trying only, route not `withdrawal` | Baby flag lines | No lock, unless the route has one. No-drink only. |
| `trying_dependent` | S7 trying only, route `withdrawal` | Baby flag lines | Closed until a 0.4b-plan outcome. No-drink only. |
| Mood card | P 3+ OR G 3+ | Mood card after 0.3b | None |
| Suicide question | P 3+ | "One more question" | None |
| Crisis card | SQ yes, or any crisis link | Crisis card, then back to setup | None |
| Sleep flag | S3 slept badly | 6.3 card shows first on Day 6 | None |
| `already_stopped` | 0.2n options 1 and 2 | No "keep drinking" line on any route. Not on `withdrawal`: the replacement line ("You've already stopped. Keep going. Today's lesson helps you stay stopped."). On `withdrawal` (0.4d users): "You've stopped. Follow your doctor's advice, and keep watching for danger signs this week." | No-drink only |
| Recent-stop watch | `recentStop`, any route | `withdrawal`: 0.4d. Other routes: normal screen, then the 7.7 danger card at the end of Day 0 (0.7 extra box). All: Question 0 every morning until 7 days after `stopDate`, by safety push. | `withdrawal`: closed until a 0.4b-plan outcome |

**`already_stopped` rules**

- Last drink in the last 7 days: ask 0.2 Q1, Q2 and Q3 again ("Answer for a normal week before you stopped."). A1 comes from this answer, never from "Never". Run the full routing on these answers and S1 to S9b. S1 to S3 show the helper "Answer for the weeks before you stopped."
- Last drink 8 or more days ago: skip 0.2 Q2, Q3, 0.2r and S1 to S3. Ask S4 to S9b. Never route to `withdrawal` from Day 0 answers.
- 0.4d option 4 on 0.4b-plan opens Day 7 in the no-drink version. 0.4d date pickers for options 1 to 3 allow today.
- Days free, money saved, drinks not taken and the health timeline count from `stopDate`. The drink diary stays on. Any logged drink after `stopDate` opens the Slip flow.

**Screen order on Day 0:** 0.0a, 0.0b, 0.1, 0.2 (and 0.2n), 0.2r, 0.3 (S1 to S9b, or S4 to S9b for `oldStop`), 0.3b (four questions, then the suicide question if P is 3+), mood card if P or G is 3+, then 0.4a, 0.4b, 0.4c or 0.4d, 0.5, 0.5b, 0.5c, 0.6, 0.6r (when shown), 0.6d (when shown), 0.6e, 0.6b, 0.6c, 0.7.

**Worked combinations (for tests)**

| # | Answers | Route | Screens | Day 7 |
|:--|:--|:--|:--|:--|
| 1 | A1 2-3/week, A2 3-4, AC 5, all S No | safe | 0.4a | On `plan.day7Date`, drink or no-drink |
| 2 | A1 4+/week, A2 1-2, AC 4, S3 fine | safe | 0.4a | On `plan.day7Date` |
| 3 | A1 4+/week, A2 5-6, AC 8, S3 fine | check | 0.4c (binge line, most-days line) | On `plan.day7Date` |
| 4 | A1 4+/week, A2 7-9, AC 10, S3 fine | withdrawal | 0.4b Body A | Closed until 0.4b-plan |
| 5 | A1 2-3/week, A2 10+, AC 9, S3 fine | check | 0.4c (binge line) | On `plan.day7Date` |
| 6 | A1 4+/week, A2 3-4, S3 symptoms | withdrawal | 0.4b Body A | Closed until 0.4b-plan |
| 7 | A1 2-3/week, A2 3-4, S6 liver | check | 0.4c (liver line) | On `plan.day7Date`, no-drink only |
| 8 | A1 2-3/week, A2 3-4, S6 mental, S8b yes, P 4 | check | Suicide question, mood card, 0.4c (mental and mood-medicine lines) | On `plan.day7Date` |
| 9 | A1 2-4/month, S8 yes | medicine | 0.4b Body B with S8 line | Closed until 0.4b-plan, no-drink only |
| 10 | A1 2-3/week, S9 yes, S9b no | check | 0.4c (drugs line) | On `plan.day7Date` |
| 11 | A1 2-3/week, S9 yes, S9b yes | medicine | 0.4b Body B with S9 line | Closed until 0.4b-plan, no-drink only |
| 12 | A1 4+/week, A2 5-6, S6 epilepsy | withdrawal | 0.4b Body A | Closed until 0.4b-plan |
| 12b | S6 epilepsy, A1 2-3/week, A2 10+ | check | 0.4c (epilepsy-binge line) | On `plan.day7Date`, no-drink only `[advisor]` |
| 13 | S7 trying, A1 2-3/week, A2 3-4 | safe + `trying_stop_now` | 0.4a with baby top line | No lock, no-drink only (no 0.6d, opens 12 h after Day 6) |
| 14 | S7 pregnant, S2 yes | withdrawal + `pregnant_dependent` | 0.4b Body A with baby top line | Closed until 0.4b-plan, no-drink only |
| 15 | S7 breastfeeding, S8 yes | medicine + `bf_stop_now` | 0.4b Body B with baby top line | Closed until 0.4b-plan (a baby flag never removes a route lock), no-drink only |
| 16 | Any `safe` or `check` user, later D.5 | withdrawal | D.5, then 0.4b extra lines | Closed until 0.4b-plan |
| 17 | Any user, slip "still drinking most days" with the slip rule met | withdrawal | Slip 2b, Slip 5 with redo line | Redo closed until 0.4b-plan |
| 18 | `withdrawal`, 0.4b-plan option 4 | withdrawal | 0.4b-plan reply, 6.5d | On `plan.day7Date`, both buttons (unless baby, medicine or liver) |
| 19 | `withdrawal`, 0.4b-plan option 3 with date | withdrawal | Reply, Home stop-day card | Opens on the date, no-drink only |
| 20 | `already_stopped` 2 days ago, A1 4+/week, A2 7-9 | withdrawal | 0.4d, Question 0 pushes to day 7 after `stopDate` | Closed until 0.4b-plan. Pickers allow today. Option 4: no-drink |
| 21 | `already_stopped` 2 days ago, A1 2-3/week, A2 3-4 | safe | 0.4a, then the 7.7 danger card, Question 0 pushes | On `plan.day7Date`, no-drink |
| 22 | `already_stopped` 30 days ago, S5 yes | check | 0.4c (past-detox line) | On `plan.day7Date`, no-drink |
| 23 | S7 trying, A1 2-3/week, A2 3-4, no date set | safe + `trying_stop_now` | 0.4a with baby top line | 12 h after Day 6, no lock, no-drink only |

**Slip routing (Slip 2b).** Move the user to `withdrawal` only when: Slip 2 = "A lot, on more than one day" and Slip 2b is not "It has stopped". Or the user was already on `withdrawal`. Or Slip 2b = "I'm still drinking most days" and Day 0 had `midMostDays`, `heavyMostDays` or `bingeHeavy` `[advisor]`. Otherwise show the "stopping again is safe" reply and the redo button. Repeat heavy slips (second "A lot, on more than one day" within 60 days, or any for a user with S4 or S5 = Yes) hide the redo and show "Talk to a doctor first" `[advisor]`. Two "Low" answers in Slip 2c within 14 days show the doctor card.

### 7.2 0.4b-plan outcomes

| Outcome | Day 7 opens | Day 7 version | Other effects |
|:--|:--|:--|:--|
| 1, with a date | 00:00 on `plan.day7Date` (the chosen date), never sooner than 12 h after Day 6 | No-drink only | 7.0 drink questions hidden. 7.7 and 7.7b show the doctor-plan extra lines. |
| 1, "I don't know yet" | Closed | n/a | Home shows "Set my stop day". Doctor reminder push continues. |
| 2, with or without a date | When the user taps "I'm home" (shows from the chosen date, or at once if no date) and Day 6 is done. If Day 6 is done after the tap, 12 h after Day 6 (the later of the two). | No-drink only | Lesson pushes pause from the clinic date until "I'm home". Days 8 to 10 counting starts from the "I'm home" tap. |
| 3, with a date | 00:00 on `plan.day7Date` (the chosen date), never sooner than 12 h after Day 6 | No-drink only | D.6 hidden. D.5 still runs. 7.3b taper line until `doctorPlan.date`. |
| 3, "I don't know yet" | Closed | n/a | Home shows "Set my stop day". |
| 4 | On `plan.day7Date` as set on 6.5d, or 12 h after Day 6 if empty | Both buttons, unless a baby flag, the `medicine` route, the liver flag or `already_stopped` applies. Then no-drink only. | 7.0 questions show. 6.5d and 7.1a show. |
| 5 | Closed | n/a | Reminder push continues. |
| 6 | Closed | n/a | Opens 0.4b-help. |

Date pickers: today to today + 60 days. Every date writes `plan.day7Date`. If the date passes and Day 6 is not done, Home shows "Your stop day has passed. Set a new one?". Track (anonymous, on-device, sent only with analytics consent) users on `withdrawal` who log "I stopped" before any outcome `[advisor]`.

### 7.3 Day 7 date and open rules

- `plan.day7Date` is set by 0.6d on Day 0 (range Day 0 + 4 to Day 0 + 14, suggested = the first ticked drinking day on or after Day 0 + 7), confirmed or moved on 6.5d (range tomorrow to Day 6 done + 7 days), moved once from 7.1a, and written by 0.4b-plan options 1 and 3.
- Who sees 0.6d, 6.5d and 7.1a: `safe` and `check` users with no baby flag, and `already_stopped`. 6.5d and 7.1a also show for 0.4b-plan option 4. All three hide for the `withdrawal` and `medicine` routes, every baby flag and a slip redo.
- Day 7 opens at 00:00 local time on `plan.day7Date`, never sooner than 12 hours after Day 6 is done.
- Fallback (V-1): if `plan.day7Date` is empty, Day 7 opens 12 hours after Day 6 is done. If the user's lock names an event ("I've talked to a doctor" for `pregnant_stop_now`, "I'm home" for 0.4b-plan option 2), Day 7 opens at the later of the two. A slip redo opens Day 7 12 hours after the redo of Day 6 is done. This covers `trying_stop_now`, `bf_stop_now`, `pregnant_stop_now`, 0.4b-plan option 2, option 4 chosen after Day 6 is done, and every slip redo.
- If the stored date is earlier than Day 6 done + 12 hours, the 6.5d first button reads "Tomorrow".
- If Day 6 is not done by 8 am on the date, Home shows "Move your Day 7?".
- The Day 7 lesson push fires on the open day, 2 hours before [usual drinking time]. The day-before push fires the day before `plan.day7Date`, at [usual drinking time]. With no date, no day-before push.
- [Day 7 date] and [Day 7 weekday] come from `plan.day7Date`. Hide lines with them when it is empty.

### 7.4 Videos

Variant precedence for every video (V-2): 1. any baby flag or `already_stopped` (the no-drink variant). 2. the `withdrawal` route variant. 3. the `medicine` and `_dependent` doctor variant. 4. the default. A user with a baby flag or `already_stopped` never hears "have your drink as normal", "keep your drinking as it is now" or "Don't pour it out yet". For the 3.1 and 4.3 scene 9 doctor lines, `_dependent` flags keep the doctor variant. `already_stopped` always gets the `_stop_now` variant. "Have your drink" lines play for `withdrawal` only (1.1 scene 11, 5.0 scene 11, 6.1 scene 12, 4.3 scene 9).

7.3 no-drink version plays for: any baby flag, `already_stopped`, the `medicine` route, the liver flag, 0.4b-plan options 1 to 3, a "Yes" to the 7.0 medicine question, "Do it without a drink", "I don't have a drink", the 7.0 sedative line, and every redo after a slip. Its scene 1 "you and your baby" variant plays for `pregnant_*` and `bf_*` only. The taper variant of scene 9 and the 7.3b taper line show only when `doctorPlan.outcome = taper` and today is on or before `doctorPlan.date`.

### 7.5 Pushes

- Cap: 2 scheduled pushes a day from Day 0. Safety pushes always send and count. Two safety pushes on one day both send (the only time the cap is passed). Not counted: messages from a real person and reminders for a call the user booked.
- Priority Days 0 to 7: 1. Safety (doctor reminder, 0.4c Day 3, `recentStop` body check). 2. Lesson ready. 3. Day before Day 7. 4. "Remind me to book" (once). 5. Everything else.
- Priority from Day 8: 1. Safety (Days 8 to 10 body check, doctor reminder). 2. Slip follow-up. 3. Day before an event or a first, and the morning after. 4. Before trigger time, on drinking days. 5. Check-in, on planned days. 6. Weekend eve and first weekend. 7. Milestone alerts. 8. Monthly card and weekly exercise. 9. Health wins. 10. Morning and good-thing pushes. A push which loses its place becomes a Home card.
- Timing: none between bedtime and wake-up. At least 3 hours apart. Milestones wait for a free slot up to 2 days. No health win or milestone on a slip follow-up day.
- Phase 1, Days 8 to 14: slot 1 = before trigger time (every day), slot 2 = check-in merged with the night script ([usual drinking time] + 3 h, or 30 min before bedtime if earlier). Days 8 to 10: the body check takes slot 1, the merged evening push takes slot 2, the check-in shows as a Home card.
- Phase 2, Days 15 to 30: slot 1 = before trigger on drinking days, or a morning or good-thing push (no more than 3 days a week) on other days. Slot 2 as phase 1.
- Phase 3, Days 31 to 90: slot 1 = before trigger on drinking days only. Slot 2 = check-in on planned days (3 a week). Extra: Monday, 1 hour after wake-up, this week's exercise or a good-thing push.
- Phase 4, Day 91 on: weekly check-in, before trigger on the top 2 drinking days, the monthly card, events, firsts and milestones. After Day 365: milestones, events, the yearly holiday card and the user's own check-in only.
- The Morning group ends at Day 14 for the push channel unless "Morning script" is On in Profile.
- Doctor reminder: every 3 days for `withdrawal`, `medicine` and `trying_dependent`. Daily for `pregnant_dependent` and `bf_dependent`.

### 7.6 Feature flags and hard gates (off until advisor sign-off)

| Flag or gate | What stays hidden |
|:--|:--|
| `feature.normsCard` | 0.6r Your week in numbers |
| UAE figure field | The 0.2r UAE line (never render while empty) and the 0.6r UAE comparison |
| `gate.recentStopShakesLine` | The 0.4d line "Don't drink to ease the shakes. Call a doctor first." (and the same line on 0.4b-help) |
| `gate.deVisserSecondSentence` | The 7.4a sentence "This held for people who slipped during the month too." |
| `feature.thirtyDayPromise` (owner decision) | The 7.4 link "I'm not sure about forever", 7.4a and the "Your 30 days" card |

### 7.7 0.6r percentile table

Show 0.6r only when `feature.normsCard` is on, the AUDIT-C score is 3 or more, the user is not `already_stopped`, and the percentile is 67 or more. US drinks a week = `drinks per week` × 10 ÷ 14. Find the last row whose top value is below the user's number, and show the Total of this row. Use the Total column only. For UAE users, show no comparison until the advisor gives a UAE source. This screen lifts the D.4 "never rank the user" rule for this one screen only.

| US drinks a week | Total | US drinks a week | Total |
|:--|:--|:--|:--|
| 0 (none) | 28 | 15 | 91 |
| 1 | 58 | 16 to 17 | 92 |
| 2 | 67 | 18 to 19 | 93 |
| 3 | 72 | 20 to 21 | 94 |
| 4 | 75 | 22 to 23 | 94 |
| 5 | 78 | 24 to 26 | 95 |
| 6 | 80 | 27 to 30 | 96 |
| 7 | 82 | 31 to 36 | 96 |
| 8 | 84 | 37 to 42 | 97 |
| 9 | 86 | 43 to 49 | 98 |
| 10 | 87 | 50 to 59 | 98 |
| 11 | 88 | 60 to 69 | 99 |
| 12 | 89 | 70 or more | 99 |
| 13 | 89 | | |
| 14 | 90 | | |

Source: Alcohol Research Group, "Alcohol consumption norms for U.S. adults" (2020 National Alcohol Survey) `[advisor]`.

### 7.8 New data fields

| Field | Type | Notes |
|:--|:--|:--|
| `safety.route` | enum | safe, check, withdrawal, medicine (old `dependence` maps to `withdrawal`, old `other` is re-run through 7.1) |
| `safety.checkReasons` | string[] | binge, midMostDays, liver, heart, epilepsy, mental, moodMed, drugs, pastDetox |
| `safety.answers` | object | S1 to S9b, with S3 as enum |
| `safety.baby` | enum | pregnant, breastfeeding, trying, none |
| `safety.babyDependent` | bool | = route is `withdrawal` |
| `sleep.hardWithout` | bool | S3 option 2 |
| `flags.alreadyStopped` | bool | 0.2n |
| `stopDate` | date | 0.2n |
| `audit.score` | int 0 to 12 | 0.2 |
| `mood.phq2`, `mood.gad2` | int 0 to 6 | 0.3b |
| `mood.suicideAnswer` | enum | yes, no, rather_not, not_asked |
| `mood.recheckFreeDay` | int | 28 (days after the last drink) |
| `plan.day7Date` | date or null | 0.6d, 6.5d, 7.1a, 0.4b-plan |
| `plan.day7Moved` | bool | 7.1a, once |
| `plan.eventPlanFlag` | bool | 7.1a "Go on with a plan" |
| `plan.lessonTime` | time | 0.7 tip box |
| `doctorPlan.outcome` | enum | medicine, clinic, taper, safeAlone, noPlan, notSeen |
| `doctorPlan.date` | date or null | 0.4b-plan |
| `doctorPlan.home` | bool | "I'm home" tapped |
| `numbers.drinkDays` | string[] or "varies" | 0.6 field 1 |
| `numbers.servings` | object | 0.6 field 2, halves |
| `numbers.weeklySpend` | number | 0.6 field 3. `cost per drink` = weekly spend ÷ `drinks per week` |
| `health.bp1`, `health.ggt1`, `health.date1`, `health.bp2`, `health.ggt2`, `health.date2` | string, number, date | 0.6e and the Day 28 body numbers. Never in pushes or share cards |
| `scale.day2`, `scale.day6` | enum | takes, even, gives, unsure |
| `gains.weights` | object | 2.2d, {chip id: 1, 2 or 3} |
| `protect.text` | string | 3.3 (replaces the old 3.3 answer) |
| `identity[]` | {day, rating or null, at} | 3.4a to 6.5a |
| `cost.extrasPerWeek` | number | 4.1 |
| `promise.slipPlan` | string | 7.4 |
| `promise.length` | enum | forever, 30 |
| `promise.day30Date` | date | 7.4a |
| `slip.lastAt` | datetime | Slip 1 |
| `slip.oneThought` | bool | Slip 3 |
| `slip.kindWords` | string, up to 280 chars | Slip 3b |
| `slipPlan24` | as `plan24` plus `slipId` | Slip 4b |
| `goodThingsDaily[]` | {text, at} | Check-in Question 5 |
| `checkin.frequency` | enum | daily, three, weekly, monthly |
| `firstWeekend.morning` | int | Home card FW slider |
| `recheck[]` | {phq2, gad2, auditC, at, source} | Day 28 and three-month checks |
| `firsts[]` | {id, label, date or null, ifThen, outcome} | O9 |
| `values[]` | {value, action, notDrinkingHelps, at} | O10 |
| `relapsePlan` | object | O11 |
| `identityLine` | string | M6 |
| `bigDayKit` | object | M8 |
| `guide.status` | enum | none, training, active, paused |
| `events[].type` | adds brunch, client_dinner, work_trip, match_night, anniversary | E20, M12 |

### 7.9 Day numbering

"Day N" in the check-in, the exercise schedule and the push schedule is a program day: Day 8 is the first day after Day 7 was done. Milestones, monthly cards, Thought check re-offers and the Day 28 and three-month checks count free days since the last drink (Day 7, or `stopDate` for `already_stopped`, or the 0.4b-plan stop date), in the current run. Check-ins: daily to Day 30, 3 a week from Day 31 to Day 90, weekly from Day 91, and back to daily for 14 days after any slip.
