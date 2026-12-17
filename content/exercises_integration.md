# LastSip: exercises integration notes (for the engineer)

Copy lives in "exercises.md". This file says where each piece sits, what it saves, and where the data is reused. All data is health data: store it on the device, encrypted, and include it in "Delete my data".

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
| 3 | 3.3b Body today, 3.3c to 3.3e Support circle | 3.3 What worries me most | 3.4 Day 3 complete |
| 4 | 4.3b to 4.3d Alcohol-free home | 4.3 Video | 4.4 Day 4 complete |
| 5 | 5.3b to 5.3d If-then plans | 5.3 Quiz | 5.4 Day 5 complete |
| 6 | 6.3b to 6.3d First free evening and test run | 6.3 Sleep card | 6.4 Record your script |
| 7 | 7.2b Your words from Day 0 | 7.2 Your reasons | 7.3 Video |
| 7 | 7.7b Next 24 hours, then Doctor card (Day 7 top line) | 7.7 Stay safe | 7.8 Tonight |
| 8 | Day 7 task check-in | first daily check-in | Question 1 |
| 8+ | Ongoing exercises 1 to 8 | Home card "This week" and Tools tab "Exercises" | |

Lesson list step type labels to add: Diary / Slider / Chips / Rank / Timer / Checklist / Planner / Guide.

Day 7 order for users on the 0.4b path stays the same. 7.0a still blocks the whole day, including the diary.

**Redo after a slip.** When the user picks "Redo Day 6 and Day 7" in the Slip flow: set `slip.redo = true`. On those two days, skip the diary and "Yesterday's task", use the redo lines listed under the Slip rule in full_scripts_v2.md (6.1 scene 1, 6.5 message, Home Day 7 line, Day 7 push), and always play the no-drink versions of 7.1 and 7.3. Hide "Do it with a drink" and the Day 6 item "One drink only bought for Day 7". Clear `slip.redo` when Day 7 is done.

**Pregnancy flag.** `safety.pregnant = true` when safety Question 7 is "Yes". It then splits in two. `safety.pregnantStopNow = true` when pregnant AND `safety.route` is not `dependence`. `safety.pregnantDependent = true` when pregnant AND `safety.route` is `dependence`. In code and copy these are `pregnant_stop_now` and `pregnant_dependent`. Dependence routes are safety Questions 1 to 5, AUDIT-C 8 or more, "10 or more" drinks a day, or D.5. Both flags route to 0.4b with their own top line and plan item 1. Both swap every "keep drinking", "have your drink" and "do not stop suddenly" line for the matching pregnancy line, hide "Do it with a drink" and the "one drink" checklist item, make Day 7 always the no-drink version, and switch D.1 "No" and D.6 to their pregnancy versions. The Day 1 task text is replaced by the pregnancy version (the `pregnant_dependent` version adds the pregnancy line). Day 7 lock: `pregnant_dependent` stays closed until "I have seen a doctor" and "Yes, I have a plan". `pregnant_stop_now` opens Day 7 after "I have seen a doctor" only, and 7.0a uses its own last paragraph. If D.5 fires for a `pregnant_stop_now` user, move her to `pregnant_dependent`. Never reverse either flag automatically. The user changes them in Profile only by answering the safety check again.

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
| [Day 7 date] | On Day 3: the date 4 days after the Day 3 lesson is done, as a weekday ("Sunday"). After Day 6 is done: Day 6 done time + 12 h | always filled |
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

Voice lines never use any of these. The only new recorded audio is the Day 6 test run (about 2 min) and the O1 urge-surfing guide (about 5 min).

## 5. Safety logic (must ship with the exercises)

1. **D.5 escalation:** `morningFlags` contains shakes or morning_drink, or `count >= 10` → show D.5 once, set `safety.diaryEscalated = true` and set `safety.route = dependence`, then recompute `pregnantStopNow` and `pregnantDependent`. Apply every 0.4b rule (Day 7 lock, doctor pushes, extra lines). Never reverse it automatically.
2. **D.6 pre-quit rise:** from Day 4, if diary drinks since Day 0 > 1.5 × (drinks per week from 0.6 × days since Day 0 ÷ 7) → show D.6 once.
3. **D.7 mood check:** `moodMorning <= 2` on two entries in a row → D.7. "Yes" opens the crisis card. Repeat no more than once every 7 days.
4. **Crisis card** ("You're not alone", opened by buttons labelled "Get support now") is reachable from: the mood card (0.3b), the doctor card, D.7, the "I feel unwell" screen (new third option), the coach chat self-harm word list, and O7 free text with the same word list.
5. **No cut-down prompts before Day 7.** No exercise copy on Days 0 to 6 asks the user to drink less. The 10-minute wait and the alcohol-free first drink are delays and swaps only. The one exception is D.6, which asks a user who is drinking more than usual to go back, slowly, to their normal amount. It never asks for less than normal. Users with `pregnant_stop_now` get "please don't drink" lines. Users with `pregnant_dependent` follow their doctor's or midwife's plan instead.
6. **0.4b extra lines** are required wherever the copy lists one.
7. **Slip safety comes first.** O6 never replaces the Slip 2 doctor message.
8. **Doctor rules from ongoing data:** O2 rested score not up after 14 nights, O4 enjoyment 2 or lower for 2 weeks, O8 mood 3 or lower or worry 7 or higher → doctor card with the matching top line.

## 6. Dev shortcut

The 5-tap "open next day" developer shortcut exists only in internal test builds (EXPO_PUBLIC_DEV_TOOLS) and is always off in production builds. Debug and internal test builds only. Not in any build users install. It never opens Day 7 for a user on the 0.4b path unless the test also sets the doctor-plan flag.

The 5-tap "open next day" developer shortcut must also open that day's diary and check-in screens, and must not set any `tasks[]` status. Test builds should seed one `diary[]` entry per day so the D.5, D.6 and D.7 rules are testable.
