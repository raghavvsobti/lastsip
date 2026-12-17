# Second review: LastSip exercises, integration notes and v2 (after review_exercises.md was applied)

Reviewer: independent senior content editor (clinical addiction-recovery background).

Read in full:
- /home/claude/scripts/exercises.md (11:52)
- /home/claude/scripts/exercises_integration.md (11:51)
- /home/claude/scripts/full_scripts_v2.md (11:51)

I checked every Blocker and Major from review_exercises.md, searched all three files for every "keep drinking", "have your drink", "do not stop suddenly" and pregnancy line, and re-ran the style scan.

## Verdict: NOT APPROVED

The writer fixed almost everything, and fixed it well. Question 7 is split. The pregnancy flag exists and is wired through the diary, D.6, Day 7 and the Day 6 checklist. The 0.4b body has its non-dependence version. Day 0 is lighter. The redo copy, D.5, the crisis naming and the two-tier sleep rule are all correct.

One Blocker is still open, though. **A pregnant user who is not dependent on alcohol is still never told to stop, and three lines still tell her to keep drinking:**
- 0.4b plan item 1, "Do not stop suddenly before you see a doctor"
- 7.0a, "Do not stop suddenly before you see them"
- the Day 1 task, "After that, have your drink if you want it"

The pregnancy line itself ("follow your doctor's or midwife's plan for stopping, not this week's lessons") gives no instruction until she has seen someone. That could be a week or more, and Day 7 stays locked for her until then. NHS advice for pregnancy is not to drink at all. Only women who are physically dependent need medical help to stop.

One Major is also left: screen 7.0a still tells every 0.4b user "stopping alcohol all at once is dangerous", including users sent there only by Questions 6 to 9. The 0.4b screen itself has already been fixed for this (review_exercises.md row 3.2), but 7.0a was missed.

Counts: 1 Blocker, 1 Major, 4 Minor.

Style: all three files are clean. No em dashes, no semicolons, no banned words, and no voice line uses a placeholder.

---

## A. Status of review_exercises.md Blockers and Majors

| Row | Severity | Status |
|---|---|---|
| 3.1 Pregnancy | Blocker | **Partly fixed.** Done: Question 7 split into 7, 8 and 9, the flag, D.1 "No" and D.6 pregnancy versions, Day 7 always no-drink, the Day 6 drink item hidden, 1.1 scene 2 and 1.3 card 2 variants. Still open: no "stop now" route for non-dependent pregnant users, and three lines still tell them to keep drinking. See row B1. |
| 3.2 0.4b body for routes from Questions 6 to 9 | Major | Fixed on 0.4b. **Still open on 7.0a.** See row B2. |
| 3.3 Day 0 load | Major | Fixed. The doctor card is off Day 0. 0.5d and 0.5e moved to "Before we start Day 1". The time budget is updated (Day 0 is 17 minutes, Day 1 is 18). |
| 1.1 Redo copy | Major | Fixed. v2 "Slip rule" has the redo lines (6.1 scene 1, 6.5, Home line, Day 7 push), and the push table has a redo row. |
| 1.2 Diary on redo days | Major | Fixed (exercises.md "Where it sits", integration section 1 and `slip.redo`). |
| 1.3 Dev shortcut | Major | The coordinator owns this ("test-build only, off in production"). Not counted. Integration section 6 still does not say so. I suggest one line: "Debug and internal test builds only. Not in any build users install." |
| 3.4 D.5 | Major | Fixed. "See a doctor in the next few days" plus the "I feel unwell" route. |
| 1.7 Crisis naming | Major | Fixed. The crisis card is "You're not alone", and every button that opens it says "Get support now" (0.3b link, mood card, doctor card, integration rule 4). "Talk to someone now" is now used only by SOS. |
| 3.7 Sleep nudge | Major | Fixed. v2 6.3 has the 3-night sleep-help message with the first-week "I feel unwell" line and the 2-week doctor message. The check-in rule order is correct (the 2-week rule is checked first). |

All 13 Minors from the first exercises review are fixed. Checked: 1.4 (30 minutes), 1.5 (SOS lines), 1.6, 1.8, 1.9, 1.10 (O1.4 order), 1.11, 2.2, 2.3, 3.5, 3.6, 3.8, 3.9, 4.1, and the D.3 prefill.

---

## B. Open issues

| # | Severity | Location | Problem | Exact fix |
|---|---|---|---|---|
| B1 | **Blocker** | v2 0.4b "Here is your plan" item 1. v2 7.0a body. exercises.md Day 1 task text ("After that, have your drink if you want it"). v2 and exercises.md pregnancy-flag rule. | A pregnant user who is not dependent (no Yes to Questions 1 to 5, AUDIT-C 7 or less, fewer than 10 drinks) is never told to stop. 0.4b item 1 tells her "Do not stop suddenly before you see a doctor". 7.0a says the same. The Day 1 task invites a drink. The pregnancy line gives her no action until she has a plan from a doctor or midwife. | **1. Split the pregnancy flag in two** (v2 "Pregnancy flag" and integration). `pregnant_stop_now` = pregnant AND none of the dependence routes. `pregnant_dependent` = pregnant AND any dependence route (safety Questions 1 to 5, AUDIT-C 8 or more, "10 or more", or D.5). **2. 0.4b top line for `pregnant_stop_now`:** "You're pregnant, so the safest choice is to stop drinking now. Your answers don't show your body has got used to alcohol, so it is safe for you to stop today. Please tell your doctor or midwife this week that you have been drinking." **3. 0.4b plan item 1:** for `pregnant_stop_now`: "Stop drinking now. Keep doing one lesson a day. The lessons help you stay stopped." For `pregnant_dependent`: "Don't stop suddenly on your own. Please see a doctor or midwife in the next day or two. They help you stop safely and soon." **4. The pregnancy line** (every place it replaces a keep-drinking line, in v2 and exercises.md): for `pregnant_stop_now`: "You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife." For `pregnant_dependent`: "You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two." **5. Day 1 task text**, pregnancy-flag version (replaces the whole task text): "Today, the first time you want a drink, rate the urge from 0 to 10. Then wait 10 minutes. Make a cup of tea or step outside. Then rate it again. Notice what happened to the urge." For `pregnant_dependent`, add the pregnancy line under it. **6. 7.0a:** use the B2 text. For `pregnant_stop_now`, the last paragraph is: "Keep not drinking. When your doctor or midwife has seen you, come back and tap 'I have seen a doctor'." **7. Day 7 lock for `pregnant_stop_now`:** Day 7 opens after "I have seen a doctor". The "Yes, I have a plan" step is not needed, because she has already stopped. Add facts: "Pregnant women who are not dependent are safe to stop drinking at once, and are advised not to drink at all [NHS]." and "Pregnant women who are dependent need medical help to stop [NICE CG115]." |
| B2 | Major | v2 7.0a "Day 7 closed" body | "For you, stopping alcohol all at once is dangerous" is shown to every 0.4b user, including those sent only by Questions 6 to 9. The 0.4b screen was fixed for this, but 7.0a was not. | Body, when the route came from safety Questions 1 to 5, AUDIT-C 8 or more, "10 or more", or D.5: keep the current text. Body for all other routes: "You've done Days 1 to 6. Well done. Before Day 7, please see a doctor. Your answers show you need a doctor's help to plan stopping safely. When your doctor gives you a plan, come back and tap 'I have seen a doctor'." For `pregnant_stop_now`, use the B1 item 6 text. |
| B3 | Minor | v2 6.3 "Message after 3 bad nights": "Try the Sleep reset in your Tools tab." | The message can fire from Day 10. The Sleep reset only appears in Tools from Day 11 ("All 8 stay open in Tools once they've been shown"), so on Day 10 it is not there yet. | "Try the Sleep reset. It takes 5 minutes to set up." The "Start sleep reset" button opens O2.1 directly. Add to the exercises.md Ongoing intro: "Sleep reset also opens from the 3-bad-nights message, and stays in Tools from then on." |
| B4 | Minor | exercises.md D.1 "No" pregnancy reply, D.6 pregnancy body | "Good for you and your baby" is wrong for users who answered "trying to get pregnant". | D.1: "Thanks for logging. A day without alcohol is the safest choice right now. Keep it going." D.6 pregnancy body: unchanged except "If you're pregnant now," before "please tell them how much you are drinking this week." |
| B5 | Minor | exercises.md O5.3 "Reply if 'Went to plan'" | A stray space before the closing quote: "...you did it. " | "Well done. You planned it and you did it." |
| B6 | Minor | exercises_integration.md section 6 | The dev shortcut's test-build-only limit, which the coordinator owns, is not written into the engineer's file. | Add as the first line of section 6: "Debug and internal test builds only. Not in any build users install. It never opens Day 7 for a user on the 0.4b path unless the test also sets the doctor-plan flag." |

## C. New problems introduced by the edits

None found apart from B1 to B4:
- The 9-question safety check counts and routing ("all 9", "Questions 6 to 9") match across 0.3, 0.4a and 0.4b.
- The redo, pregnancy and Day 7 push rows are consistent.
- The "You're not alone" / "Get support now" naming is used everywhere it applies, and "Get help now" is left only on the Emergency screen.
- The new source tags ([NIAAA], [AASM 2017], [NICE CG115] on the pregnancy line) fit the widened sources rule now stated in exercises.md.
