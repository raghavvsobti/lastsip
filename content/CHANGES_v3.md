# LastSip content v3: change list

Content-only drafts for the engineers. Built from drafts A to F of the 5-viewpoint review (`A_safety`, `B_day0`, `C_lessons`, `D_day7`, `E_after`, `F_videos`), the independent review (conflict decisions X1 to X25) and the verification pass (fixes V-1 to V-5, all applied).

New files:

- `content/full_scripts_v3.md` (replaces `full_scripts_v2.md` once the engineers switch)
- `content/exercises_v2.md` (replaces `exercises.md`)
- `content/exercises_integration_v2.md` (replaces `exercises_integration.md`, new section 7 holds the logic)

The v2 files, `src/` and the content pointers are unchanged. The app and its fidelity test still build from v2. To switch: point `scripts/build-content.mjs` and the fidelity test at the v3 files, rerun `node scripts/build-content.mjs`, then update the hand-copied strings in `src/content/*.ts` until `npm test` passes.

Draft IDs: A1 to A19, B (screen name), C (screen name), D1 to D28, E1 to E29, F (video ID), review items (A-1, B-2, ...), conflict decisions (X1 to X25), verification fixes (V-1 to V-5).

Structure notes:

- Every changed screen keeps its heading, its `**Label:**` fields and its table format. New screens are new `##` or `###` headings with the same field style, placed where the drafts say.
- Video scene tables keep the v2 column order (Scene, Visual direction, On-screen text, Voice-over, Sec). Draft F's tables were reordered to match. New fields: `**Hook (first 5 seconds):**`.
- Rules from the drafts sit in "Dev note" lines under each screen. The full logic is in `exercises_integration_v2.md` section 7.
- Source tags and `[advisor]` marks are kept.
- Two v2 screens were split into steps with their own headings: 6.5d (Your Day 7) sits before 6.5, and 7.1a (Quick check) sits before 7.1, so 6.5 and 7.1 keep flat fields.

## 1. Changes by screen

| Screen ID | Change | From |
|---|---|---|
| Notes for the team | Version line, drink picture pointer, baby flags and routes note, Day 7 open rule (with V-1 fallback), push cap | A1, A7, X1, X6, X21, V-1 |
| 0.1 Welcome | Body rewritten (autonomy, one time figure, merged baby line) | B 0.1, X20 |
| 0.2 Your drinking | Intro tag now [Bush 1998] [Bradley 2007]. "Never" reply replaced by 0.2n. Q2 helper text. Replies after Q3 replaced by 0.2r | B 0.2r, B 0.2n, A1 |
| 0.2 Drink picture (new subsection) | Real pour sizes list, "Got it" button | A1, X2 |
| 0.2n Which fits you best? (new) | Three options, replies, `already_stopped` | B 0.2n, B-6, A-1/B-1 |
| 0.2n When was your last drink? (new) | Date picker, "Answer for a normal week before you stopped." | B 0.2n, A-1/B-1 |
| How to help someone (new) | Six steps, help card item 5 rewritten | B 0.2n, B-12 |
| 0.2r Your result (new) | Personal AUDIT-C feedback card, 3 bands, recent-stop top line and swap, world line, UAE line (gated) | B 0.2r, B-7, B-8, B-14, X19, A2 |
| 0.3 Safety check | New intro and question set S1 to S9b, helpers, replies | A3, A-1 |
| 0.3b Your mood | Four questions (PHQ-2 + GAD-2), new dev note, `mood.recheckFreeDay` | A4, V-3 |
| 0.3b One more question (new) | Suicide question with three replies | A4, E-3 |
| 0.3b Mood card | New title, low-mood and worry parts, 3 to 4 week line | A4, A-12 |
| 0.4a Safe to continue | "Shown when" now `safety.route = safe`. Copy unchanged | A18 |
| 0.4b See a doctor first | New extra lines, Body A, Body A for S4/S5, Body B, two plans, new buttons, link, replies | A5, A-13, A-14, A-15 |
| 0.4b Baby flags (replaces "Pregnancy flag") | Six-flag table and rules | A7, A-4, A-17, X17 |
| 0.4b-plan What did your doctor say? (new, replaces confirm screen) | Six options, date pickers, replies, Home cards, "stop day has passed" card | A8, A-18, X1 |
| 0.4b-help Hard to get a doctor? (new) | Five steps, `already_stopped` and `medicine` lines | A9, A-19 |
| Doctor summary (new) | One page for a GP | A10, A-20 |
| 0.4c Tell a doctor this week (new) | Top line, ten reason lines, plan, Day 3 push | A6, A-2, A-3, A-5, A-16, A-1 |
| 0.4d Let's keep you safe this week (new) | Recent stoppers on `withdrawal`, master danger list, safety push | A19, A-1 |
| 0.5 Your why | `already_stopped` question, wider examples | B 0.5 |
| 0.6 Your numbers | Six fields: drink days, steppers by type (incl. large wine, spirits bottle), weekly spend, new helpers, new reply | B 0.6, B-10, A1, X2, X3 |
| 0.6r Your week in numbers (new, flag off) | Norms card | B 0.6r, B-2 |
| 0.6d Pick your Day 7 (new) | Merged body, date picker, Home card, Profile row, V-1 fallback in rules | B 0.6d, X1, V-1 |
| 0.6e Two numbers worth knowing (new) | Blood pressure and liver test, fields, replies, 140/90 and 180/120 lines | B 0.6e, B-9, B-11 |
| 0.7 Day 0 complete | Title, why line, Day 7 line, new message, tip box, third paragraph table, recent-stop danger box | B 0.7, B-3, A-1 |
| 1.3 Card 2 baby variant | Label widened to all six baby flags and `already_stopped`, first line = flag's replacement line | X17 |
| 1.4 Day 1 complete | New message (seven beliefs) | C 1.4 |
| 2.1 Quiz intro and buttons | 7 beliefs, "Half true" button, dev note for baby flags | C 2.1, C-1 |
| 2.1 Myth 1 | Answer Half true, three replies | C Myth 1, X23 |
| 2.1 Myth 2 | Answer Half true, three replies, sleep fact fixed | C Myth 2, X25 |
| 2.1 Myth 3 | Answer Half true, three replies | C Myth 3, C-3 |
| 2.1 Myth 4 | Half true reply added | C Myth 4 |
| 2.1 Myth 5 (new) | "I need to drink to do well at work" | C Myth 5 |
| 2.1 Myth 6 (new) | "A few glasses at the weekend is harmless" | C Myth 6 |
| 2.1 Myth 7 (was Myth 5) | New answer line and replies, no-drink reply | C Myth 7, C-1 |
| 2.1 Closing card | New text | C 2.1 closing |
| 2.2a Your scale (new) | Weigh-the-scale question, four replies | C 2.2a, X13 |
| 2.3 Day 2 complete | New message | C 2.3 |
| 3.2 Fact cards | New intro, new order, card 2 sleep line, card 3 tag [Mehta 2018], card 4 flat patch | C 3.2, C-5, A13, X9 |
| 3.3 What I want to protect (was "What worries me most") | New write-in, reply, symptom link | C 3.3, X10 |
| 3.4a Try the words (new) | Say and rate screen | C 3.4a, X5 |
| 3.4 Day 3 complete | New message | C 3.4 |
| 4.1 Calculator | Your-numbers line, extras question, new labels, hours line, three replies, example removed | C 4.1, C-11 |
| 4.4a Try the words (new) | Day 4 line | C 3.4a |
| 5.1 Why do people push? | Card 1 body rewritten, card 2 "The calmer you are" | C 5.1 |
| 5.2 Ways to say no | 6 cards, "I don't" tip, new after-pick text, tip, button "I said it" | C 5.2, C-9 |
| 5.2b When they ask why (new) | Five question cards | C 5.2b, C-1 |
| 5.3 Quiz | Intro "Six", Situations 4, 5 (two versions) and 6, new closing card | C 5.3, C-1 |
| 5.4a Try the words (new) | Day 5 line | C 3.4a |
| 6.0 Am I giving something up? (new) | Three cards and the Day 6 scale question | C 6.0 |
| 6.3e The first few weeks, honestly (new) | Four cards, red box | C 6.3e, C-2, C-6, X15 |
| 6.3f Medicine helps too (new) | Two cards, footer, baby line | C 6.3f, C-7, C-8 |
| 6.5a Try the words (new) | Day 6 line | C 3.4a |
| 6.5d Your Day 7 (new step) | Confirm or move Day 7, V-1 fallback in rules | D1, X1, V-1 |
| 6.5 Day 6 complete | Drink and no-drink messages, doctor-route message and share card, empty-date no-drink message, old 0.4b extra line removed | D1, A12, X24 |
| Notes: Videos, Sam and variant rules (new) | Sam character bible, variant precedence rule for every video | F VID-0, V-2 |
| 1.1 Video: The trap | Full rewrite (Sam, hook, weekend dip, 10-minute wait), button "Set my timer", variants | F 1.1, F-3, F-4, F-6, F-16 |
| 2.2 Video: What alcohol gives you | Full rewrite (half-true calm, guilt without shame, user's verdict), button "Pick my test", variant | F 2.2, F-10, X13 |
| 3.1 Video: Inside your body | Cut to about 3 min 14 s, light-drinking scene, sleep fix, no day count, button "Pick my person", variants | F 3.1, A13, F-1, F-18, X11 |
| 4.3 Video: The lost mornings | Full rewrite, no day count, button "Pick my place", variants | F 4.3, F-19, X11 |
| 5.0 Video: Your first no (new) | New Day 5 video, button "Pick my line", variants | F 5.0, F-5, F-17 |
| 6.1 Video: Ride the wave | Full rewrite, master danger voice-over, scene 2 without day count, variants | F 6.1, A14, F-2, F-11, X8, X11 |
| 7.3 Video: The last sip | Full rewrite, one sip, Day 8 cravings, button "Clear my home" | F 7.3, X16 |
| 7.3 No-drink version | All 13 scenes, new "Shown when" list, variants | F 7.3 no-drink, F-7, F-12, X16 |
| 7.5 Video: Your script | Scenes 2 to 8 = merged Script 1A, scene 4 "What it gave. What it took." | F 7.5, F-8, F-15, X12 |
| Day 7 lock rule | New lock rule and open-time rule (with V-1 fallback) | A11, X1, X21, V-1 |
| Day 7 slip redo lines | 6.1 scene 1 line becomes the scene 2 redo line | F 6.1 |
| 7.0a Day 7 closed | New bodies by route, plan date, clinic, baby flags, buttons, link | A11, A7 |
| 7.0 Before you start | Doctor-plan top line, drink-button rule, sedative line, Q2 reply, baby flags and `already_stopped` skip Q1 and Q3 | A11, A-25, X17 |
| 7.1a Quick check (new) | Event check, move Day 7 | D2, D-4 |
| 7.1 Get ready | "pour away the rest of the alcohol at home", no-drink body adds the clear-home line and doctor variant | D2, X17 |
| 7.3b Pour it away (new) | Checklist, taper and doctor top lines, no-drink body reverted | D3, D-5, X16, V-5 |
| 7.4 My promise | Pre-filled editable promise, slip line, safety line, practice sentence | D4, D-1, X5 |
| 7.4a Start with 30 days (new, owner decision) | 30-day promise, de Visser line gated | D5, D-10 |
| 7.6 Celebration | Badge "Day one", new message | D7 |
| 7.7 Your first week: stay safe | Low-risk lead, master danger list and timing line, doctor-route extra line | D9, A14, X8 |
| 7.8 Tonight | New body, medicine line | D10, A15 |
| Home, Days 0 to 7 | Dev note on time figure, Day 2 line "Seven beliefs. Which ones hold up?", Day 7 line flag label | B time figure, C 2.1, X17 |
| Home, after Day 7 | Slip header, non-planned check-in card, evening card text and drinking-day rule | E8, E17, E28, B drink-day rules |
| Home card Day 8 "Your first full day" and Day 9 "Day two" (new) | Cards and rules | D11 |
| Home card FW "Your first weekend free" (new) | Merged card, morning-after screen, slider | X14, E19, D12 |
| Home card W2 "A big wave later is normal" (new) | Week-2 warning, link to 6.3e | E10, X15 |
| Home card W3 "Dreamt about drinking?" (new) | Dreams line | E23 |
| Other Home cards after Day 7 (new) | Slip resume, missed check-ins, firsts, story, Thought check re-offer, weekly exercise | E1, E17, E13, E25, E14, E11 |
| SOS screen | Values line, week-2 extra line, big day kit link | E15, E10, E22 M8 |
| Community, Stories | New line, filter chips, stage labels, two empty states, launch rule | E25 |
| Community, My buddy | Body, guide line and row, first-message chips, "How to be a good buddy" card | E26 |
| Community, Groups | Guide tag, banner for guides and mentors | E27 |
| Profile tab | Rows: My Day 7, My doctor's plan, My health numbers, Check-in, Show dating tips, Guide training. Badges "of 22" | B 0.6d, A8, B 0.6e, E17, E22, E27, E24 |
| Clinic and helpline list | "Opens from" list widened | A6, A9, A19 |
| After Day 7 day-numbering note (new) | Program days vs free days | E-5 |
| Daily check-in | Title "Check-in", intros, Question 0 with replies and changed Hard rule, wording for Day 31+, Question 5, new replies, "A few cravings are normal" fix, frequency screens | A15, A-6, E17, E-10 |
| Progress tab | Slip Block 1, identity line, helper for drink days, Block 6 Good things, new formulas | E8, E22 M6, B drink-day rules, E18, C 4.1 |
| Milestone screens | Day 7 message, rows 14, 60, 180, 270, 365 (new message), 730, 1095, 1825, each year after 5, total free days badges, Day 30 Sam button, Day 30 story prompt | A13, A-11, E24, E-7, E-8, E-9, F S.6, E25 |
| Your 30 days (new, owner decision) | Day 30 card for 30-day promisers | D6 |
| Guide invite Day 180 (new) and Mentor invite Day 365 | Guide path and new mentor copy | E27 |
| Day 28 check (new) | Intro, mood questions, suicide question, drinking questions, results card, mood line | E21, E-3, E-4, E-12, A4 |
| Your body numbers (new, Day 28 step) | Before and now table, replies, 140/90 and 180/120 lines | B 0.6e, X18, B-9 |
| Monthly cards M4 to M12 (new) | Nine cards | E22, E-13 |
| Body healing timeline | 3-day, 1-week and 2-week cards, 1-day extra line for `withdrawal` | A13, A14, X17 |
| Tools tab | New rows: My lines, My promise, The first few weeks, Medicine helps too, About alcohol-free beer and wine, Monthly cards | C 5.2b, D4, C 6.3e, C 6.3f, E28, E22 |
| About alcohol-free beer and wine (new) | Read card | E28 |
| Slip flow order and rules | Merged order, stop and resume rules | X7, E1, A16 |
| Slip 1 | New body, slip plan line | E2, E-14 |
| Slip 2 | Heavy reply rewritten | A16 |
| Slip 2b Right now (new) | Three options, replies, routing rule | A16, A-7, A-8 |
| Slip 2c And you? (new) | Mood check, crisis card "Back to Home" | A16, A-9 |
| Slip 3 | New options, thought and problem chips, reply | E3 |
| Slip 3b What would you say to a friend? (new) | Self-compassion write-in | E4 |
| Slip 4 (now "Your free days still count") | Big number = total free days, new body, plan button | E5, E-1 |
| Slip 4b Your next 24 hours (new) | Slip version of 7.7b with the X8 danger line | E6, E-2, X8 |
| Slip 5 | Plan lines, new buttons (Trace, Thought check, Sam's story, Talk to a doctor first), new replies, redo rules | E7, A16, E16, F-14, E-6 |
| S.6 Video: Sam's slip (new) | New video for Slip 5 and Day 30 | F S.6, F-13, F-14, E-15 |
| Coach messages | Day 14 and after-a-slip messages | E10, E9 |
| WhatsApp evening post 1 | Gentle drink copy | E28 |
| Craving scripts, How to use | Old recordings kept, team note "Why fewer I am free lines" | D13, D14 |
| Placeholders table | [example extras] replaces [example price]/[example total], new rows incl. [slip plan], [Day 30 date], [kind words] | D28, B, C, E |
| Script 1 Versions A to E | Rewritten | D14 to D18, X12, X23 |
| Script 2 Versions A to C | Rewritten | D19 to D21 |
| Script 3 Versions A to C | Rewritten | D22 to D24 |
| Script 4 Versions A and C | Rewritten | D25, D26 |
| Script 5 Version A | Rewritten, kind words line | D27, E4 |
| Script 5 Versions B and C | Slip plan and kind words screen lines | D27, E4 |
| When the app shows each script | Morning push to Day 14, drinking days, merged night push | E29, B drink-day rules |
| Push notifications intro | Cap, priority, timing, drinking days | E29, X6, B |
| Daily lesson reminders | Day 2 text "7 beliefs", Day 7 doctor-plan push, timing note | C 2.1, A11, B 0.6d |
| Day before Day 7 (new push) | Drink and no-drink texts | X1 |
| Safety pushes (new) | 0.4c Day 3, recent-stop, 12-hour body check, Days 8 to 10 | A6, A19, A15, A-24 |
| Health numbers (new push) | "Remind me to book" | B 0.6e |
| Morning, Before trigger time, Night, Daily check-in | Morning to Day 14, new before-trigger texts 3 and 5, merged night/check-in note | E29, E28 |
| Merged evening push, check-in merged, Day 31 check-in, missed, morning and good things, weekend, events and firsts, slip follow-up, week-2 and exercises, monthly cards (new push groups) | Full Days 8 to 90 texts | E29 |
| Milestone alerts | Day 7 text, new rows | A13, E24 |
| Doctor reminder | New frequency rule | A5, A7 |
| Badges | 22 badges, Day 2 line "Seven beliefs checked.", Day 7 "Day one", Day 7 milestone line, 9 new milestone rows | D8, A13, E24, C 2.1 |
| Emergency, "I feel unwell" | Screen text with new signs | A14 |
| Crisis card | Entry points, bottom button by entry point | A4, A16, E21 |
| Emergency screen danger signs | Master list | A14, X8 |
| Emergency "Why this matters" | Timing line | X8 |
| Not an emergency, but unwell | Added "sick more than twice" line | A14 |
| Facts to check before launch | F's FACTS lines, fact 28 removed, 30 and 33 updated, new facts 45 to 63 | F FACTS, A, B, C, D, E |
| exercises_v2: header and Notes | Version line, 0.4b extra lines = `withdrawal` only, baby flags and `already_stopped` mapping, Day 0 budget 20 | A5, X17, B time figure |
| exercises_v2: D.2 | Helper, picture pointer, half steps 0.5 to 30 | A1 |
| exercises_v2: D.4 replies | New D.5 and D.5b triggers | A17 |
| exercises_v2: D.5 | New body, buttons, link, baby body and buttons, dev note | A17, A-23 |
| exercises_v2: D.5b A big night (new) | Softer card for one big night | A17 |
| exercises_v2: D.6 | Third paragraph for `safe` and `check` | A17 |
| exercises_v2: 0.5b | `already_stopped` slider label | B 0.5 |
| exercises_v2: 2.2c and Day 3 check-in | Skip rule widened to all baby flags and `already_stopped` | X17 |
| exercises_v2: 2.2d | Weights step, scale picture, new placeholder and reply | C 2.2d, X23 |
| exercises_v2: 2.3 task card | Non-drinking-day text and button, `bf_stop_now` line, reminder rule | B drink-day rules, A-17 |
| exercises_v2: Check-in on Day 3 | "Your test is set for [next drink day]" reply | B drink-day rules |
| exercises_v2: Day 6 checklist | Hidden item covers all baby flags and `already_stopped` | A7 |
| exercises_v2: 5.3d chips | Brunch, client or work dinner, work trip, match night | E20 |
| exercises_v2: 7.7b section 6 | Master danger line, "today" | X8, A-22 |
| exercises_v2: Doctor card 2 | Liver and blood pressure line, medicine question | B 0.6e, C 6.3f |
| exercises_v2: Crisis card | Bottom button by entry point | A4, A16, E21 |
| exercises_v2: Ongoing intro and schedule | New Day 8 to Day 97 schedule and rules | E11, E-5 |
| exercises_v2: O3.1 and O3.3 | New first chip, new truer-thought example | E14 |
| exercises_v2: O4.1 and O4.2 | Day 8 first-run body and helper | E12 |
| exercises_v2: O5.1 and O5.2 | New chips, four helpers | E20, E28 |
| exercises_v2: O8.2 | First clear weekend morning line | E19 |
| exercises_v2: O9 My firsts (new) | Three screens | E13 |
| exercises_v2: O10 Values check (new) | Two screens, no drinking-benefit slider | E15, E-11 |
| exercises_v2: O11 My plan if things go wrong (new) | One screen | E16 |

### Integration decisions (not written in a single draft)

| Screen ID | Decision | Why |
|---|---|---|
| Home Day 2 line, Day 2 lesson push, Day 2 badge line | "Five" became "Seven" ("Seven beliefs. Which ones hold up?", "7 beliefs about alcohol. Which ones hold up?", "Seven beliefs checked.") | C adds two myths (C 1.4 wording). The old counts became false. |
| 6.5 Day 6 complete | No-drink message when `plan.day7Date` is empty reuses the v2 line "Tomorrow, you do Day 7 with your reasons, not a glass. Don't buy a drink." | Baby-flag users have no date (V-1 fallback), so "Day 7 is on [Day 7 weekday]" has no value. |
| 1.3 Card 2 | Baby variant widened to all six flags and `already_stopped` | X17 mapping. |
| 7.0 | Baby flags and `already_stopped` skip the drink buttons and Q1 and Q3 | X17 mapping of the v2 pregnancy rule. |
| Slip 2 | v2 reply for "A few drinks in one day" and the heavy-reply buttons kept | A16 did not remove them. Slip 2b follows. |
| S.6 dev note | Day 30 "Check this thought" preselects O3's first chip "I've proved I'm in control. One is fine." | F named a thought ("One would be fine") which is not an O3 chip. |
| Doctor card 2 (exercises_v2) | Added B's liver and blood pressure question and C's medicine question | B and C asked for both lines. |
| Time budget (exercises_v2) | Day 0 set to 20 (B). Days 2, 5 and 6 not re-timed | C and F add about 2, 3 and 4 minutes. B fixes Home at 20, 20, 25. Owner to confirm. |
| 7.4 reply after signing | Outer quote marks dropped | The reply holds a quoted name ("My promise"). |
| `[support name]`, `[morning thing]` | Not added to the scripts placeholder table | Already defined in exercises_integration_v2.md section 4. |

## 2. Logic and data changes for engineers

Full detail: `exercises_integration_v2.md` section 7. Summary:

**New flags.** `already_stopped` (with `stopDate`), `recentStop` (stop in the last 7 days), `oldStop` (8 or more days ago), six baby flags (`pregnant_stop_now`, `pregnant_dependent`, `trying_stop_now`, `trying_dependent`, `bf_stop_now`, `bf_dependent`), derived `mostDays`, `heavyMostDays`, `midMostDays`, `bingeHeavy`, `withdrawalSigns`, `epilepsyRisk`, liver flag, `sleep.hardWithout`, `slip.oneThought`, `plan.eventPlanFlag`.

**New fields.** `safety.route` (safe, check, withdrawal, medicine), `safety.checkReasons`, `safety.answers`, `safety.baby`, `safety.babyDependent`, `audit.score`, `mood.phq2`, `mood.gad2`, `mood.suicideAnswer`, `mood.recheckFreeDay = 28`, `plan.day7Date`, `plan.day7Moved`, `plan.lessonTime`, `doctorPlan.outcome`, `doctorPlan.date`, `doctorPlan.home`, `numbers.drinkDays`, `numbers.servings`, `numbers.weeklySpend`, `health.*`, `scale.day2`, `scale.day6`, `gains.weights`, `protect.text`, `identity[]`, `cost.extrasPerWeek`, `promise.slipPlan`, `promise.length`, `promise.day30Date`, `slip.lastAt`, `slip.kindWords`, `slipPlan24`, `goodThingsDaily[]`, `checkin.frequency`, `firstWeekend.morning`, `recheck[]`, `firsts[]`, `values[]`, `relapsePlan`, `identityLine`, `bigDayKit`, `guide.status`, new `events[].type` ids. `diary[].count` takes halves. `cost per drink` is now worked out (weekly spend ÷ drinks per week).

**Routing table (first match wins).**

| Order | Condition | Route | Screen | Day 7 |
|---|---|---|---|---|
| 0 | A1 = never and not `already_stopped` | none | 0.2n | Program does not start |
| 1 | Not `oldStop`, AND (`heavyMostDays` OR `withdrawalSigns` OR `epilepsyRisk` OR later D.5 OR the slip rule) | `withdrawal` | 0.4b Body A (`recentStop`: 0.4d) | Closed until a 0.4b-plan outcome |
| 2 | S8 yes OR S9b yes | `medicine` | 0.4b Body B | Closed until a 0.4b-plan outcome, no-drink |
| 3 | `bingeHeavy` OR `midMostDays` OR any S6 box OR S8b OR S9 OR (`oldStop` AND S4 or S5) | `check` | 0.4c | `plan.day7Date`, liver no-drink |
| 4 | None of the above | `safe` | 0.4a | `plan.day7Date` |

A baby flag never removes a route lock. Mood and worry scores never change the route. Worked cases 1 to 23 (case 23 added by V-1) are in section 7.1. The `already_stopped` overlay uses the V-4 wording. D.5 now fires on morning signs, 10+ on 2 days in 7, or 10+ once for near-daily drinkers. One big night shows D.5b (no route change). Slip 2b moves a user to `withdrawal` only under the three A-8 conditions.

**Day 7 date rules.** Day 7 opens at 00:00 on `plan.day7Date`, never sooner than 12 hours after Day 6 is done. Set on 0.6d (Day 0 + 4 to + 14), confirmed on 6.5d (tomorrow to Day 6 + 7), moved once on 7.1a, written by 0.4b-plan options 1 and 3 (today to + 60). V-1 fallback: if `plan.day7Date` is empty, Day 7 opens 12 hours after Day 6 is done. If the lock names an event ("I've talked to a doctor" for `pregnant_stop_now`, "I'm home" for 0.4b-plan option 2), Day 7 opens at the later of the two. A slip redo opens Day 7 12 hours after the redo of Day 6 is done. 0.6d, 6.5d and 7.1a are hidden for `withdrawal`, `medicine`, every baby flag and a slip redo.

**Push schedule and cap.** At most 2 scheduled pushes a day from Day 0. Safety pushes always send and count. Two safety pushes on one day both send. Priority lists for Days 0 to 7 and from Day 8, four phases (Days 8 to 14, 15 to 30, 31 to 90, 91 on), quiet hours, 3-hour spacing, Morning push ends at Day 14 unless switched on. New safety pushes: 0.4c Day 3, `recentStop` body check every morning until `stopDate` + 7, the 12-hour body check (replaces the Day 8 wake-up push), Days 8 to 10 wake-up push. New: day before Day 7, "Remind me to book", merged evening and check-in pushes, weekend, events and firsts, slip follow-up, week-2, Day 28, monthly cards. B's Day 30 push and D12's two pushes are dropped. Before-trigger pushes follow the drinking days.

**Videos.** V-2 precedence: baby flag or `already_stopped`, then `withdrawal`, then `medicine` and `_dependent`, then default. "Have your drink" lines play for `withdrawal` only. New video 5.0 (Day 5) and S.6 (Slip 5 and Day 30). 7.3 and 7.3 no-drink end with "Clear my home", which opens 7.3b.

**Feature flags and gates (must stay off until advisor sign-off).**

| Flag or gate | Hidden |
|---|---|
| `feature.normsCard` | 0.6r |
| UAE figure field (hard gate, never render while empty) | 0.2r UAE line and 0.6r UAE comparison |
| `gate.recentStopShakesLine` | 0.4d "Don't drink to ease the shakes. Call a doctor first." |
| `gate.deVisserSecondSentence` | 7.4a "This held for people who slipped during the month too." |
| `feature.thirtyDayPromise` (owner decision, not advisor) | 7.4 link "I'm not sure about forever", 7.4a, "Your 30 days" |

**Other logic.** Check-in taper (daily to Day 30, 3 a week to Day 90, weekly after, daily again for 14 days after a slip). Program days vs free days (section 7.9). Money counter counts only drinking days. The Badges screen counts 22. Community launch rule (16 real, consented stories). Guide eligibility and 30-day pause.

## 3. Advisor sign-off list

A named doctor signs these off before launch. **HIDDEN** marks the 4 items which stay hidden in the build until sign-off.

1. 0.4d wording for recent stoppers on `withdrawal`, including "Don't drink to ease the shakes. Call a doctor first." **HIDDEN** (this line).
2. Routing thresholds: AUDIT-C 8+ alone goes to `check` with no lock. `heavyMostDays` uses the 7 to 9 band.
3. Lock for the `medicine` route (S8 or S9b): keep it, or use a strong prompt only.
4. Epilepsy rule (mid or heavy drinking on most days goes to `withdrawal`) and the epilepsy-binge line on 0.4c.
5. Liver flag: no-drink Day 7 only.
6. Breastfeeding line "wait 2 to 3 hours for each drink" (Baby flags, 0.7, 2.3 task).
7. Thiamine advice via a pharmacist (0.4b-help, Doctor summary).
8. Danger-sign timing line and the three added signs, including the pairing "high temperature, with a racing heart or heavy sweating".
9. Question 0 triage: which ticks open the Emergency screen.
10. Slip routing to `withdrawal` (Slip 2b) and the 60-day redo-hide window.
11. 7.0 sedative line. Naloxone advice for opioid users (S9b): add or not.
12. Suicide question: shown only after PHQ-2 3+. Decide on a next-day follow-up after a "Yes" and the Day 0 coach-consent choice. Needs a named clinical lead and an escalation protocol.
13. NICE CG115 section numbers (mood card, Day 28 check).
14. Timeline 2-week card (liver test numbers) and "within a few weeks, sleep starts to settle".
15. 0.4b Body B: "Some medicines need a new dose when you stop drinking".
16. 0.6r: the percentile table, and the 14 g drink used by the 2020 US survey. **HIDDEN** (`feature.normsCard` off).
17. 0.2r UAE non-drinker figure and the UAE comparison source. **HIDDEN** (never render while empty).
18. Drink conversions per launch country, including US pours.
19. 0.6e: pharmacy blood pressure checks per country, "liver function tests, with GGT", the 140/90 and 180/120 lines.
20. Myth 1, 2 and 6 replies (Pietilä 2018 wording). 6.0 card 2 for light drinkers. 6.3e timings (mood about 4 weeks, sleep 2 to 4 weeks). All of 6.3f ("none is addictive", naltrexone and opioids, disulfiram, AUDIT-C 5+ audience).
21. 7.4a de Visser 2016 second sentence. **HIDDEN**.
22. 7.7 low-risk lead rule.
23. Day 28 check: 4-week AUDIT-C (label "last 4 weeks", never used for routing). Sleep rule from Day 31 ("Badly" on 3 check-ins in a row).
24. Home card W2 "weeks 3 to 12". M7 dreams figure. M10 line on helping others. Guide pause rule and the guide training content.
25. "0.0%" label meaning per country (alcohol-free card).
26. Videos: 3.1 scene 8 "For many people, mood lifts within a month". 3.1 scene 5 pharmacist blood pressure check. 7.3 scene 6 "The last drink helped make the low feeling". S.6 scene 3 "Many people meet this thought".
27. Regulatory: risk routing likely makes LastSip a medical device (UK MHRA, EU MDR Rule 11). Needs a regulatory opinion and a named clinical safety officer.

## 4. Not applied or left open

- V-6 (optional): E14 "the same old habit, with a new reason" and S.6 scene 3 "the same pull to drink, with a new reason" both kept. The owner picks one if wanted.
- E28 asks the Days 1 to 7 writer to use the same gentle wording on the Day 5 "First drink, alcohol-free" task. It is a suggestion with no text, so the task is unchanged.
- C open question: "I'm driving tonight" is removed from 5.2. Whether it stays as a hidden Tools line is an owner decision.
- B 0.2r: "show the score again on the Day 30 and week 12 look-back screens if those writers want it". No writer asked, so not placed.
- Owner decisions still open: 30-day promise (D5, D6), latest Day 7 date (Day 0 + 14), 6.5d range (7 days), 0.6r outside the US, Day 2, 5 and 6 length, Sam's look, the "More support" push option, dating-tips default, holiday dates per country, Community launch rule, badge art budget.
