# Third review: LastSip scope of work, Full scripts (v2) and design canvas

Reviewer: independent senior content editor (clinical addiction-recovery background).

What I read, in full:
- **Full scripts tab**, node 32afdf3f-c080. Three reads (the first, then both `next` keys), all complete. I joined the parts and compared them word by word with /home/claude/scripts/full_scripts_v2.md (last changed 23:18:55). They match, apart from list numbering. I also diffed it against the version I reviewed in round 2, so every change was checked.
- **Main tab**, node 5fab5166-7000 (complete), diffed against round 2.
- **Design canvas** R78hvVz16SeTZX6FAFsQNe: canvas.json (41 boards) and all 41 boards. This includes the copy inside each interactive board's script (questions, replies, options) and input placeholders.

## Verdict: APPROVED

No Blockers and no Majors are left. Every Blocker and Major from rounds 1 and 2 is fixed, in the copy and on the canvas. All the new copy follows the style rules: no em dashes, no semicolons, no banned words, and no user-facing sentence over 20 words. The canvas copy matches v2 apart from sample data (Sam, Maya, Omar, Sara, AED, 998) and the labelled example states. The designer's claim holds, with the gaps listed below.

Six Minors remain. They are polish and should be fixed before launch, but they do not block the build.

Counts for this pass: 0 Blocker, 0 Major, 6 Minor.

Open owner decision (not an issue, per the coordinator): the share-card footer. v2 and the Celebration board both use the safe default: off, with an unticked "Add the LastSip name to this card." box each time.

---

## A. Round 2 Blockers and Majors: status

| Round 2 # | Severity | Status |
|---|---|---|
| D1 Badges "Hardest part done" | Blocker | Fixed. Board says "Three days strong". |
| D2 Celebration "next 3 days" | Blocker | Fixed. v2 7.6 copy, privacy line, opt-in name box. Safety text moved to the new 7.7 board, which says 7 days and matches v2. |
| D3 See a doctor | Blocker | Fixed. Both 0.4b boards (with and without Question 7) match v2. They include "Do not stop suddenly", the medicine and no-drink line, the new lock line and "Source: NHS". |
| D4 Safety check | Major | Fixed. 7 questions, "of 7", new Question 5 wording. |
| D5 Promise | Major | Fixed. New text, optional line with placeholder, "Sign my promise". |
| D6 Last sip | Major | Fixed. Scene 5 of 12, 4:00. A no-drink board was added (scene 2, 3:00). |
| D7 Healing timeline | Major | Fixed. v2 cards and sources, including the new 3-day text. |
| D8 Progress | Major | Fixed. "Next win in 2 days: You are less dried out." and "about" before the numbers. |
| D9 Notification preview | Major | Fixed. Private (default) and full previews both match v2. |
| D10 Check-in | Major | Fixed. Four questions, v2 replies, "I feel unwell" link. |
| D11 Slip | Major | Fixed. 5-screen flow, "How much?" safety branch with doctor and emergency reply, [total free days] (sample 12). |
| D12 WhatsApp | Major | Fixed. Join screen and pinned rules word for word. |
| D13 Coach chat | Major | Fixed. Banner "Your coach is not a doctor. In an emergency, call 998." |
| D14 Welcome | Major | Fixed, and Age check and Your data boards were added. |
| D15 Missing safety boards | Major | Fixed. Boards added for 7.0, 7.7, I feel unwell, 0.4a, 0.6b, Tools, Profile, Community and Clinic list. |
| N1.1 to N1.5 SOS, Home, Community, Profile, Clinic list copy | Major | Fixed in v2 ("App tabs and SOS", "Profile tab", "Clinic and helpline list"). Boards match. |
| N3.1 Lock-screen privacy | Major | Fixed. Private notifications on by default. Every push has a private text that never mentions alcohol, days, money or health. |
| N3.2 Share-card footer | Major | Fixed (off by default, opt-in each time). The owner's final decision is pending, not blocking. |
| N3.3 3-day timeline card | Major | Fixed in v2, the main tab, the board and fact 31. |
| N4.1 7.5 scene numbers | Major | Fixed ("scenes 2 to 8", and scenes 1 and 9 always use the app voice). |

Round 2 Minors: N1.6, N1.7, N3.4, N3.5, N4.2 to N4.8, N5.1, N6.1, N6.2, D16 to D19 and D21 are all fixed. D20 (Book a call) is half fixed. The copy is now in v2, but the board is missing it (M2 below).

---

## B. Remaining issues

| # | Severity | Location | Problem | Exact fix |
|---|---|---|---|---|
| M1 | Minor | Canvas, Profile and "Delete everything?" boards. Full scripts, Profile tab table | The boards have a "Badges" row that is not in the v2 Profile table. The Badges screen also uses labels that are not in v2: "Badges", "Program badges", "Milestone badges", and the locked label "In [N] days". | Keep the row. Add to the v2 Profile table, after "Emergency contact": "\| Badges \| [earned] of 13 earned \| Open \|". Add under "# Badges" in v2: "**Badges screen (opens from Profile):** Title: Badges. Section headings: Program badges / Milestone badges. Locked badge label: In [N] days." Add "[earned]" to the placeholder table: "Badges earned so far \| Show 0". On the board, give the row its line: "10 of 13 earned". |
| M2 | Minor | Canvas, Book a call board | The designer's note is out of date. v2 now has the labels, but the board does not. It has no "How long?", "Pick a day", "Pick a time" or time-zone small print. | Add to the board, word for word from v2: above the length options "How long?", above the day row "Pick a day", above the time grid "Pick a time", and under the grid "Times are in your time zone (Dubai)." (sample for [time zone]). |
| M3 | Minor | Canvas, 7.0 Before you start board | The board is missing three v2 states. (1) The extra line and buttons for users sent to 0.4b. (2) The reply after "Go on". (3) The "Find a doctor" path. The copy exists in v2, so this is a layout gap only. | Add a state for users sent to 0.4b. At the top: "Your doctor's plan comes first today. If your doctor said not to drink, do this lesson without a drink." Buttons: "Do it with a drink" / "Do it without a drink". Add the Question 1 state after "Go on": "Okay. Please tell someone you trust that you're stopping today. Keep the Emergency screen close this week." |
| M4 | Minor | Full scripts, "Home, Days 0 to 7", reasons strip | "You stop for [reason 1] and [reason 2] (hidden when empty)". With one reason, the line reads "You stop for my kids and". | "Reasons strip: You stop for [reason 1] and [reason 2]. With one reason: You stop for [reason 1]. With none: hide the strip." |
| M5 | Minor | Canvas, missing boards | No boards for 7.0a Day 7 closed, 7.1 Get ready, 7.2 Your reasons, 7.5 Your script, 7.8 Tonight, the SOS "Talk to someone now" screen, or the Age check "under 18" state. Most reuse screen types already drawn. 7.1 has a new second button ("I don't have a drink"), and "Talk to someone now" has a 3-button layout that hides buttons, so both need a board. | Add a board for 7.1 using v2 7.1 copy with "Buttons: I'm ready / I don't have a drink". Add a board for "Talk to someone now": title "Talk to someone now", body "Saying a craving out loud to someone often helps it pass.", buttons "Text my buddy / Message my coach / Call Sara". Add the Age check state: "Sorry, LastSip is for adults 18 and over. If you are worried about drinking, please talk to a doctor, a school nurse or an adult you trust." Button: Close. 7.0a, 7.2, 7.5 and 7.8 use the read card and video player types as drawn. |
| M6 | Minor | Canvas, SOS "Still strong, then breathing" board | The board shows the "How do you feel now?" question and the breathing circle at the same time. v2 says the breathing comes after "Still strong", and the question shows again only after the breathing. | Split into two states. State 1: "How do you feel now?" with "Better / Still strong". State 2 (after "Still strong"): "Let's breathe together." with the circle and "Round 2 of 5", and no question. |

## C. Checks with no findings

- **Style:** v2, the main tab and the text of all 41 boards have no em dashes, no semicolons and no banned words. No user-facing sentence is over 20 words.
- **Safety copy matches everywhere it appears:**
  - Danger signs and the 7-day watch: v2 7.7, the 7.7 board, the Emergency board and main tab 7.7.
  - The detox-medicine no-drink rule: 0.4b, 6.5, 7.0, both 0.4b boards and the 7.0 board.
  - The AUDIT-C and 10-or-more routing: v2 and the main tab.
- **Main tab:** all round 2 drift items are fixed (Safety first, Emergency link, 0.4a, Myth 4, 3.3 and 4.2 titles, 7.7, the Script 1 draft, the 3-day card).
