# Second review: LastSip scope of work, Full scripts (v2) and design canvas

Reviewer: independent senior content editor (clinical addiction-recovery background).

What I read, in full:
- Full scripts tab, node 53260008-4cc0. Two reads (the second used the `next` key), both complete. I checked it word by word against /home/claude/scripts/full_scripts_v2.md. They match, apart from list numbering.
- Main tab, node 5fab5166-7000 (complete).
- Design canvas R78hvVz16SeTZX6FAFsQNe: canvas.json and all 25 boards (project/*.dc.html), including the scripted copy inside the interactive boards.
- Brand files in /home/claude/brand/.

## Verdict: NOT APPROVED

The Full scripts tab is now very good. Every Blocker and Major from the first review is fixed in the copy, and the tab has no em dashes, no semicolons and no banned words. Two things stop approval.

1. **The design canvas still shows the old v1 copy, and it brings back three safety Blockers.** The Badges board still says "Hardest part done". The Celebration board still says "In the next 3 days". The See a doctor board has no warning against drinking on detox medicine, and it still says "Keep drinking as normal". The Promise, Last sip, Healing timeline, Progress and notification boards also bring back claims and lines that were taken out of the copy.
2. **The copy is still missing four screens: Home (and the lesson list), SOS, Community and Profile.** I missed these in the first review too. Other copy already points to them ("Find a clinic near me in your Profile", "Delete everything in Profile", "Buddy from Community").

There are also three new Majors in the copy: lock-screen notifications that reveal drinking, a "LastSip" share-card footer that is switched on by default, and a 3-day timeline card that reassures people at the riskiest point for withdrawal.

Counts for this pass: 3 Blocker, 21 Major, 20 Minor (new or still open).

---

## A. First-review Blockers and Majors: status

| First-review # | Severity | Status in Full scripts v2 | Status in design canvas |
|---|---|---|---|
| 1.1 to 1.9 (Day 7, formatting, check-in, Progress, milestones, timeline, coach, WhatsApp, slip) | Blocker | Fixed | Check-in, Progress, Timeline, Slip, WhatsApp boards are out of date (see D7 to D12) |
| 1.10 to 1.21 (Day 30/90 scripts, age, consent, emergency contact, Tools, wake and bed times, pushes, videos, AUDIT-C bands, standard drink, helpline line, badge name) | Major | Fixed | No boards for age, consent, emergency contact or Tools (D15) |
| 2.1 to 2.4 (jargon) | Major | Fixed | Fixed (no jargon found) |
| 3.1 Day 7 drink on detox medicine | Blocker | Fixed (0.4b, 6.5, 7.0) | **Open**: See a doctor board (D3), no 7.0 board (D15) |
| 3.2 AUDIT-C routing | Blocker | Fixed | Routing not shown. Safety check board has 6 questions (D4) |
| 3.3 "Hardest part done" | Blocker | Fixed | **Open**: Badges board (D1) |
| 3.4 "Next 3 days" | Blocker | Fixed (7.7) | **Open**: Celebration board (D2) |
| 3.5 Day 7 opens without a plan | Major | Fixed | See a doctor board out of date (D3) |
| 3.6 Pregnancy and medicines question | Major | Fixed | **Open** (D4) |
| 3.7 "Keep drinking as normal" | Major | Fixed | **Open**: Welcome board, See a doctor board (D3, D14) |
| 3.8 "I never did" | Major | Fixed | **Open**: Promise board (D5) |
| 3.9 Timeline claims | Major | Fixed | **Open**: Timeline, Progress, notification boards (D7 to D9) |
| 3.10 "15 to 20 minutes" | Major | Fixed | Fixed |
| 3.11 Spoken placeholders | Major | Fixed (no personal data is spoken) | Fixed |
| 3.12 Share cards | Major | Partly fixed: the new "LastSip" footer is on by default (N3.2) | Celebration board out of date (D2) |
| 3.13 Trigger promise | Major | Fixed | n/a |
| 3.14 Day 7 tells the user what they feel | Major | Fixed | **Open**: Last sip board (D6) |
| 3.15 Fact card ranges | Major | Fixed (card count label is a Minor, N1.7) | n/a |
| 3.16 Emergency button location | Major | Fixed | **Open**: WhatsApp board (D12) |
| 4.1 to 4.6 Consistency | Major | Fixed | Badge names fixed apart from D1 |
| 5.1 to 5.5 Banned words | Major | Fixed | One new "could" (N5.1) |
| 6.1 to 6.3 Quality | Major | Fixed | n/a |

---

## 1. Completeness

| # | Severity | Location | Problem | Exact fix |
|---|---|---|---|---|
| N1.1 | Major | Full scripts: none. Design: Sos board | No copy for the SOS screen, the app's main craving and safety entry point. The design invents its own labels ("Your main script", "Your voice · 0:19"). There is no copy for what happens when the script ends. | Add Appendix S below to Full scripts, word for word. |
| N1.2 | Major | Full scripts: none. Design: Home, LessonList, HomeCoach boards | No copy for the Home tab (Days 0 to 7 and after Day 7) or the day lesson list. Day titles, one-liners, step labels and locked-day text appear only in the design. | Add Appendix H. |
| N1.3 | Major | Full scripts: none. Main tab, Community | No copy for the Community tab (stories, buddy, buddy chat, in-app group). Placeholders ([buddy name]) and the mentor and story invites point to it. | Add Appendix C. |
| N1.4 | Major | Full scripts: none. Referenced in 0.0b, 0.6b, coach reply "Find a clinic near me in your Profile" | No copy for the Profile tab, including "Delete everything", which 0.0b promises. [first name] is used by the coach but never collected. | Add Appendix P. |
| N1.5 | Major | Full scripts 0.4b, "Find a clinic near me" | Only the top line is written. No row labels, call button or empty state. | Add Appendix P, section "Clinic and helpline list". |
| N1.6 | Minor | Placeholder table, [first name] "From the profile" | Not collected anywhere. | Covered by Appendix P ("Your first name" row). |
| N1.7 | Minor | Full scripts 3.2 | Says "Fact card (4 cards, swipe)" but the table has 5 cards. Card 5's big text "Half" reads oddly, and the intro line ("what gets better") does not fit card 5. | Screen type: "Fact card (5 cards, swipe)". Card 5 big text: "Even light drinking". |

## 2. Easy language

No open issues in Full scripts or the main tab. The scan found no user-facing sentence over 20 words. Long lines are visual directions, dev notes or the advisor's fact list only.

## 3. Accuracy and safety

| # | Severity | Location | Problem | Exact fix |
|---|---|---|---|---|
| N3.1 | Major | Full scripts, Push notifications (all groups). Design, AppIcons board | Push text shows on the lock screen. Examples: "Today is Day 7. Your last drink." and "5 beliefs about alcohol." Anyone near the phone learns the user's health data. | Add to Notes for the team: "Private notifications. In Profile, 'Private notifications' is On by default. When On, every push shows only: 'You have a new message.' The full text shows after the phone is unlocked." Add the toggle row in Appendix P. |
| N3.2 | Major | Full scripts, Notes, "Sharing": "Share cards carry a small 'LastSip' footer. The user switches the footer off with one tap" | The app name tells anyone who sees the card that the user is quitting alcohol. With the footer on by default, the privacy line ("Your name and drinking stay private") is not true. The owner confirmation is still pending. | Replace with: "Share cards carry no app name by default. A tick box under the card reads: 'Add the LastSip name to this card.' It is unticked each time." |
| N3.3 | Major | Full scripts and main tab, timeline 3-day card | "...often at their worst in the first 3 days. For most people, they start to ease after that." Severe withdrawal (DTs) usually begins 48 to 72 hours after the last drink. Showing "it eases now" on day 3 is the false reassurance the first review removed from the Day 3 badge. | Card text: "Shakes, sweats and bad nights are often worst in the first 3 days. For most people, they ease after that. Keep watching for danger signs all week. Getting worse? Tap SOS, then 'I feel unwell'." Update fact 31 to match. |
| N3.4 | Minor | Full scripts 7.0 Question 1, "Go on" | A user who drank heavily every day this week can tap "Go on" and stop at home with no further step. | Reply after "Go on": "Okay. Please tell someone you trust that you're stopping today. Keep the Emergency screen close this week." Then continue. |
| N3.5 | Minor | Full scripts 7.1 "No drink with you? That's fine. Follow along without one." | The standard video then says "Do each step with your real drink". If the no-drink version is used, its scene 12 says "Your doctor's plan keeps you safe" to users who have no doctor. | 7.1 line: "No drink with you? Tap 'I don't have a drink'." Add button: "I don't have a drink" (plays the no-drink version). No-drink scene 12 VO: "From this moment, you're a non-drinker. If you have a doctor's plan, follow it every day. (pause 2s) Next, you make your promise. Tap Done when you're ready." |

## 4. Consistency

| # | Severity | Location | Problem | Exact fix |
|---|---|---|---|---|
| N4.1 | Major | Full scripts 7.5 dev note | "scenes 3 to 9 are Script 1, Version A ... play their recording over scenes 3 to 9". The table puts Script 1A in scenes 2 to 8, and scene 9 is the outro. As written, the user's recording replaces the outro and the first script lines play in the app voice. | "Dev note: scenes 2 to 8 are Script 1, Version A. If the user recorded their own script on Day 6, play their recording over scenes 2 to 8 instead of the app voice. Scenes 1 and 9 always use the app voice." |
| N4.2 | Minor | Main tab, Craving scripts, Script 1 draft | Still says "Alcohol gave me nothing", "My liver is repairing", "It fades in minutes". Each of these was changed in the final copy. | Replace the draft with: "I am a non-drinker now. This feeling is a craving. It's the last echo of an old habit. It falls whether I drink or not. Alcohol never gave me much. My reasons are on my screen. My body is healing every day. If someone offers me a drink, I say my line. I am free." |
| N4.3 | Minor | Main tab 3.3 and 4.2 headings | "What scares me most" and "What I will buy instead" do not match the Full scripts titles. | "3.3 Write-in: What worries me most" and "4.2 Write-in: What I will do with this money". |
| N4.4 | Minor | Main tab, Safety first | Two sentences in a row start with "So the app". | "...so the app tells users to watch for them for 7 days. The app also checks every user on Day 0 and sends high-risk users to a doctor." |
| N4.5 | Minor | Main tab, Always on screen: "Emergency link (in SOS and Profile)" | Full scripts puts "I feel unwell" in SOS, Tools and Profile. | "Emergency link ('I feel unwell', in SOS, Tools and Profile)." |
| N4.6 | Minor | Main tab 2.1 Myth 4 | "Newer research says no amount of alcohol is safe." Full scripts cites WHO. | "False. The World Health Organization says no amount of alcohol is safe for health." |
| N4.7 | Minor | Full scripts 6.1 scene 7 (17 s), 7.3 scene 11 and no-drink scene 11 (14 s) | Counted breathing alone takes 15 seconds (5 in, 5 hold, 5 out), plus the lead-in lines and a pause. The scene times and video totals are too short. | 6.1 scene 7: 24 s, total "about 192 seconds (3 min 12 s)". 7.3 scene 11: 22 s, total "about 244 seconds (4 min 4 s)". No-drink scene 11: 22 s, total "about 176 seconds (2 min 56 s)". |
| N4.8 | Minor | Main tab 0.4a quote and 7.7 bullet | The main tab leaves out the Full scripts lines "watch for danger signs in your first week" (0.4a) and "Go to every check-up they booked for you" (7.7). | Copy both lines from Full scripts into the main tab. |

## 5. Style rules

Full scripts and main tab: clean (no em dashes, no semicolons, no banned words).

| # | Severity | Location | Problem | Exact fix |
|---|---|---|---|---|
| N5.1 | Minor | Design, CoachChat board, coach bubble | "We could book a short call." | "Shall we book a short call?" |

## 6. Quality

| # | Severity | Location | Problem | Exact fix |
|---|---|---|---|---|
| N6.1 | Minor | Full scripts 0.4a | "Do one lesson a day. Even so, watch for danger signs..." "Even so" does not follow from the line before. | "Do one lesson a day. After Day 7, watch for danger signs for one week. We show you what they are." |
| N6.2 | Minor | Full scripts, WhatsApp evening post 4 | "A good meal makes the evening easier to plan around." Flat after the hunger claim was removed. | "Tip: plan a proper meal for your old drinking time. A full plate and a busy hand help the evening pass." |

## 7. Design canvas (consistency with copy, safety, UX)

| # | Severity | Location (board) | Problem | Exact fix |
|---|---|---|---|---|
| D1 | Blocker | Badges | Milestone row still says "Hardest part done" (first review 3.3). | Rename to "Three days strong". Locked state: "In [N] days". |
| D2 | Blocker | Celebration | "In the next 3 days, if you shake badly..." (first review 3.4). Also old message, old share text, no privacy line, and no 7.7 screen after it. | Use Full scripts 7.6 word for word: "Badge earned: Free" / "You did it" / "You are a non-drinker. Your body starts to heal tonight." / "Alcohol-free for [hours] hours" / privacy line / share card "I reached a big goal today. Proud of myself." / button "Next". Move the safety text to a new 7.7 board using the Full scripts 7.7 copy. |
| D3 | Blocker | SeeDoctor | Plan step 1 says "Do Days 1 to 6 now. Keep drinking as normal." Step 3 has no "do not have the Day 7 drink on medicine" line (first review 3.1). The lock line is old. The pregnancy and medicine extra line is missing. "[NHS]" is not shown as a source link. | Replace the board copy with Full scripts 0.4b word for word. Step 1: "Do Days 1 to 6 now. Do not stop suddenly before you see a doctor." Step 3 ends: "If your doctor gives you medicine to help you stop, do not have the Day 7 drink. Do Day 7 without it." Lock line: "Day 7 stays closed until you tell us you have seen a doctor and have a plan." Add a second state that shows the Question 7 extra line at the top. |
| D4 | Major | SafetyCheck | 6 questions, counter "of 6", old Question 5 wording, no Question 7 (pregnancy and medicines). | Counter "{{num}} of 7". Intro: "Now 7 yes or no questions. They keep you safe..." (Full scripts 0.3). Question 5: "Have you ever had a fit (seizure) when you stopped drinking? Or seen or heard things that were not there?" Add Question 7: "Are you pregnant, or taking medicine for sleep, anxiety or strong pain?" |
| D5 | Major | Promise | "I do not need alcohol. I never did. I choose my health, my family and my future." Button "Save my promise". No optional line. | "I am a non-drinker from today. / I do not need alcohol to relax, to sleep or to have fun. / I choose my health, my people and my future." Add "Add your own line (optional)", placeholder 'For example: "I choose clear mornings with my kids."' Button: "Sign my promise". Intro: "Read your promise out loud. Then sign it with your finger." |
| D6 | Major | LastSip (Day 7 video) | "Notice the real taste. Bitter. Sharp. Is this what you were chasing?" tells the user what to feel (first review 3.14). The board shows "Step 3 of 7" and "5:00". There is no no-drink state. | Title: "The last sip · Scene 5 of 12". Heading "Hold it". Body: "Take one slow sip. Don't swallow yet. Hold it in your mouth. Notice the taste. Is it sweet? Bitter? Does it burn a little? There's no right answer. Only what you notice." Timer "1:40 / 4:00". Add a no-drink state: heading "Picture it", body from no-drink scene 2, timer "/ 3:00". |
| D7 | Major | HealingTimeline | Old cards: "Your brain has started to grow back... within 14 days" (Source: Study, 2013), "blood sugar is steadier", sources "UNSW" (first review 3.9). | Use the Full scripts timeline rows word for word. For the Day 12 state: Coming next "2 weeks: You are less dried out." In 2 days. Reached: "1 week: Your sleep is starting to settle." Source: NIAAA. "3 days: (new card text from N3.3)" Source: NHS. "1 day: Your first full day. Drink plenty of water and eat well today." Source: NHS. Small print: "For most people. Every body heals at its own pace." |
| D8 | Major | Progress | Health card says "Your brain has started to grow back". | "Latest win: Your sleep is starting to settle." / "Next win · In 2 days". Money label "about 1,080 AED" (Full scripts says show "about"). |
| D9 | Major | AppIcons, notification preview | "New health win: your brain is growing back. Tap to see." This is a removed claim, and it is not private. | Two previews. Private notifications on (default): "You have a new message." Off: "New health win on Day 14. Tap to see what your body did." |
| D10 | Major | CheckIn | No sleep question. The doc's 3-bad-nights rule depends on it. The heading "Day 12. How did today go?", the "Any cravings?" and "Did you drink?" labels, and "Open the after a slip script" all differ from the copy. No "I feel unwell" link. | Use Full scripts "Daily check-in": title "Daily check-in", intro "30 seconds. Four quick taps.", the 4 questions and options as written, the link "Shaking, sweating or confused? Tap here." and button "Done". Slip state button: "Next" (opens the Slip flow). |
| D11 | Major | Slip | One combined board. "45" is hard-coded. It carries the old note, has no "How much did you drink?" safety step, and has a short trigger list. | Rebuild as the 5 Slip screens in Full scripts (Thanks for telling us / How much? / What happened? / Your progress still counts / What would help now?). Use [total free days], not 45. The "A lot, on more than one day" state must show the doctor and emergency reply and its 3 buttons. |
| D12 | Major | WhatsAppGroup | The pinned rules are the old summary and end "Use the Emergency button in the app" (no such button). The consent text and tick label differ from the copy, and the "free to leave" line is missing. | Use Full scripts "WhatsApp groups" join screen and pinned rules word for word. Tick box: "I understand my phone number is visible, and I agree to the group rules." Buttons: "Join on WhatsApp / Use the in-app chat instead / Not now". |
| D13 | Major | CoachChat | Banner: "Your coach does not give medical advice. For medicines, talk to a doctor." It has no emergency line. | Banner: "Your coach is not a doctor. In an emergency, call [local emergency number]." Header line: "Usually replies within 12 hours". Input: "Type a message...". |
| D14 | Major | Main (Welcome) | Old v1 welcome: "Keep drinking as you normally do until Day 7. No pressure. No counting." Small print still says 18+. No age or data boards come before it. | Use Full scripts 0.1 word for word (title "Welcome to LastSip", line "You do not have to change your drinking before Day 7. No need to drink more, either. Keep it as it is.", small print "LastSip does not replace a doctor."). Add boards for 0.0a Age check and 0.0b Your data. |
| D15 | Major | Canvas, missing boards | No boards for the safety and setup screens: 7.0 Before you start, 7.7 Your first week: stay safe, the "I feel unwell" question screen, 0.4a, 0.6b emergency contact, Tools tab, Profile, Community. The canvas also shows no route from the Home SOS button to "I feel unwell". | Add one board each, using Full scripts copy and Appendices S, H, C and P below. 7.0 and 7.7 come first. |
| D16 | Minor | Emergency | "What to tell them" shows the old "Now I have severe shaking". The footer says "This app". The board hard-codes 998 with no note. | "Tell them: 'I stopped drinking alcohol on 16 December.' Then tell them which signs above you have." Footer: "LastSip does not replace a doctor." Label the board "Example: UAE (998)". Second button: "Call my emergency contact (Sara)". |
| D17 | Minor | MythQuiz | Myth 5 reply is the old "...it will feel different". Verdict is "This one is for you to test". | Verdict: "No right answer here. You test this one on Day 7." Reply: "Let's find out. On Day 7, you stop. This time, you'll know the truth about the trap." |
| D18 | Minor | MoneyCalc | Example "3 drinks a day at 30 AED each comes to 32,850 AED a year." and "The app counts every bit you save." | "Example: 3 drinks a day at 30 AED each adds up to 32,850 AED a year." and "LastSip counts every bit you save." |
| D19 | Minor | Sos | The script and the breathing circle run at the same time. The doc says script first, then breathing. "I feel unwell" jumps straight to Emergency and skips the "I feel unwell" question screen. | Follow Appendix S: the script plays first, then the breathing screen. Link "I feel unwell" to the question screen ("Are you shaking, sweating a lot, confused, or seeing or hearing things?"). |
| D20 | Minor | BookCall | "How long?", "Pick a day", "Pick a time", "Times are in your time zone (Dubai).", "Book my call" are not in the copy. | Add these to Full scripts "Book a call": "How long?" / "Pick a day" / "Pick a time" / "Times are in your time zone ([time zone])." Make the button "Book this time" in both. |
| D21 | Minor | HomeCoach | Inline "How are you today?" with Great / OK / Hard is not in the copy, and it hides the other 3 check-in questions. | Use Appendix H "Check-in card": "Daily check-in. 30 seconds." Button "Start". |

---

# Appendices: copy for the screens still missing

All copy: sentences of 20 words or fewer, no em dashes, no semicolons, no banned words.

## Appendix S: SOS screen

Screen type: Script player (opens from the red SOS button on Home)

**Header label:** SOS
**Title:** Your craving script
**Player line:** Your voice · [time left] (or "App voice · [time left]")
**Pause button label (accessibility):** Pause script
**Button, always at the bottom:** I feel unwell (opens the "I feel unwell" question screen)

Order: the script plays first. When it ends, show:

**Question:** How do you feel now?
**Buttons:** Better / Still strong

- After "Better": "Well done. You rode that wave." Button: Close
- After "Still strong": "Let's breathe together." Then 6.2 5-5-5 breathing.

After the breathing, if the user taps "Still strong" again:

**Title:** Talk to someone now
**Body:** Cravings pass faster when you say them out loud.
**Buttons:** Text my buddy / Message my coach / Call [contact name]
(Hide any button whose person is not set.)

## Appendix H: Home tab and lesson list

### Home, Days 0 to 7

- **Header:** Day [current day] of 7
- **Date line:** [weekday], [date]
- **Progress strip label:** [days done]/7
- **Today card:** [day title] / [day line] / "[steps] steps · about [minutes] min"
- **Button:** "Start Day [N]". If started: "Keep going". If locked: "Day [N] opens in [hours] h [minutes] min"
- **Reasons strip:** "You stop for [reason 1] and [reason 2]" (hide when empty)
- **SOS button:** SOS
- **Tab bar:** Home / Progress / Community / Tools / Profile

| Day | Day title | Day line |
|---|---|---|
| 0 | Getting started | A few questions to keep you safe. |
| 1 | Why do I drink? | See how the trap works. |
| 2 | Myths about alcohol | Five beliefs. Which ones are true? |
| 3 | What alcohol does to your body | See what alcohol does inside you, and what heals. |
| 4 | Money and time | What does alcohol cost you each year? |
| 5 | Saying no | Easy ways to say no to a drink. |
| 6 | Cravings and sleep | Set up your tools for after Day 7. |
| 7 | The last sip | Your last drink, and your first day free. |

### Lesson list

- **Progress line:** [done] of [total] done
- **Step type labels:** Video / Read card / Quiz / Write-in / Fact cards / Day complete
- **Step meta:** "[type] · [minutes] min"
- **State labels:** Done / Up next / Locked

### Home, after Day 7

- **Header:** Day [day X] free
- **Check-in card:** "Daily check-in. 30 seconds." Button: Start. After it is done: "Checked in today. See you tomorrow."
- **Coach card:** as in Full scripts "Coach card on Home"
- **Evening card (shown 2 hours before [usual drinking time]):** "Evening is coming. Got a drink you like ready in the fridge? Your script is one tap away."
- **Health card:** "Next health win in [N] days." Button: See all

## Appendix C: Community tab

**Title:** Community
**Section tabs:** Stories / My buddy / Groups

### Stories

- **Heading:** Stories from people who stopped
- **Line:** Our team checks every story before it goes up.
- **Story card meta:** [first name or initial] · [days] days free
- **Button on a story:** This helped me ([count])
- **Link:** Report this story
- **Report reply:** "Thanks. Our team will look at it today."
- **Empty state:** "No stories yet. Check back soon."

### My buddy

- **No buddy, title:** Find a buddy
- **Body:** A buddy is someone at the same stage as you. You chat in LastSip. Nobody sees your phone number.
- **Button:** Find me a buddy
- **While searching:** "Looking for someone at your stage. We'll let you know."
- **Matched:** "Meet [buddy name]. They're on Day [buddy day]. Say hi."
- **Chat input placeholder:** Type a message...
- **Chat banner:** Your buddy is not a doctor. In an emergency, call [local emergency number].
- **Menu items:** Report / Leave buddy chat
- **Leave confirm:** "Leave this buddy chat? We'll find you a new buddy if you want one." Buttons: Leave / Stay
- **Push when matched:** "You have a new buddy. Say hi."

### Groups

- **Row:** Join a group (opens the "Join a group" screen in Full scripts)
- **In-app group header:** [group name] · [member count] members
- **Link at the top:** Group rules (opens the pinned rules)
- **Mentor tag on messages:** Mentor

## Appendix P: Profile tab

**Title:** Profile

| Row | Line or value | Action |
|---|---|---|
| Your first name | [first name], or "Add your first name. Your coach uses it." | Edit |
| My reasons | [reason 1] | Edit |
| My numbers | Drinks, price and times from Day 0 | Edit |
| Reminders | Morning script [time] / Before drinking time [time] / Night script [time] / Daily check-in | On / Off for each |
| Private notifications | Your lock screen shows "You have a new message" only. | On (default) / Off |
| Voice | App voice (female) / App voice (male) / My voice | Choose |
| Emergency contact | [contact name], or "Add an emergency contact" | Edit |
| Find a clinic near me | Help to stop safely | Open |
| I feel unwell | Shaking, sweating or confused? Tap here. | Open |
| Privacy policy | | Open |
| Delete my data | Removes everything you told us. | Open |

**Delete confirm:**
- Title: Delete everything?
- Body: This removes your answers, reasons, recordings and progress. There is no way to undo this.
- Buttons: Delete everything / Keep my data
- After deleting: "Done. Your data is deleted."

**Footer:** LastSip does not replace a doctor.

### Clinic and helpline list

- **Title:** Get help to stop safely
- **Top line:** Here are places near you that help people stop drinking safely. Many helplines are free to call.
- **Row:** [name] · [Clinic or Helpline] · [distance or "Phone"]
- **Row buttons:** Call / Directions
- **Empty state:** "We don't have a list for your area yet. Please call your own doctor, or [local emergency number] in an emergency."

Add "[time left]", "[current day]", "[days done]", "[steps]", "[minutes]", "[buddy day]", "[group name]", "[member count]", "[count]" and "[time zone]" to the placeholder table.
