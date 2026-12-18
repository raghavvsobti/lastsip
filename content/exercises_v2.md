# LastSip: daily exercises (word for word)

This file adds one "Daily exercise" to each day from Day 0 to Day 7, a daily drink diary for Days 1 to 7, a "today in real life" task for each day, and 8 ongoing exercises for weeks 2 to 12. It builds on the copy in "LastSip: full scripts" (version 3, content/full_scripts_v3.md). It does not repeat anything already there. Version 2 of this file applies drafts A to F of the 5-viewpoint review (see content/CHANGES_v3.md).

## Notes for the team

- **Same rules as the main file.** Text in square brackets with a source name, like [Gollwitzer 1999], is for the medical advisor and is never read aloud. Text in square brackets without a source name is personal data the app fills in. It shows on screen only.
- **No spoken placeholders.** Every voice line in this file is the same for every user. Personal data appears in on-screen text only.
- **New placeholders** are listed in "exercises_integration_v2.md". Empty-state rules are there too.
- **Time.** Each exercise takes 10 minutes or less. The time budget for each whole day is in the table below. No day goes over 35 minutes.
- **Users on the `withdrawal` route** (see a doctor first, Body A) get extra lines in some exercises. They are marked "Extra line for users sent to 0.4b". In version 3 these lines show for the `withdrawal` route only, never for `medicine`, `check` or `safe`, and never for `already_stopped`. The rule for them stays the same all week: keep drinking as you do now, and do not cut down sharply before your doctor has a plan.
- **Baby flags and `already_stopped`.** Safety S7 sets one of six baby flags (`pregnant_stop_now`, `pregnant_dependent`, `trying_stop_now`, `trying_dependent`, `bf_stop_now`, `bf_dependent`). `_dependent` = the user is on the `withdrawal` route (including D.5 and the slip rule). For them, every "keep drinking as you do now", "carry on as you normally would", "have your drink", "do not stop suddenly" and "no need to stop yet" line is replaced by the flag's replacement line (see "Baby flags" under screen 0.4b in full_scripts_v3.md). For `pregnant_stop_now`: "You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife." For `pregnant_dependent`: "You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two." Lines marked "Line for users with the pregnancy flag" apply to all six baby flags plus `already_stopped`, with each flag's own replacement line. Lines with the words "You're pregnant" or "your baby" show for `pregnant_*` (and "your baby" also `bf_*`), never `trying_*`. `already_stopped` users who are not on `withdrawal` see "You've already stopped. Keep going. Today's lesson helps you stay stopped." Day 7 always uses the no-drink version for all of them.
- **Sources.** Every health fact needs a source: WHO (including IARC), NHS, NICE, NIH (including NIAAA and NIDA), CDC, a national clinical guideline (ASAM, AASM, SAMHSA), or a peer-reviewed study or standard clinical textbook.
- **Ratings.** Every slider runs from 0 to 10, with labels at both ends. The number shows above the thumb as the user moves it.
- **Skips.** Every text field is optional unless marked "required". The user is always free to tap "Skip" on an exercise. A skipped exercise shows on the lesson list as "Skipped. Do it later." and stays open until Day 7 ends.

**Time budget per day (minutes, rounded up)**

| Day | Lesson screens already in the app | Drink diary and yesterday's task | New exercise | Doctor card | Total |
|:--|:--|:--|:--|:--|:--|
| 0 | 18 | 0 | 2 | 0 | 20 |
| 1 | 8 | 2 | 8 | 0 | 18 |
| 2 | 9 | 2 | 7 | 0 | 18 |
| 3 | 11 | 2 | 8 | 0 | 21 |
| 4 | 9 | 2 | 6 | 0 | 17 |
| 5 | 9 | 2 | 8 | 0 | 19 |
| 6 | 13 | 2 | 8 | 0 | 23 |
| 7 | 20 | 2 | 7 | 1 | 30 |

# Daily exercises

## The daily drink diary (Days 1 to 7)

**Name:** Since last time

**Clinical basis:** Writing down each drink is one of the simplest tools that helps people see their pattern and change it [NIAAA Rethinking Drinking]. Logging mood before and after tests the beliefs from Day 2 against real life [Beck et al. 1993].

**Goal:** a short, honest record of drinking from Day 0 to Day 7. It shows the user their own pattern, and it lets the app spot a safety problem early.

**Time:** about 1 minute.

**Where it sits:** the first screens of Days 1 to 7, before the first lesson screen. Also on Home, Days 0 to 7, as a card: "Log last night. 1 minute." with the button "Log now". On Day 1, the two "Before we start Day 1" screens (0.5d and 0.5e) come first. Not shown on a redo of Day 6 or Day 7 after a slip. The daily check-in covers drinking on those days. From Day 4, D.3 shows only the time picker. The "where" and "who" rows are prefilled from the most common answers so far and stay editable.

### D.1 Did you drink?

Screen type: Quiz (one question)

**Title:** Since last time

**Body:** A quick, honest log. Only you see it.

**Question:** Did you have any alcohol since your last lesson?

**Options:** Yes / No

**Reply if "No":** "Thanks for logging. A day without alcohol is fine. Keep things as they are this week. No need to drink more, and no need to stop yet."

**Reply if "No", for `pregnant_stop_now`:** "Thanks for logging. A day without alcohol is the safest choice right now. Keep it going."

**Reply if "No", for `pregnant_dependent`:** "Thanks for logging. Please see your doctor or midwife in the next day or two. They help you stop safely."

**Extra line for users sent to 0.4b, after "No":** "If you usually drink every day and went without today, watch for shaking or sweating. If they come, tap SOS, then 'I feel unwell'."

**Button after "No":** Next (goes to the "yesterday's task" check-in)

### D.2 What did you drink?

Screen type: Multi-select chips plus a number stepper

**Title:** What did you drink?

**Chips (tick all that fit):** Beer / Wine / Spirits / Cider / Cocktails or mixed drinks / Other

**Stepper label:** How many drinks in all?

**Helper text:** Count in drinks, not glasses. A pint is about 2. Tap the picture to check.

**Picture text:** the drink picture "What counts as one drink?" (screen 0.2 in full_scripts_v3.md), word for word.

**Stepper range:** 0.5 to 30, in steps of a half. A "More than 30" option sits under the stepper.

**Button:** Next

### D.3 When and where?

Screen type: Time picker plus two rows of chips

**Title:** When and where?

**Time picker label:** What time did you have your first drink?

**Chips, row 1 label:** Where were you?

**Chips, row 1:** Home / A friend's home / Bar or restaurant / Work event / Outside / Other

**Chips, row 2 label:** Who were you with?

**Chips, row 2:** On my own / Partner / Friends / Family / People from work / Other

**Button:** Next

### D.4 How did you feel?

Screen type: Two sliders plus chips

**Title:** How did you feel?

**Slider 1 label:** Before your first drink

**Slider 1 ends:** 0 = awful / 10 = great

**Slider 2 label:** This morning, when you woke up

**Slider 2 ends:** 0 = awful / 10 = great

**Chips label:** Anything else this morning? Tick all that fit.

**Chips:** Slept badly / Felt anxious / Headache / Hands shook / Had a drink in the morning / None of these

**Button:** Save

**Reply after saving (the first match wins):**

- "Hands shook" or "Had a drink in the morning" is ticked: show screen D.5 (safety check).
- 10 or more drinks logged on 2 or more days in the last 7 days: show screen D.5.
- 10 or more drinks logged on one day, and 0.2 Question 1 is "4 or more times a week": show screen D.5.
- 10 or more drinks logged on one day, and none of the above: show screen D.5b (a big night).
- The drinks logged since Day 0 are more than one and a half times the user's normal week from screen 0.6, by Day 4 or later: show screen D.6 (drinking more before Day 7).
- Slider 2 is 2 or lower on two logs in a row: show screen D.7 (how is your mood?).
- Slider 2 is lower than slider 1: "Saved. You felt [slider 1] before and [slider 2] this morning. Keep an eye on that gap. We come back to it."
- All other answers: "Saved. Thanks for being honest. That's the hardest part of any log."

**Dev note:** never show a total, chart or comparison that ranks the user against other people.

### D.5 Safety check

Screen type: Read card with buttons

**Title:** Let's check you're safe

**Body:**

Thank you for logging this. Shaky hands, a morning drink, or 10 or more drinks in a day when you drink most days are signs. They tell us your body has got used to alcohol.

For you, stopping all at once without a doctor is not safe. Don't stop or cut down sharply on your own. Please see a doctor in the next few days.

Danger signs: bad shaking, confusion, seeing things, walking unsteadily, or being sick again and again. If any come, tap SOS, then "I feel unwell".

**Buttons:** Show my doctor summary / Find a clinic near me / I've talked to a doctor / Remind me tomorrow

**Link:** Hard to get a doctor? (opens 0.4b-help)

**Body for baby flags (replaces the second and third paragraphs):** Please call your doctor or midwife today. Don't wait. If you are still drinking, don't stop on your own. Ask them how to stop safely. If you have already stopped and have shaking, sweating, confusion or see things, tap SOS, then "I feel unwell" now.

**Buttons for baby flags:** Show my doctor summary / Find a clinic near me / I've talked to a doctor / Remind me in 3 hours

**Dev note:** this screen moves the user to the `withdrawal` route (Day 7 lock, 0.4b-plan, doctor reminder pushes, extra lines). It shows once. From then on, the user sees the 0.4b extra lines instead. "I've talked to a doctor" opens 0.4b-plan.

**Reply after "Remind me tomorrow":** "Okay. We'll ask again tomorrow. Days 1 to 6 stay open for you."

**Reply after 'Remind me in 3 hours':** 'Okay. We'll ask again in 3 hours. Please don't wait for us.'

### D.5b A big night

Screen type: Read card

**Title:** A big night

**Body:**

Thanks for logging this. 10 or more drinks in one go is a lot for one body. It raises the risk of accidents, blackouts and alcohol poisoning [CDC].

Drink water, eat, and rest today. Shaking, sweating or confused? Tap SOS, then "I feel unwell".

Big nights before a quit day are common. They feel like a last chance. They make Day 7 no easier.

**Button:** Got it

**Dev note:** D.5b changes no route. It shows at most once a week.

### D.6 Drinking more before Day 7

Screen type: Read card with buttons

**Title:** A quick word about this week

**Body:**

Your log shows more drinks than your normal week. Lots of people do this before a quit day. It feels like a last chance.

Drinking more this week makes Day 7 harder on your body. It raises the risk of shakes and sweats when you stop.

Please go back to your normal amount, slowly, over the next days. Don't stop sharply.

If you've had 10 or more drinks a day for several days, please see a doctor before Day 7.

**Third paragraph for `safe` and `check` users who have not seen D.5 (replaces "Please go back to your normal amount..."):** Keep to your normal amount until Day 7. A last big week adds nothing.

**Buttons:** Find a clinic near me / Got it

**Dev note:** the current third paragraph shows for the `withdrawal` route only. 0.4b-plan option 3 (cut down first) hides D.6.

**Body for users with the pregnancy flag (replaces the third paragraph):** For `pregnant_stop_now`: You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife. If you're pregnant now, please tell them how much you are drinking this week. For `pregnant_dependent`: You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two. If you're pregnant now, please tell them how much you are drinking this week.

### D.7 How is your mood?

Screen type: Quiz (one question) with buttons

**Title:** How is your mood?

**Body:** You've woken up feeling low two days in a row. Thank you for being honest about it. We'd like to check in.

**Question:** In the last two weeks, have you had thoughts that you'd be better off dead, or of hurting yourself?

**Options:** Yes / No / I'd rather not say

**Reply if "Yes":** opens the "You're not alone" crisis card (see "When to see a doctor").

**Reply if "No":** "Thanks for telling us. Low mornings are common when drinking is part of the week. Mood often lifts in the first weeks after stopping. If low mood stays for more than 2 weeks, please talk to a doctor."

**Reply if "I'd rather not say":** "That's okay. If dark thoughts come, help is here any time." Button: See where to get help (opens the crisis card).

**Button:** Next

## Yesterday's task check-in (Days 1 to 7, and the first check-in on Day 8)

Screen type: Quiz (one question), after the drink diary

**Title:** Yesterday's task

**Body:** [yesterday's task title]

**Question:** Did you do it?

**Options:** Yes / Partly / Not yet

**Button:** Next

Each day below gives the exact replies for "Yes", "Partly" and "Not yet". After "Not yet", every day shows the same two buttons: "Do it today" (adds the task to today's card on Home) and "Skip it". Neither one blocks the lesson.

## Day 0: How ready am I?

**Name:** How ready am I?

**Clinical basis:** The "importance" and "confidence" rulers from motivational interviewing help people hear their own reasons in their own words [Miller and Rollnick 2013] [SAMHSA TIP 35].

**Goal:** the user rates how much stopping matters and how sure they feel, then says why in their own words. The app learns what would raise their confidence.

**Time:** 2 minutes (rulers 1 minute, drink diary set-up 1 minute).

**Where it sits:** screens 0.5b and 0.5c come after screen 0.5 (Your why) and before 0.6 (Your numbers). The drink diary set-up comes after 0.6b and before 0.7. Screens 0.5d and 0.5e (confidence) move to the start of Day 1, under "Before we start Day 1". The doctor card is not part of Day 0. It stays in Profile, on Day 7 and in the mood-card and ongoing rules.

### 0.5b How much does this matter?

Screen type: Slider (0 to 10)

**Title:** How much does this matter to you?

**Body:** No right or wrong number. Move the slider to the spot that feels true today.

**Slider label:** How important is it for you to stop drinking?

**Slider label for `already_stopped`:** How important is it for you to stay stopped?

**Slider ends:** 0 = not important / 10 = the most important thing in my life

**Button:** Next

### 0.5c Why that number?

Screen type: Short text field

**Title:** You picked [importance]

**Question (importance 1 to 10):** Why [importance], and not a lower number?

**Question (importance 0):** That's honest. What would have to change for it to be a 1?

**Helper text:** A few words is enough. This is your reason, in your voice.

**Placeholder:** Because...

**Buttons:** Next / Skip

### 0.6c Your drink diary

Screen type: Read card with a switch

**Title:** Your drink diary

**Body:**

From tonight until Day 7, keep a simple log. It takes 1 minute. You log at the start of each lesson, or from the card on Home.

You log what you drank, how many, when, where, and how you felt before and the next morning.

You don't need to change anything. Only notice. Most people learn something about themselves in the first 3 days.

**Switch label:** Remind me to log each morning at [wake-up time]

**Switch default:** On

**Button:** Start my diary

**Reply after tap:** "Your diary is ready. Your first log is tomorrow."

### Today in real life (shown on screen 0.7, above the message)

**Task title:** Count tonight

**Task text:** If you drink tonight, count each drink as you have it. Notice the time of the first one. Tomorrow, you log it in 1 minute.

**Task text for users with the pregnancy flag (replaces the task text above):** Tonight, notice each time you want a drink. Tomorrow, you log it in 1 minute.

**Extra line for users sent to 0.4b:** Keep drinking as you do now. Counting is all we ask.

**Line for users with the pregnancy flag (replaces the line above):** For `pregnant_stop_now`: You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife. For `pregnant_dependent`: You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two.

### Check-in on Day 1 (after the drink diary)

**Task shown:** Count tonight

- **Reply if "Yes":** "Nice work. Counting is a skill. You've started."
- **Reply if "Partly":** "Partly is a good start. Most people lose count after a few. Try putting a mark on your phone or a note each time."
- **Reply if "Not yet":** "No problem. Try it tonight. Count each drink as you have it."
- **Reply if "Not yet", for users with the pregnancy flag:** "No problem. Try it tonight. Notice each urge."

**What the app saves:** importance (0 to 10), the importance reason (text), confidence (0 to 10), the "what would help" chips, the diary reminder switch.

**Where it comes back:**

- Day 7, screen 7.2b: "On Day 0, you said this matters to you because: [importance reason]."
- The confidence chips set which tip shows on each day-complete screen (see the integration file).
- Ongoing exercise 8 (Look back) asks both rulers again in weeks 4, 8 and 12 and shows the change.

## Day 1: My trigger map

**Name:** My trigger map

**Clinical basis:** Relapse prevention starts by finding a person's high-risk situations: the places, people, feelings and times linked to drinking [Marlatt and Gordon 1985] [Monti et al. 2002].

**Goal:** turn the ticked triggers from screen 1.2 into a ranked map. Rate how strong each one is. Find the top 3.

**Time:** 8 minutes (Before we start Day 1, 2 minutes. Exercise 5 minutes. Task card 1 minute).

**Where it sits:** after screen 1.3 (The craving is a liar), before 1.4 (Day 1 complete). The two "Before we start Day 1" screens come first on Day 1, before the drink diary.

### Before we start Day 1

Screen type: two screens (slider, then chips). They come first on Day 1, before the drink diary. They were part of Day 0. Field names stay the same.

**Top line on the first screen:** Before we start Day 1

#### 0.5d How sure do you feel?

Screen type: Slider (0 to 10)

**Title:** How sure do you feel?

**Slider label:** If you decide to stop, how sure are you that you'll do it?

**Slider ends:** 0 = not sure at all / 10 = completely sure

**Button:** Next

#### 0.5e What would help?

Screen type: Multi-select chips

**Title:** What would move it up by one point?

**Body:** Tick anything that would help you feel more sure.

**Chips:**

- Knowing what to do when a craving hits
- A plan for evenings
- Someone on my side
- Better sleep
- Knowing how to say no
- Help from a doctor
- Fewer drinks in the house
- Other (text box: "Write your own")

**Button:** Save

**Reply after saving:** "Thanks. Every item you ticked is part of this week. We'll point them out as we go."

**Reply after saving, when "Help from a doctor" is ticked:** "Thanks. Every item you ticked is part of this week. You ticked 'Help from a doctor'. That's a good instinct. Tap 'Find a clinic near me' in Profile any time. A doctor is able to help with cravings and sleep, and to make stopping safer."

**Safety note for the team:** never push a low importance score. A user who rates 0 to 2 still goes on. The app does not argue with them. The Day 7 screen 7.2b (below) shows their own words, not the number alone.


### 1.3b How strong is each one?

Screen type: Slider list (one slider per trigger ticked on screen 1.2)

**Title:** How strong is each one?

**Body:** On screen 1.2, you ticked your triggers. For each one, how strong is the pull to drink?

**Row label:** [trigger]

**Slider ends:** 0 = no pull / 10 = the strongest pull

**Button:** Next

**Dev note:** if the user ticked no triggers on 1.2, show the 1.2 options here as chips first, with the line "Tick at least one. Your best guess is fine."

### 1.3c Put them in order

Screen type: Drag-to-rank

**Title:** Put them in order

**Body:** Drag the strongest to the top. We start with your sliders. Move them if the order feels wrong.

**Helper text:** Hold and drag.

**Button:** This is my order

### 1.3d The details

Screen type: Chips, one screen for each of the top 3 triggers

**Title:** [trigger]

**Chips, row 1 label:** When does it happen most?

**Chips, row 1:** Weekday evenings / Weekend afternoons / Weekend evenings / Late at night / After a hard day / Payday / Other

**Chips, row 2 label:** What do you feel right before?

**Chips, row 2:** Tired / Stressed / Bored / Lonely / Happy / Angry / Restless / Other

**Chips, row 3 label:** What usually happens next?

**Chips, row 3:** I pour a drink at home / I go to the shop / I meet people for a drink / Someone offers me one / Other

**Button:** Next

### 1.3e Your trigger map

Screen type: Read card (summary)

**Title:** Your trigger map

**Body:**

Your top 3:

1. [trigger 1] · [strength 1]/10 · [when 1] · [feeling 1]
2. [trigger 2] · [strength 2]/10 · [when 2] · [feeling 2]
3. [trigger 3] · [strength 3]/10 · [when 3] · [feeling 3]

This is your map. On Day 5, you make a plan for each one. After Day 7, LastSip uses it to send help at the right time.

**Button:** Save my map

**Reply after saving:** "Saved. You now know your three biggest hooks. Most people never look this closely."

### Today in real life (shown on screen 1.4, under the message)

**Task title:** The 10-minute wait

**Task text:** Today, the first time you want a drink, rate the urge from 0 to 10. Then wait 10 minutes. Make a cup of tea or step outside. Then rate it again. After that, have your drink if you want it.

**Task text for users with the pregnancy flag (replaces the whole task text above):** Today, the first time you want a drink, rate the urge from 0 to 10. Then wait 10 minutes. Make a cup of tea or step outside. Then rate it again. Notice what happened to the urge. For `pregnant_dependent`, add the pregnancy line under it.

**Button on the task card:** Start a 10-minute timer

**Timer screen:** Screen type: Timer. Title: "The 10-minute wait". Slider before: "How strong is the urge now?" (0 = none / 10 = the strongest). Timer: 10:00 counting down. Line under the timer: "Notice it. Don't fight it. Watch what it does." At 0:00, slider after: "How strong is it now?" Reply: "The urge went from [before] to [after]. Whatever happened, you watched it. That's the skill for Day 6."

**Extra line for users sent to 0.4b:** This is a short wait, not a cut-down. After 10 minutes, drink as you normally do.

**Line for users with the pregnancy flag (replaces the line above):** For `pregnant_stop_now`: You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife. For `pregnant_dependent`: You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two.

**Safety note for the team:** the 10-minute wait is a delay only. It never asks the user to skip or reduce a drink. Users with shakes or sweats when they wait should tap SOS, then "I feel unwell".

### Check-in on Day 2

**Task shown:** The 10-minute wait

- **Reply if "Yes":** "Well done. You watched an urge for 10 minutes. Did it change? Most people find it dips, then comes back weaker. Day 6 builds on this."
- **Reply if "Partly":** "Good effort. Even 3 minutes counts. You saw that an urge is something you're able to watch, not only obey."
- **Reply if "Not yet":** "No problem. Try it today. Tap the timer on Home when the first urge comes."

**What the app saves:** strength for each trigger (0 to 10), the ranked order, the "when", "feeling" and "what next" chips for the top 3, and the 10-minute wait results (urge before, urge after, date).

**Where it comes back:**

- Day 5, screen 5.3b: one if-then plan for each top-3 trigger.
- Day 6, screen 6.3b: the first free evening plan starts at the time of trigger 1.
- Day 6 video, scene 4, and ongoing exercise 1 (urge surfing): the app shows the user's own 10-minute wait result on screen: "Your urge went from [before] to [after] in 10 minutes."
- SOS screen: the top trigger shows as a small line above the player: "Your top trigger: [trigger 1]."
- Push "Before trigger time": the time of the top trigger, when set, replaces the usual drinking time from screen 0.6.
- Slip flow, screen 3: new triggers ticked there are added to the map.

## Day 2: My next-morning test

**Name:** My next-morning test

**Clinical basis:** A behavioural test checks a belief against what happens, not against what we expect [Beck et al. 1993]. Looking at what the user gains by stopping builds their own case for change [Miller and Rollnick 2013].

**Goal:** the user picks the belief from Day 2 that feels most true to them, makes a prediction, and checks it with their own data tonight and tomorrow morning.

**Time:** 7 minutes (exercise 6 minutes, task card 1 minute).

**Where it sits:** after screen 2.2 (Video: What alcohol gives you), before 2.3 (Day 2 complete).

### 2.2b Which one still feels true?

Screen type: Single-select cards

**Title:** Which one still feels true?

**Body:** The facts are one thing. Your gut is another. Which of these still feels true for you, even a little?

**Options:**

- Alcohol helps me relax.
- Alcohol helps me sleep.
- Alcohol makes me fun.
- Alcohol helps me cope with stress.
- Alcohol helps me feel less lonely.
- None of these

**Button:** Next

**Reply if "None of these":** "Great. Then let's test the one most people hold on to: 'Alcohol helps me relax.'" (The app picks "Alcohol helps me relax.")

### 2.2c Your prediction

Screen type: Two sliders

**Title:** Make a prediction

**Body:** Let's test "[belief]" like a scientist. First, guess.

**For all six baby flags and `already_stopped`:** skip this screen and the next-morning test below. Show only a one-slider screen titled "Mood tomorrow morning" (0 = awful / 10 = great) at the top of tomorrow's diary. It saves to `beliefTest.moodTomorrow`. Do not send the "One hour in" push.

**Slider 1 label:** If you drink tonight, how [belief word] will you feel one hour after your first drink?

**Slider 2 label:** How [belief word] will you feel tomorrow morning?

**Slider ends:** 0 = not at all / 10 = completely

**Dev note:** [belief word] is "relaxed" for relax, "rested" for sleep, "fun" for fun, "calm" for stress, "connected" for lonely.

**Button:** Save my prediction

### 2.2d What stopping gives me

Screen type: Multi-select chips, then a weight for each ticked chip, then a short text field

**Title:** What stopping gives you

**Body:** Now add your own things to the scale. What would stopping give you back? Tick every one you care about.

**Chips:**

- Clear mornings
- Better sleep
- More money
- More patience with the people I love
- Feeling proud of myself
- A healthier body
- More time
- Being fully there for my family
- Less worry about what I said or did
- Other (text box: "Write your own")

**Second step title:** How much does each one matter?

**Second step body:** Give each one a weight.

**Weight options (for each ticked chip):** A little / A lot / More than anything

**Scale picture on this step:** Left pan, fixed: "A short buzz", "An hour or two of calm", "A pause". Right pan: the user's ticked chips, each drawn bigger for a bigger weight. The scale tips to match.

**Text field label:** Which one matters most, and why?

**Placeholder:** The one I care about most is...

**Button:** Save

**Reply after saving:** "Saved. This is your side of the scale, in your own words. You see it again on Day 6."

**Dev note:** save weights as `gains.weights` ({chip id: 1, 2 or 3}). `gains.top` = the text answer, else the chip with the highest weight, else the first ticked. The left pan never changes and is never editable. Same for every route and every flag.

### 2.2e What worries you about stopping?

Screen type: Multi-select chips

**Title:** What worries you about stopping?

**Body:** It's normal to have worries. Naming them now means we plan for them later.

**Chips:**

- Cravings
- Sleep
- Stress with no way to switch off
- Feeling left out with friends
- Being bored
- What people will think
- Feeling low or anxious
- Not knowing what to do in the evenings
- None right now
- Other (text box: "Write your own")

**Button:** Save my worries

**Reply after saving:** "Thank you. Each worry has a tool. You get them on Days 5 and 6."

**Safety note for the team:** if "Feeling low or anxious" is ticked, show the doctor card line "Low mood or worry that lasts more than 2 weeks is worth talking to a doctor about" on screen 2.3, under the message.

### Today in real life (shown on screen 2.3, under the message)

**Task title:** The next-morning test

**For all six baby flags and `already_stopped`:** this task is not shown. See "Mood tomorrow morning" above. For `bf_stop_now`, the replacement line shows in its place: "You're breastfeeding, so the safest choice is no alcohol. If you do drink, wait 2 to 3 hours for each drink before you feed." `[advisor]`

**Task text:** If you drink tonight, check in with yourself one hour after your first drink. How [belief word] do you feel? Tomorrow morning, check again. You log both numbers in your diary tomorrow.

**Button on the task card:** Remind me in the evening

**Task text when today is not a drinking day:** Your next drinking day is [next drink day]. If you drink then, check in with yourself one hour after your first drink. How [belief word] do you feel? The next morning, check again. You log both numbers in your diary.

**Button on the task card when today is not a drinking day:** Remind me on [next drink day]

**Dev note:** [next drink day] = the next ticked weekday from 0.6, today included only if the reminder time has not passed, shown as a weekday name. If no drinking day falls before `plan.day7Date`, the current task text shows unchanged. The reminder fires at [usual drinking time] plus 1 hour (on [next drink day] when today is not a drinking day). Push full text: "One hour in. How [belief word] do you feel, from 0 to 10?" Private text: "You have a new message." Tapping it opens a one-slider screen titled "One hour in" and saves the number.

### Check-in on Day 3

**For all six baby flags and `already_stopped`:** hide this check-in and the results screen below.

**Task shown:** The next-morning test

Screen type: Read card (results), shown after the yes, partly or not-yet question when data exists

**Results body:**

Your prediction: [prediction 1 hour] after one hour, [prediction morning] in the morning.

What happened: [actual 1 hour] after one hour, [actual morning] in the morning.

- **Reply if "Yes", when [actual morning] is lower than [actual 1 hour]:** "Thank you for testing it. Look at the morning number. The good feeling from the night before was gone by morning. That's the trap's bill."
- **Reply if "Yes", in every other case:** "Thank you for testing it. Your morning held up this time. Keep checking. One night is one test, and the pattern shows over a week."
- **Reply if "Partly":** "One number is still useful. Keep checking how you feel the morning after. It tells you more than any study."
- **Reply if "Not yet":** "No problem. Try it tonight. A morning check is enough."

**Reply when no drinking day has come yet:** "Your test is set for [next drink day]. We remind you in the evening."

**Reply if the user did not drink:** "You didn't drink, so there's nothing to test. That's fine. How did you feel this morning, compared to a morning after drinking?"

**What the app saves:** the chosen belief, the two predictions, the two actual numbers, the "stopping gives me" chips and the top one with its reason, the worry chips.

**Where it comes back:**

- Day 7, screen 7.3, scene 7: the on-screen text under "What has it given me?" shows "Your test: [actual 1 hour] after one hour. [actual morning] the next morning."
- Day 5, screen 5.3b: each worry gets a suggested plan.
- Day 6, screen 6.3b: "Not knowing what to do in the evenings" adds a tip to the evening plan.
- Ongoing exercise 3 (Thought check): the chosen belief is the first thought it offers to check.
- Progress tab, under the goal bar: "What you're getting back: [top gain]."

## Day 3: My body check and my people

**Name:** My body check and my people

**Clinical basis:** Rating sleep, mood and energy at the start gives a baseline the user later compares against. People with support from friends or family who back their change do better [Litt et al. 2007] [NICE CG115].

**Goal:** take a 5-point health snapshot, then choose one trusted person to tell about Day 7 and plan what to say.

**Time:** 8 minutes (body check 2 minutes, support circle 5 minutes, task card 1 minute).

**Where it sits:** after screen 3.3 (What worries me most), before 3.4 (Day 3 complete).

### 3.3b Your body today

Screen type: Five sliders on one screen

**Title:** Your body today

**Body:** A quick snapshot. In a few weeks, you do it again and see what changed.

| Slider label | 0 end | 10 end |
|:--|:--|:--|
| Sleep | Awful | Great |
| Energy | Empty | Full |
| Mood | Low | Bright |
| Worry | Calm | Constant worry |
| Focus | Foggy | Sharp |

**Button:** Save my snapshot

**Reply after saving:** "Saved. We'll ask again in week 4. Most people are surprised by the difference."

### 3.3c Who's on your side?

Screen type: Multi-select chips

**Title:** Who's on your side?

**Body:** People who stop with someone on their side do better. Who in your life would want this for you?

**Chips:** My partner / A parent / A brother or sister / A friend / My child (adult) / A colleague / My doctor / A faith leader / Someone else / Nobody comes to mind

**Button:** Next

**Reply if "Nobody comes to mind":** "That's honest, and it's more common than you think. Your LastSip buddy and coach are on your side. You get them after Day 0. Want to tell your coach instead?" Buttons: Message my coach / Next

### 3.3d Pick one person

Screen type: Short text field

**Title:** Pick one person

**Body:** From the people you ticked, choose one to tell before Day 7. Pick someone who will be kind, not someone who drinks with you a lot.

**Field label:** Their first name (only you see this)

**Button:** Next

### 3.3e What to say

Screen type: Single-select cards plus an edit box

**Title:** What to say to [support name]

**Body:** Pick a message, or write your own. You choose what to share.

**Options:**

- "I'm stopping drinking on [Day 7 date]. I'd love your support."
- "I've decided to stop drinking from [Day 7 date]. Would you check in on me that week?"
- "I'm doing a program to stop drinking. My last drink is on [Day 7 date]. Please don't offer me one after that."
- Write my own

**Edit box label:** Change it so it sounds like you

**Field label:** What would help most from them? (pick one)

**Options:** Check in on me / Don't offer me a drink / Do something fun with me / Be there if I call / Keep it private

**Button:** Save my message

**Reply after saving:** "Saved. Tell [support name] today, in person, by phone or by message. Copy the message below if it helps."

**Buttons:** Copy message / Done

**Dev note:** "Copy message" copies the text to the clipboard. The app never sends a message for the user and never asks for the person's phone number.

### Today in real life (shown on screen 3.4, under the message)

**Task title:** Tell one person

**Task text:** Tell [support name] that you're stopping on Day 7. Tell them one way they're able to help.

**Safety note for the team:** a user in a home where telling someone feels unsafe (for example, a controlling or violent partner) should not be pushed. The task card has a small link: "Don't feel safe telling anyone at home?" It opens: "That's okay. Your safety comes first. Tell your coach instead, or a friend outside your home. If you are in danger, call [local emergency number]."

### Check-in on Day 4

**Task shown:** Tell one person

- **Reply if "Yes":** "That took courage. Saying it out loud makes it real. [support name] is now part of your team."
- **Reply if "Partly":** "Good start. Hinting at it still counts. Try saying the full message before Day 7."
- **Reply if "Not yet":** "That's okay. It's a big step. You have until Day 7. Want to start with your coach?" Buttons: Message my coach / Do it today / Skip it

**What the app saves:** the five snapshot numbers with the date, the support chips, the support person's first name, the chosen message, the kind of help wanted.

**Where it comes back:**

- Ongoing exercise 8 (Look back) in weeks 4, 8 and 12: the same five sliders, with "Day 3: [old] · Now: [new]" for each.
- Day 7, screen 7.7b (24-hour plan): [support name] is offered as a person to contact tonight.
- SOS screen, "Talk to someone now": a button "Message [support name]" opens the phone's own messages app with no text filled in. Shown only if the user ticks "Add to my SOS screen" on 7.7b.

## Day 4: My alcohol-free home

**Name:** My alcohol-free home

**Clinical basis:** Changing the space around you lowers cues and makes the first weeks easier. This is called "stimulus control" in relapse prevention [Marlatt and Gordon 1985] [Monti et al. 2002].

**Goal:** map where alcohol is kept, at home and beyond. Pick one place to clear today. Plan the rest for Day 7.

**Time:** 6 minutes (exercise 5 minutes, task card 1 minute).

**Where it sits:** after screen 4.3 (Video: The lost mornings), before 4.4 (Day 4 complete).

### 4.3b Where is alcohol kept?

Screen type: Checklist

**Title:** Where is alcohol kept?

**Body:** Tick every place you keep alcohol, or buy it on the way home.

**Checklist:**

- Fridge
- Kitchen cupboard
- A drinks shelf or bar
- Bedroom
- Car
- Garage or shed
- Work desk or locker
- My bag
- The shop on my way home
- Other (text box: "Write your own")

**Button:** Next

### 4.3c Pick one place for today

Screen type: Single-select from the ticked places

**Title:** Pick one place to clear today

**Body:** Start small. Pick the easiest place on your list.

**Helper text:** Clear it by moving the alcohol to one other place, giving it away, or pouring it out. Don't drink it up to clear it.

**Button:** This one

**Reply if the user picks "The shop on my way home":** "Good pick. Today, plan a different route home, or one where you don't pass the shop. Write it down so you remember."

**Text field (shop only):** My new way home is...

### 4.3d What will go there instead?

Screen type: Multi-select chips

**Title:** What goes there instead?

**Body:** An empty spot invites the old habit back. Fill it with something you like.

**Chips:** Sparkling water / Alcohol-free beer or wine / Juice / Herbal tea / Fancy soft drinks / Kombucha / A snack I like / Other

**Helper text, under "Alcohol-free beer or wine":** If these remind you too much of drinking, pick something else.

**Button:** Add to my shopping list

**Reply after saving:** "Added. You'll find your list in the Tools tab under 'My shopping list'."

### Today in real life (shown on screen 4.4, under the message)

**Task title:** Clear one place

**Task text:** Today, clear alcohol from [place]. Move it, give it away, or pour it out. Then put one thing from your list there instead.

**Extra line for users sent to 0.4b:** This is about where alcohol is kept, not how much you drink. Move it to one other place. Don't pour it out yet. Keep drinking as you do now until your doctor has a plan.

**Line for users with the pregnancy flag (replaces the line above):** For `pregnant_stop_now`: You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife. For `pregnant_dependent`: You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two.

**Safety note for the team:** the copy never asks the user to drink less on Days 1 to 6. It never says "finish it" or "use it up". For people who drink every day, the main risk is a sharp drop. The 0.4b extra line is required.

### Check-in on Day 5

**Task shown:** Clear one place

- **Reply if "Yes":** "Great. One place is clear. It's a small step, and it makes Day 7 easier. On Day 7, you clear the rest."
- **Reply if "Partly":** "Moving it is a good start. Even out of sight helps. Finish it on Day 7."
- **Reply if "Not yet":** "That's fine. Some people find this one hard. Try a tiny version: move one bottle to a high shelf."

**What the app saves:** the list of places (ticked items plus text), the place picked for today, the new route home (text), the shopping list chips, the done status.

**Where it comes back:**

- Day 4 calculator (screen 4.1): when there are 3 or more diary logs, show under Line 1: "Your diary this week: [diary drinks] drinks. Your guess on Day 0 was [drinks per week]."
- Day 7, screen 7.7b: the list of places not yet cleared, as a checklist titled "Clear the rest".
- Tools tab: new row "My shopping list".
- Ongoing exercise 5 (Event planner): "What drink will you hold?" is prefilled from this list.

## Day 5: My if-then plans

**Name:** My if-then plans

**Clinical basis:** Plans written as "If this happens, then I'll do that" help people act in the moment, when there's no time to think [Gollwitzer 1999]. Coping plans for high-risk moments are core to relapse prevention [Marlatt and Gordon 1985].

**Goal:** write one if-then plan for each top-3 trigger from Day 1, and one for each worry from Day 2. Choose the plan for the first event on the calendar.

**Time:** 8 minutes (exercise 7 minutes, task card 1 minute).

**Where it sits:** after screen 5.3 (Quiz: What would you do?), before 5.4 (Day 5 complete).

### 5.3b If this, then that

Screen type: If-then builder, one screen for each top-3 trigger

**Title:** Plan for [trigger]

**Body:** On Day 1, this was one of your top 3. Let's build a plan for it.

**Line 1 (filled in, editable):** If [trigger] happens, [when chips], and I feel [feeling chips]...

**Line 2 label:** then I will...

**Option chips (tick one or two):**

- Breathe 5-5-5
- Drink something cold
- Step outside for 10 minutes
- Eat something
- Call or text someone
- Play my SOS script
- Go for a walk
- Have a shower
- Say my line: [my no line]
- Leave and go home
- Other (text box: "Write your own")

**Button:** Save this plan

**Reply after the third plan:** "Three plans done. When a trigger hits, you won't have to think. You already know what to do."

**Dev note:** suggested chips go first, based on the trigger. Stress, sad or low: "Breathe 5-5-5", "Call or text someone". After work: "Have a shower", "Eat something". With friends: "Say my line", "Drink something cold". To help me sleep: see Day 6 sleep card. Bored: "Go for a walk". Weekends: "Plan something for the afternoon".

### 5.3c Your worries

Screen type: If-then builder, one compact row for each worry from Day 2 (up to 3)

**Title:** Your worries, with a plan

**Body:** On Day 2, you named some worries. Here's a starting plan for each. Change any of them.

**Rows (filled in, editable):**

| Worry | Starting plan |
|:--|:--|
| Cravings | If a craving hits, then I ride the wave and play my SOS script. |
| Sleep | If I'm awake for 20 minutes, then I get up and do something calm in low light. |
| Stress with no way to switch off | If I feel wound up after work, then I go for a walk or have a shower before dinner. |
| Feeling left out with friends | If I feel left out, then I get a soft drink. I find one person to talk to. I leave when I want. |
| Being bored | If I'm bored in the evening, then I start something from my good things list. |
| What people will think | If someone asks why I'm not drinking, then I say my line and change the subject. |
| Feeling low or anxious | If I feel low for more than a few days, then I talk to my coach or a doctor. |
| Not knowing what to do in the evenings | If the evening feels empty, then I follow my evening plan. |
| Other | If [worry], then I... |

**Button:** Save

### 5.3d What's coming up?

Screen type: Multi-select chips plus a date picker

**Title:** What's coming up?

**Body:** Which of these are in the next 2 weeks?

**Chips:** A party / A wedding / A brunch / A client or work dinner / A work trip / A work event / A birthday / A holiday or trip / A match night / A family visit / Payday / A hard date (an anniversary) / Nothing planned

**Date picker label (for each chip ticked):** When?

**Button:** Save

**Reply after saving:** "Saved. LastSip reminds you the day before each one, with your plan ready."

### Today in real life (shown on screen 5.4, under the message)

**Task title:** First drink, alcohol-free

**Task text:** Buy two alcohol-free drinks you like. Tonight, make the first drink of your evening one of them. Then carry on as you normally would.

**Extra line for users sent to 0.4b:** After your alcohol-free drink, keep your drinking as it is now.

**Line for users with the pregnancy flag (replaces the line above and the words "Then carry on as you normally would"):** For `pregnant_stop_now`: You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife. For `pregnant_dependent`: You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two.

### Check-in on Day 6

**Task shown:** First drink, alcohol-free

- **Reply if "Yes":** "Nice. Your hands and your evening learned a new first step. That's the same step you take from Day 7."
- **Reply if "Partly":** "Buying them is half the job. Tonight, try having one first."
- **Reply if "Not yet":** "No problem. Pick one up today. It helps to have one cold in the fridge for Day 7."

**What the app saves:** up to 3 trigger plans (trigger, then-action chips, text), up to 3 worry plans (text), upcoming events (type, date), the done status.

**Where it comes back:**

- Craving scripts: the screen line under "If the craving stays strong" shows the plan for the top trigger: "My plan: [trigger plan 1]".
- SOS screen, after "Still strong" the first time: before the breathing tool, show "Your plan for [trigger 1]: [trigger plan 1]."
- Push, the day before each event: full text "Tomorrow: [event]. Your plan is ready. Tap to look at it." Private text: "You have a reminder. Tap to see." It opens ongoing exercise 5 (Event planner), prefilled.
- Day 6, screen 6.3b: the plans for evening triggers are added to the first free evening plan.

## Day 6: My first free evening

**Name:** My first free evening

**Clinical basis:** Planning the hours of highest risk, step by step, is a core relapse prevention tool [Marlatt and Gordon 1985]. Sleep routines from CBT for insomnia help early sleep problems [Edinger et al. 2021 AASM].

**Goal:** plan the first alcohol-free evening (Day 7 night, or Day 8 night if Day 7 is done in the evening) hour by hour, from the usual drinking time to bed.

**Time:** 8 minutes (exercise 7 minutes, task card 1 minute).

**Where it sits:** after screen 6.3 (Sleep without alcohol), before 6.4 (Record your script).

### 6.3b Your first free evening

Screen type: Hour-by-hour planner (a list of time slots, one chip or text per slot)

**Title:** Your first free evening

**Body:** The first evening is the one most people worry about. Let's plan it now, while you feel calm. Fill in each slot.

**Slot times:** one slot each hour from 1 hour before [usual drinking time] to [bedtime]. A slot is marked with a small wave icon at [usual drinking time] and at the time of [trigger 1].

**Slot label:** [time]

**Chips in each slot:**

- Cook or eat a proper meal
- Have a drink from my list
- Go for a walk
- Shower or bath
- Watch a show or film
- Call or see someone
- Play a game or do a puzzle
- Read
- Tidy or fix something
- Get ready for bed
- Play my night script
- Other (text box: "Write your own")

**Line above the wave slots:** This is your trickiest time. Fill it with something that keeps your hands busy.

**Button:** Next

**Dev note:** prefill the wave slot with the Day 5 plan for trigger 1, if there is one. Suggest "Cook or eat a proper meal" in the slot at [usual drinking time]. Suggest "Get ready for bed" and "Play my night script" in the last slot.

### 6.3c Your wind-down

Screen type: Checklist

**Title:** Your wind-down

**Body:** Pick the sleep habits you'll use tomorrow night. These come from screen 6.3.

**Checklist:**

- I get up at my usual time on Day 8, even after a bad night.
- Phone away 1 hour before bed.
- No coffee, tea or energy drinks after 2 pm.
- If I'm awake for 20 minutes, I get up, sit somewhere dim, and come back when sleepy.
- A light snack before bed if I'm hungry.
- A glass of water by the bed.

**Button:** Save my evening

**Reply after saving:** "Saved. Your evening plan is in the Tools tab, under 'My evening plan'. On Day 7, it shows up on Home as your plan for tonight."

**Dev note:** the plan saved here replaces [my plan] in the Tools tab and in the craving scripts. [my plan] shows the slot at [usual drinking time].

### 6.3d A quick test run

Screen type: Timer, with a voice guide (urge surfing, short)

**Title:** A quick test run

**Body:** Close your eyes. Picture your usual drinking time. We'll ride one small wave together. 2 minutes.

**Button:** Start

**Voice-over (same for every user, about 2 minutes with pauses):**

Picture it's your usual drinking time. Where are you? (pause 3s)

Notice if there's a pull toward a drink. It's fine if there is. It's fine if there isn't. (pause 3s)

If there's a pull, find where it sits in your body. Your chest. Your throat. Your hands. (pause 3s)

Breathe in slowly. (pause 2s) And out. (pause 2s)

Don't push the feeling away. Watch it, like a wave out at sea. (pause 5s)

Notice if it's rising, staying the same, or starting to fall. (pause 5s)

Now picture the first slot of your plan. You're doing it. Your hands are busy. (pause 5s)

Breathe in. (pause 2s) And out. (pause 2s)

Notice the pull now. (pause 3s)

Open your eyes when you're ready.

**On-screen line during the timer:** Watch it. Don't fight it.

**After the timer, slider:** How strong was the pull at its peak? (0 = none / 10 = the strongest)

**Second slider:** And now? (0 = none / 10 = the strongest)

**Reply:** "That's urge surfing. You rode it in your head. On Day 8, you ride it for real, with a plan."

### Today in real life (shown on screen 6.5, under the message)

**Task title:** Set up tomorrow

**Task text:** Get your evening ready. Buy food for a proper meal. Put an alcohol-free drink in the fridge. Tell [support name] what time your hard hour is, so they know when to check in.

**Checklist on the task card:** Food for tomorrow / Alcohol-free drink in the fridge / Told [support name] my hard hour / One drink only bought for Day 7 (hidden for users on the no-drink path, all six baby flags and `already_stopped`)

**Extra line for users sent to 0.4b:** Check your doctor's plan for Day 7 and the days after. Follow it, even if it's different from this plan.

### Check-in on Day 7 (after the drink diary, before screen 7.0)

**Task shown:** Set up tomorrow

- **Reply if "Yes":** "You're ready. Tonight is planned, and someone knows. That's how people make it through the first evening."
- **Reply if "Partly":** "Good. Finish the rest before your usual drinking time. The fridge drink matters most."
- **Reply if "Not yet":** "That's okay. You have time today. Before your usual drinking time, get one alcohol-free drink and something to eat."

**What the app saves:** the evening plan (time slot to activity), the wind-down checklist, the test run peak and after numbers, the set-up checklist.

**Where it comes back:**

- Home, Day 7 after the lesson and Day 8: a card "Tonight's plan" with the next slot: "[time]: [activity]".
- Push at the wave slot on Day 7 and Day 8 nights: full text "Your hard hour is here. Your plan: [activity]." Private text: "You have a new message."
- Tools tab, "My evening plan": shows this plan. The user edits it there.
- Ongoing exercise 2 (Sleep reset): starts from the wind-down checklist.

## Day 7: My first 24 hours

**Name:** My first 24 hours

**Clinical basis:** A written safety and support plan for the first day lowers risk in the early days after stopping [NICE CG115] [ASAM 2020]. Linking the plan to specific times and people makes it easier to follow [Gollwitzer 1999].

**Goal:** a one-screen plan for the next 24 hours: who to contact, what to watch for, where alcohol is left, what to eat, when to sleep, and what to do tomorrow morning.

**Time:** 7 minutes (24-hour plan 5 minutes, doctor card 1 minute, task card 1 minute).

**Where it sits:** after screen 7.7 (Your first week: stay safe), before 7.8 (Tonight). Screen 7.2b sits between 7.2 and 7.3.

### 7.2b Your words from Day 0

Screen type: Read card (one screen, large text)

**Body:**

On Day 0, you said stopping matters to you because:

"[importance reason]"

**Line under it, when "stopping gives me" has a top item:** And on Day 2, you said stopping gives you back: [top gain].

**Button:** Next

**Dev note:** hide this screen if both fields are empty.

### 7.7b Your next 24 hours

Screen type: Checklist and short fields on one scrolling screen

**Title:** Your next 24 hours

**Body:** Fill this in now. It takes 5 minutes. Then the hardest day is planned.

**Section 1 label:** Who you'll contact tonight

**Field:** [support name] (filled in from Day 3, editable)

**Tick box:** Add [support name] to my SOS screen

**Field:** Emergency contact: [contact name] (if empty, button: Add an emergency contact)

**Section 2 label:** Clear the rest

**Checklist:** the places from Day 4 not yet cleared. Each has a tick box.

**Line under the checklist:** Pour it away, give it away, or ask someone to take it. Today or tomorrow.

**Section 3 label:** Look after your body

**Checklist:**

- Eat a proper meal tonight
- Drink water through the evening
- Food in the house for breakfast
- Go to bed at my usual time

**Section 4 label:** Tonight's hard hour

**Line (filled in):** [usual drinking time]: [activity from the Day 6 plan]

**Section 5 label:** Tomorrow morning

**Field label:** One thing I'll do tomorrow morning with a clear head

**Placeholder:** A walk, breakfast with my family, a swim...

**Section 6 label:** If I feel unwell

**Line (fixed):** Shaking badly, seeing or hearing things, feeling confused, a fit, walking unsteadily or seeing double, being sick again and again, chest pain, or a high temperature with a racing heart: call [local emergency number] now. Mild shakes or bad sleep: call my doctor or a helpline today.

**Tick box:** I know where the "I feel unwell" button is (SOS, then "I feel unwell")

**Button:** Save my plan

**Reply after saving:** "Saved. Your 24-hour plan is on Home until tomorrow night. You've planned the hardest day. Now live it."

**Extra line for users sent to 0.4b:** Your doctor's plan comes first. Take any medicine exactly as they said. Go to every check-up.

**Safety note for the team:** the "If I feel unwell" section is fixed text and is never hidden or shortened. The "I know where the button is" tick box is not required to save.

### Doctor card (shown after 7.7b)

The "When to see a doctor or psychiatrist" card from the last section of this file shows here, with the Day 7 top line.

### Today in real life (shown on screen 7.8, under the body)

**Task title:** Live your first 24 hours

**Task text:** Follow your plan tonight. Clear the rest of the alcohol. Send [support name] a quick message before your hard hour. Tomorrow morning, do your one thing: [morning thing].

### Check-in on Day 8 (first daily check-in, before Question 1)

**Task shown:** Your first 24 hours

- **Reply if "Yes":** "Your first 24 hours, done to plan. That's huge. Most people never plan a day this well."
- **Reply if "Partly":** "You got through it. That's what counts. Which part was hardest? Your coach would love to hear."
- **Reply if "Not yet":** "That's okay. Today is a new 24 hours. Pick one thing from your plan and do it before lunch."

**Extra reply, if "Clear the rest" still has places not ticked:** "There's still alcohol in [place]. Clear it today, or ask someone to take it."

**What the app saves:** the 24-hour plan (support name, SOS add tick, places cleared, body checklist, morning thing, unwell-button tick), the time saved.

**Where it comes back:**

- Home, Day 7 night to Day 8 night: a "Your 24-hour plan" card with the next unticked item.
- SOS screen, "Talk to someone now": "Message [support name]", if the tick box was ticked.
- Day 8 morning script: the screen line under "What do I want from today?" shows "[morning thing]".
- Coach message, Day 7 evening: the coach sees that a plan exists (not its contents) and adds: "I see you made a 24-hour plan. Nice work."

# Ongoing exercises

Short exercises for your first 90 days. The first week after Day 7 has the most. After the first week, one a week. Each one shows as a card on Home: "This week: [exercise name] · [minutes] min". All of them stay in the Tools tab under "Exercises" once shown.

Dev note: "Day N" is a program day. Day 8 is the first day after Day 7 was done. Rows marked "after the last drink" count free days instead. A user who slipped in the last 7 days gets O6 Decision chain first. O2 Sleep reset also opens from the 3-bad-nights message at any time. O5 Event planner opens any time from Tools, from My firsts and from the day-before event push. For users whose top-3 triggers include "With friends" or "At weekends", show O5 on Day 8 with O4. Users who joined before this change keep their done exercises. New ones slot in on the next free day. Never show two exercise cards on one day. The later one moves to the next day.

| When | Exercise | Minutes | Why now |
|:--|:--|:--|:--|
| Day 8 | O4 Good things plan | 7 | Fill the first empty evenings and the first weekend |
| Day 9 | O9 My firsts | 5 | Plan first times before they arrive |
| Day 10 | O1 Urge surfing | 6 | Practise before the first big wave |
| Day 11 | O2 Sleep reset (earlier if 3 bad nights) | 5 | Sleep is often patchy in weeks 1 to 3 |
| Day 12 | Home card W2 "A big wave later is normal" | 1 | Week-2 warning |
| Day 15 (week 3) | O3 Thought check | 6 | Permission thoughts start once things go well |
| Day 21 (week 3) | O5 Event planner | 6 | Plan the next big event (open any time from Day 8) |
| Day 35 (28 days after the last drink) | Day 28 check, body numbers and O8 Look back 1 | 8 | One-month check of mood, drinking and body |
| Day 42 | O10 Values check | 4 | Link staying stopped to what matters |
| Day 49 | O7 Problem solver | 8 | Stress behind drinking |
| Day 56 | O8 Look back 2 | 5 | Mid-point check |
| Day 63 | O6 Decision chain (close-call version) | 7 | Spot the chain before a slip |
| Day 67 (60 days after the last drink) | O3 Thought check, "one won't hurt" pre-selected | 6 | Common thought in month 2 |
| Day 77 | O9 My firsts, round 2 (next 3 months) | 5 | New firsts ahead |
| Day 91 (84 days after the last drink) | Three-month check and O8 Look back 3 | 7 | All three look backs side by side |
| Day 97 (90 days after the last drink) | O11 My plan if things go wrong | 5 | A ready plan makes a slip smaller |

## Ongoing 1: Urge surfing

**Clinical basis:** Mindfulness-based relapse prevention teaches people to watch a craving rise and fall without acting on it [Bowen et al. 2014 MBRP].

**Goal:** a full guided practice with a real urge, or a remembered one.

**Time:** 6 minutes.

### O1.1 Start

Screen type: Read card

**Title:** Urge surfing

**Body:** Use this when you feel a craving now, or to practise with one you remember. You'll watch the urge like a wave. You won't fight it, and you won't give in to it.

**Buttons:** I have a craving now / Practise with a memory

### O1.2 Rate it

Screen type: Slider

**Title:** How strong is it?

**Slider ends:** 0 = none / 10 = the strongest

**Button:** Start the guide

### O1.3 The guide

Screen type: Timed voice guide (about 5 minutes). A soft wave line moves across the screen.

**On-screen line:** Watch it. Don't fight it.

**Voice-over (same for every user):**

Sit somewhere comfortable. Let your feet rest on the floor. (pause 3s)

If you're practising with a memory, bring back a time you wanted a drink. Where were you? Who was there? (pause 5s)

Now notice the urge. Where do you feel it in your body? Your mouth. Your throat. Your chest. Your stomach. Your hands. (pause 5s)

Pick the spot where it's strongest. Rest your attention there. (pause 5s)

Notice what it feels like. Is it warm or cool? Tight or loose? Still, or moving? (pause 5s)

You don't have to change it. Only watch it. (pause 5s)

Breathe in slowly. (pause 3s) And out. (pause 3s)

Picture the urge as a wave. Notice if it's rising. (pause 5s)

If it gets stronger, that's okay. Waves rise before they fall. Keep breathing. Stay on top of it. (pause 8s)

Breathe in. (pause 3s) And out. (pause 3s)

Notice the edges of the feeling. Has it changed shape? Has it moved? (pause 8s)

Thoughts will come. "I need a drink." "This won't stop." Notice them as thoughts. Let them pass, like cars going by. (pause 8s)

Breathe in. (pause 3s) And out. (pause 3s)

Check the wave again. Is it at the top, or starting to fall? (pause 8s)

Stay with it a little longer. (pause 10s)

Every wave you ride makes the next one smaller. (pause 3s)

When you're ready, open your eyes.

### O1.4 Rate it again

Screen type: Slider

**Title:** How strong is it now?

**Slider ends:** 0 = none / 10 = the strongest

**Reply (the first match wins):**

- After is 8 or more on the second try: opens "Talk to someone now" from the SOS screen.
- After is lower than before: "It went from [before] to [after]. You rode it. Each wave you ride teaches your brain the urge passes."
- After is the same or higher: "Some waves take longer. That's okay. Let's do 5-5-5 breathing, then check again." (opens screen 6.2)

**Saves:** urge before, urge after, real or memory, date and time.

**Reappears:** SOS screen, as a third option after the script: "Surf it" (opens this guide). Ongoing exercise 8 shows "Waves ridden: [count]" and the average drop.

## Ongoing 2: Sleep reset

**Clinical basis:** CBT for insomnia uses a fixed wake time, getting out of bed when awake, and a sleep diary [Edinger et al. 2021 AASM]. Sleep often improves in the weeks after stopping alcohol [NIAAA].

**Goal:** a two-week sleep diary and one fixed wake time.

**Time:** 5 minutes to set up, then 30 seconds a morning.

### O2.1 Set up

Screen type: Time picker plus checklist

**Title:** Sleep reset

**Body:** Sleep after stopping drinking is often patchy at first. It gets better. Two simple rules help most.

**Rule 1:** Get up at the same time every day, even after a bad night.

**Time picker label:** My wake-up time for the next 2 weeks

**Rule 2:** Bed is for sleep. If you're awake for about 20 minutes, get up. Sit somewhere dim. Go back when you feel sleepy.

**Checklist label:** Pick two more for your wind-down

**Checklist:** Phone away 1 hour before bed / No caffeine after 2 pm / A warm shower before bed / Dim lights after 9 pm / Write tomorrow's to-do list before bed / No naps longer than 20 minutes

**Switch:** Ask me about my sleep each morning (On)

**Button:** Start my sleep reset

### O2.2 Morning sleep log

Screen type: Three quick fields (shown at the wake-up time, with the daily check-in)

**Title:** Last night

**Field 1 label:** About what time did you fall asleep?

**Field 2 label:** How many times did you wake up?

**Options:** 0 / 1 / 2 / 3 / 4 or more

**Slider label:** How rested do you feel?

**Slider ends:** 0 = exhausted / 10 = fully rested

**Button:** Save

**Reply:** "Saved. Night [night number] of 14."

### O2.3 Two-week result

Screen type: Read card with a simple bar chart (one bar per night, rested score)

**Title:** Your two weeks of sleep

**Body:** Your rested score went from [first 3 nights average] to [last 3 nights average].

**Reply if it went up:** "Your sleep is coming back. Keep the same wake time. It's doing the work."

**Reply if it did not go up:** "Sleep is still hard for you. That's worth a chat with a doctor. Poor sleep for more than 2 weeks after stopping has good treatments, and most don't need sleeping pills."

**Buttons:** Find a doctor / Keep going

**Safety note for the team:** never suggest alcohol, sleeping pills or over-the-counter sleep aids. Sleeping pills mixed with a slip are dangerous [NIAAA Harmful Interactions].

**Saves:** wake time, wind-down picks, nightly sleep onset, wake-ups, rested score.

**Reappears:** daily check-in Question 2 is skipped on days the sleep log is filled in. A rested score of 3 or lower counts as a bad night for both sleep rules: the "3 bad nights in a row" message (sleep tips and this Sleep reset) and the "2 weeks of poor sleep" message (10 bad nights out of the last 14, sends the user to a doctor). Ongoing exercise 8 shows the sleep trend.

## Ongoing 3: Thought check

**Clinical basis:** Cognitive therapy for drinking finds "permission-giving thoughts" and checks them against facts [Beck et al. 1993].

**Goal:** catch one thought that pushes toward a drink, check it, and write a truer one.

**Time:** 6 minutes.

### O3.1 Catch the thought

Screen type: Single-select chips plus text field

**Title:** Catch the thought

**Body:** Some thoughts give us permission to drink. Which one has shown up lately?

**Chips:**

- "I've proved I'm in control. One is fine."
- "One won't hurt."
- "I deserve it after today."
- "I've done so well, I've earned one."
- "Nobody will know."
- "It's a special day."
- "I'll start again tomorrow."
- "I'm cured now. I'm able to drink normally."
- [belief from Day 2]
- Other (text box: "Write your own")

**Slider label:** How much do you believe it right now?

**Slider ends:** 0 = not at all / 10 = completely

**Button:** Next

### O3.2 Check it

Screen type: Three short text fields

**Title:** Check it

**Field 1 label:** What happened the last time I believed this?

**Field 2 label:** What would I tell a friend who said this?

**Field 3 label:** What does my diary or my day count say?

**Helper under field 3:** [day X] days free. [money saved] saved.

**Button:** Next

### O3.3 A truer thought

Screen type: Short text field plus slider

**Title:** A truer thought

**Body:** Write a thought that's fair and true. It doesn't have to be cheerful.

**Examples (tap to use):**

- "I stay in control by not starting."
- "One always leads to more for me."
- "I do deserve something. A good meal and rest."
- "My free days are worth more than one evening."
- "A special day is better with a clear head."

**Field label:** My truer thought

**Slider label:** Now, how much do you believe the first thought?

**Button:** Save

**Reply:** "Saved. You went from [before] to [after]. Thoughts aren't orders. You checked this one, and it didn't hold up."

**Saves:** thought, belief before, three answers, truer thought, belief after.

**Reappears:** the truer thought shows on the SOS screen under the player for 7 days: "Your truer thought: [truer thought]." Slip flow, screen 3: "Did one of these thoughts show up?" with the user's saved thoughts as chips.

## Ongoing 4: Good things plan

**Clinical basis:** Planning enjoyable and meaningful activities lifts mood and fills the time drinking used to take. This is called behavioural activation [Lejuez et al. 2011 BATD-R].

**Goal:** plan 3 good things for the coming week: one fun, one that matters, one with people.

**Time:** 7 minutes.

### O4.1 What used to matter

Screen type: Multi-select chips

**Title:** What do you enjoy?

**Body:** Drinking took time from other things. What do you enjoy, or used to, or want to try?

**Body (first run, Day 8):** Your evenings have hours back. Let's fill some of them with good things. What do you enjoy, or used to, or want to try?

**Chips:** Walking / Running / Gym / Swimming / Cooking / Music / Reading / Films / Gaming / Gardening / Art or crafts / Fixing things / Time with kids / Seeing friends / Faith or prayer / Volunteering / Learning something new / Sport / Being in nature / Other

**Button:** Next

### O4.2 Pick three

Screen type: Three slots, each with a day and time picker

**Title:** Three good things this week

**Slot 1 label:** Something fun

**Slot 2 label:** Something that matters to me

**Slot 3 label:** Something with other people

**Helper text:** Keep them small. A 20-minute walk counts. Put at least one in your old drinking time.

**Helper text (first run, Day 8):** Keep them small. A 20-minute walk counts. Put one in your old drinking time, and one in your first weekend.

**Dev note:** the reminder push counts toward the cap of 2 pushes a day. If no slot is free, the reminder shows as a Home card.

**Button:** Add to my week

**Reply:** "Added. We'll remind you an hour before each one."

### O4.3 After each one (shown the next morning)

Screen type: Two sliders

**Title:** [good thing]

**Slider 1 label:** How much did you enjoy it?

**Slider 2 label:** How much did it matter to you?

**Slider ends:** 0 = not at all / 10 = a lot

**Option:** I didn't do it

**Reply:** "Saved. Your best ones so far: [top 3 by score]."

**Reply after "I didn't do it":** "That's fine. Was it too big? Try a smaller version this week."

**Safety note for the team:** if the enjoyment scores stay at 2 or lower for 2 weeks in a row, show the doctor card with the line "Low mood that lasts is worth talking to a doctor about."

**Saves:** interests, planned activities (title, type, day, time), enjoyment and meaning scores.

**Reappears:** chips "Start something from my good things list" in Day 5 worry plans and the evening plan. Script 3 screen line "My plan" falls back to the top-scored good thing if no evening plan is set.

## Ongoing 5: Event planner

**Clinical basis:** Rehearsing a coming high-risk event, with a plan for arriving, holding a drink, saying no and leaving, lowers the risk of a slip [Marlatt and Gordon 1985] [Monti et al. 2002].

**Goal:** a short plan for one coming event.

**Time:** 6 minutes.

### O5.1 The event

Screen type: Chips plus date picker

**Title:** Plan an event

**Chips:** Party / Wedding / Brunch / Client or work dinner / Work trip / Work event / Dinner out / Holiday / Match night / Family visit / Other

**Date picker label:** When?

**Slider label:** How risky does it feel?

**Slider ends:** 0 = easy / 10 = the hardest

**Button:** Next

### O5.2 The plan

Screen type: Five short fields, each with suggestion chips

**Title:** Your plan for [event]

**Field 1 label:** What will I drink? (chips from my shopping list)

**Field 2 label:** My line if someone offers: (filled in with [my no line], editable)

**Field 3 label:** Who there knows I don't drink, or will I tell?

**Field 4 label:** When will I leave?

**Field 5 label:** How do I get home? (chips: I drive / Taxi / Lift from someone / Walk / Public transport)

**Helper under field 5:** Driving gives you a reason to say no that nobody argues with.

**Extra helper when the chip is "Brunch":** Many brunches have a soft-drinks price. Book it. It saves money, and nobody tops up your glass.

**Extra helper when the chip is "Client or work dinner":** At a work dinner, people watch the host, not the host's glass. Order your own drink first. Look after their glass and the talk. Leave before the last round.

**Extra helper when the chip is "Work trip":** Hotel bars and airport lounges are big triggers for many people. Plan your first evening in the hotel before you pack.

**Extra helper when the chip is "Match night":** Pick your drink before kick-off. Eat before you go. Decide when you leave, win or lose.

**Button:** Save my plan

**Reply:** "Saved. We'll show it the morning of [event]."

**Dev note:** the new chips map to `events[].type` ids brunch, client_dinner, work_trip, match_night. Pushes use the labels "brunch", "client dinner", "work trip", "match night". Alcohol-free beer, wine and spirits chips sit below the other Field 1 chips, never first.

### O5.3 After the event (next morning)

Screen type: Quiz

**Question:** How did [event] go?

**Options:** Went to plan / Hard, but I didn't drink / I had a drink

**Reply if "Went to plan":** "Well done. You planned it and you did it." Buttons: Save this plan for next time / Done

**Reply if "Hard, but I didn't drink":** "That's a real win. The hard ones teach you most. What helped?" Text field, then Done.

**Reply if "I had a drink":** opens the Slip flow.

**Saves:** event type, date, risk rating, the five plan fields, outcome, what helped.

**Reappears:** event reminder pushes. Saved plans in Tools. "What helped" answers appear as chips in future event plans.

## Ongoing 6: Decision chain

**Clinical basis:** A slip usually comes at the end of a chain of small choices that seemed harmless at the time. Spotting the chain shows where to step off next time [Marlatt and Gordon 1985]. Treating a slip as a lesson, not a failure, lowers the chance of a full relapse [Marlatt and Gordon 1985].

**Goal:** trace the steps before a slip or a close call, and pick the earliest step to change.

**Time:** 7 minutes.

### O6.1 Start

Screen type: Read card with buttons

**Title:** Decision chain

**Body:** A drink rarely starts with the drink. It starts with small choices earlier in the day. Let's trace one.

**Buttons:** A slip / A close call

### O6.2 Build the chain

Screen type: Step builder (add up to 6 steps, newest at the bottom)

**Title:** What happened, step by step?

**Body:** Start with the drink, or the moment you nearly had one. Then go back one step at a time.

**Step label:** Before that...

**Placeholder examples:** I skipped lunch. / I said yes to drinks after work "for a soda". / I walked past the shop. / I didn't reply to my buddy.

**Buttons:** Add a step / That's the start

### O6.3 Find the exit

Screen type: Tap to choose a step

**Title:** Where's the earliest exit?

**Body:** Tap the earliest step where a different choice would have changed the end.

**Field label:** Next time, at that step, I will...

**Button:** Save

**Reply:** "Saved. Now you know where the chain starts. Next time, you step off earlier, when it's easier."

**Dev note:** the saved line becomes a new if-then plan ("If [step], then [new choice]") and is added to the Day 5 plans list.

**Safety note for the team:** after a slip of "A lot, on more than one day" (Slip flow, screen 2), this exercise waits until after the doctor message is shown. It is never shown in place of it.

**Saves:** type (slip or close call), steps (ordered text), the chosen exit step, the new choice.

**Reappears:** Day 5 plans list, Tools tab, and the coach's view (with the user's OK).

## Ongoing 7: Problem solver

**Clinical basis:** Structured problem solving (name it, list options, choose, try, review) helps with the stress that often sits behind drinking [D'Zurilla and Goldfried 1971].

**Goal:** take one problem that makes the user want to drink and make a small plan for it.

**Time:** 8 minutes.

### O7.1 Name it

Screen type: Chips plus text field

**Title:** What's weighing on you?

**Chips:** Work / Money / A relationship / Family / Health / Loneliness / Boredom / Housing / Other

**Field label:** Say it in one sentence

**Placeholder:** The problem is...

**Button:** Next

### O7.2 List options

Screen type: List builder (up to 5)

**Title:** Every option, even silly ones

**Body:** Write anything that comes to mind. Don't judge them yet.

**Field label:** Option [n]

**Button:** Next

### O7.3 Score them

Screen type: One slider per option

**Title:** Which is most doable?

**Slider ends:** 0 = not doable / 10 = easy to do this week

**Button:** Next

### O7.4 First step

Screen type: Short text field plus date picker

**Title:** Your first step

**Body:** Your top option is "[top option]". What's the first small step?

**Field label:** My first step is...

**Date picker label:** When?

**Button:** Save

**Reply:** "Saved. We'll check in on [date]. Problems don't need solving in one go."

### O7.5 Review (on the chosen date)

Screen type: Quiz

**Question:** How did "[first step]" go?

**Options:** Done / Partly / Not yet

**Reply if "Done":** "Great. What's the next step?" (back to O7.4)

**Reply if "Partly":** "Good. What got in the way?" Text field, then back to O7.4.

**Reply if "Not yet":** "That's okay. Was the step too big? Make it smaller." (back to O7.4)

**Safety note for the team:** if the chips "Money" and "Housing" and the text suggest a crisis (eviction, debt collectors), show a line with local help numbers. If the text mentions self-harm words, show the crisis card. This uses the same word list as the coach chat.

**Saves:** problem area, problem text, options with scores, first step, date, review result.

**Reappears:** coach view (with the user's OK). Slip flow, screen 3 adds "Something I'm stuck on: [problem]" as a chip.

## Ongoing 8: Look back

**Clinical basis:** Seeing your own progress in numbers keeps change going [Miller and Rollnick 2013]. Low mood or worry that stays after 3 to 4 weeks without alcohol needs its own check by a doctor [NICE CG115].

**Goal:** repeat the Day 0 rulers and the Day 3 body check, then see the change.

**Time:** 5 minutes.

### O8.1 Rate again

Screen type: Sliders (the two rulers from Day 0, then the five from Day 3)

**Title:** Week [week number] look back

**Body:** Same questions as before. Answer for today.

**Button:** See my change

### O8.2 Your change

Screen type: Read card with a before-and-after table

**Title:** What's changed

| Line | Before | Now |
|:--|:--|:--|
| How much stopping matters | [Day 0 importance] | [now] |
| How sure I feel | [Day 0 confidence] | [now] |
| Sleep | [Day 3 sleep] | [now] |
| Energy | [Day 3 energy] | [now] |
| Mood | [Day 3 mood] | [now] |
| Worry | [Day 3 worry] | [now] |
| Focus | [Day 3 focus] | [now] |

**Line under the table:** [day X] days free · [money saved] saved · [waves ridden] waves ridden

**Line under the table in Look back 1, when saved:** First clear weekend morning: [score] out of 10.

**Field label:** What's the one change you're proudest of?

**Button:** Save

**Reply (most lines better):** "Look at that. This is what [day X] days did. Keep going."

**Reply (most lines the same or worse):** "Some changes take longer. Thank you for being honest. Let's talk to someone about it." Buttons: Message my coach / Find a doctor

**Safety rule (shown in week 4, 8 or 12 when Mood is 3 or lower, or Worry is 7 or higher):** show the doctor card with the top line "Low mood or worry that lasts beyond 3 to 4 weeks after stopping is worth checking with a doctor. It's common, and it's treatable."

**Saves:** both rulers and all five body scores with the date, the proudest change.

**Reappears:** the proudest change shows on the Progress tab: "Proudest change: [proudest change]". Week 12 shows all three look backs side by side.

## Ongoing 9: My firsts

**Clinical basis:** High-risk situations and first exposures after stopping [Marlatt and Gordon 1985]. Renewal of cravings in new settings [Bouton 2004].

**Goal:** plan the first times without a drink in the next 3 months.

**Time:** 5 minutes.

### O9.1 Your firsts

Screen type: Multi-select chips

**Title:** My firsts

**Title (round 2, Day 77):** My next firsts

**Body:** The first time you do something without a drink feels strange. After the first time, it gets easier. Which firsts are coming in the next 3 months?

**Chips:** First Friday night / First weekend / First payday / First brunch / First client or work dinner / First bad day at work / First argument / First party or wedding / First holiday or trip / First birthday / First match night / First evening home alone / First piece of good news / Other (text box: "Write your own")

**Button:** Next

### O9.2 One plan for each

Screen type: One row per ticked chip, each with a date picker and if-then chips

**Title:** Your plan for each first

**Row label:** If it's my [first], then I...

**Chips (from Day 5):** Order my drink first / Use my no line / Leave at a set time / Bring someone who knows / Play my script before I go / Message [support name] / Plan a good thing for the next morning / Other

**Date picker label:** When? (or "Not sure yet")

**Helper:** One line each is enough.

**Button:** Save my firsts

**Reply:** "Saved. Each first gets a reminder the day before. After you get through it, it's not a first any more."

**Button on a first with a big event chip:** Make a full plan

### O9.3 After each first (shown the next morning)

Screen type: Quiz

**Question:** How did your first [first] go?

**Options:** Easier than I thought / Hard, but I didn't drink / I had a drink

**Reply if "Easier than I thought":** "One first done. It won't be a first again." Button: Done

**Reply if "Hard, but I didn't drink":** "One first done. The hard ones teach you the most. What helped?" Text field, then Done.

**Reply if "I had a drink":** opens the Slip flow.

**Dev note:** save as `firsts[]` {id, label, date or null, ifThen, outcome}. A dated first also creates an `events[]` row (day-before push and morning-of card, as for O5). "First brunch", "First client or work dinner", "First party or wedding" and "First holiday or trip" offer "Make a full plan" (opens O5 with the chip set). "First weekend" with no date is set to the first weekend drinking day after Day 7 (else Friday). Round 2 hides chips already done.

## Ongoing 10: Values check

**Clinical basis:** Values clarification and committed action in ACT [Hayes et al. 2006]. Values affirmation lowers defensiveness to health messages [Epton et al. 2015]. No "what drinking gave" rating, since listing drinking's benefits lowers commitment in some people [Miller and Rose 2015].

**Time:** 4 minutes.

### O10.1 What matters to me

Screen type: Multi-select chips (pick up to 3)

**Title:** What matters to me

**Body:** Pick the three things you care about most.

**Chips:** Family / Health / Friends / Work / Learning / Faith / Fun / Being kind / Being honest / Nature / Making things / Being there for others / Other (text box)

**Button:** Next

### O10.2 One small thing

Screen type: One row per value

**Row label:** One small thing I'll do this week for [value]:

**Slider label:** How much does not drinking help with [value] now?

**Slider ends:** 0 = not at all / 10 = a lot

**Button:** Save

**Reply:** "Saved. This is why you stopped, on one screen. It shows on your SOS screen for 7 days."

**Reply when the slider is 3 or lower for every value:** "Thanks for being honest. Some things take longer to come back. Want to talk it through with your coach?"

**Buttons after this reply:** Message my coach / Done

**Dev note:** save as `values[]` {value, action, notDrinkingHelps, at}. The SOS line for 7 days, ahead of "Your top trigger": "For [value 1]: [action 1]".

## Ongoing 11: My plan if things go wrong

**Clinical basis:** Pre-planned lapse response [Marlatt and Gordon 1985]. Warning signs and early help [Witkiewitz and Marlatt 2004].

**Time:** 5 minutes.

Screen type: Three fields with chips

**Title:** My plan if things go wrong

**Body:** Most people never need this. Having it ready makes a slip smaller and shorter.

**Field 1 label:** If I drink, the first person I tell is...

**Field 1 default:** [support name]

**Field 2 label:** If I drink two days in a row, I...

**Field 2 chips:** Call my doctor / Book a coach call / Redo Day 6 and Day 7 / Go to a support group / Other

**Field 3 label:** My signs I'm heading back:

**Field 3 chips:** Skipping check-ins / Keeping alcohol at home / "Only one" thoughts / Hiding it from people / Feeling low for weeks / Going back to old places / Other

**Button:** Save my plan

**Reply:** "Saved. It sits in Tools. If your check-ins stop for a while, we'll show it to you."

**Dev note:** save as `relapsePlan`. Show it as a Home card when two planned check-ins in a row are missed (from Day 90). After a slip, Slip 5 shows "Your plan: tell [person]. If it's two days, [field 2]." M11 asks the user to check it once.

# When to see a doctor

## The doctor card

Screen type: Read card (2 cards, swipe). Shown on Day 7 (after 7.7b), from the mood card and from the ongoing rules. Always in Profile under "When to see a doctor".

**Top line in Profile:** Here's when to get extra help. Most people never need it. It's good to know.

**Top line on Day 7:** You've stopped. Here's when to get extra help in the weeks ahead.

**Card 1 title:** When to see a doctor or psychiatrist

**Card 1 body:**

Please book a doctor if any of these are true for you:

- You feel low, flat or hopeless most days, for 2 weeks or more.
- You feel worried, tense or on edge most days, for 2 weeks or more.
- You get panic attacks: sudden fear, a racing heart, or feeling you'll pass out.
- You still have trouble sleeping after 2 weeks without alcohol.
- You've ever had a fit (seizure) or seen things when you stopped drinking.
- You use other drugs, or take sleeping pills, anxiety pills or strong painkillers.
- You're pregnant, or trying to get pregnant.
- You keep slipping, even with a plan.

**Red box at the bottom of card 1:** Thoughts of hurting yourself, or that you'd be better off dead? Please talk to someone today.

**Button in the red box:** Get support now (opens the crisis card)

**Card 2 title:** What to ask your doctor

**Card 2 body:**

You don't have to know the answers. Take this list with you.

- "Is it safe for me to stop drinking at home?"
- "Is there a medicine to help with cravings?" Doctors use medicines like naltrexone and acamprosate. Your doctor decides if one is right for you.
- "I drink a lot. Should I take vitamin B1 (thiamine)?"
- "Should my liver be checked?"
- "How do my other medicines mix with alcohol, and with stopping?"
- "My mood, worry or sleep isn't getting better. What helps?"
- "Please check my liver blood test and my blood pressure now. I want to see them again in a month."
- "Is there a medicine to help me stay stopped?" (shown after "Add this question to my doctor list" on 6.3f)

**Buttons:** Find a clinic near me / Save this list / Got it

**Reply after "Save this list":** "Saved to your Profile, under 'When to see a doctor'."

**Safety note for the team:** the card never says a user should take a medicine. It names the medicines only as questions to ask. Naltrexone is not given to people who use opioid painkillers, and acamprosate needs a kidney check. The doctor makes that call [NICE CG115].

## The crisis card

Screen type: Emergency (calm colours, large text). Opens from the doctor card, from screen D.7, from the coach chat word list, and from a new row in the "I feel unwell" screen.

**New option on the "I feel unwell" screen, under the existing two:** I'm having thoughts of hurting myself

**Bottom button by entry point:** Back to setup (Day 0, returns to the mood card) / Back to Home (Slip 2c) / Back to my check (Day 28 check, returns to Question 3)

**Title:** You're not alone

**Body:**

Thank you for telling us. You matter, and you don't have to carry this on your own.

Please talk to someone now. These people are trained to help, day or night. The call is private.

**Big button:** Call [local crisis line]

**Second button:** Call my emergency contact ([contact name])

**Third button:** Call [local emergency number] if you are in danger right now

**While you wait:**

- Stay with someone, or go where there are other people.
- Put anything you might use to hurt yourself out of reach.
- Try not to drink any more right now. Alcohol makes these thoughts stronger and makes acting on them more likely.

**Footer:** LastSip does not replace a doctor.

**Dev note:** opening this card alerts the lead counsellor only if the user has agreed to coach support in Profile. The card itself never sends a message without the user tapping a button.

# Facts to check

For the medical advisor. Each claim below appears in this file with a source tag.

1. Writing down each drink helps people see their pattern and cut down (drink diary) [NIAAA Rethinking Drinking].
2. Testing a belief against real outcomes, and finding "permission-giving thoughts", are core methods in cognitive therapy for substance use (drink diary, Day 2, ongoing 3) [Beck et al. 1993].
3. Importance and confidence rulers, "why not a lower number" and looking at the gains of change are motivational interviewing methods (Day 0, Day 2, ongoing 8) [Miller and Rollnick 2013] [SAMHSA TIP 35].
4. Morning drinking, shaking in the morning, or 10 or more drinks a day suggest physical dependence and a risk when stopping suddenly (screen D.5) [NICE CG115] [ASAM 2020].
5. Drinking more before a quit day raises the risk of withdrawal symptoms when stopping (screen D.6) [ASAM 2020].
6. Mood often lifts in the first weeks after stopping, and low mood that lasts more than 2 weeks should be checked (screen D.7) [NICE CG115].
7. High-risk situations (places, people, feelings, times) are the starting point of relapse prevention (Day 1) [Marlatt and Gordon 1985] [Monti et al. 2002].
8. People whose social network supports their change do better (Day 3) [Litt et al. 2007] [NICE CG115].
9. Changing the home to remove cues helps in early abstinence (Day 4) [Marlatt and Gordon 1985] [Monti et al. 2002].
10. If-then plans help people act on their goals in the moment (Day 5, Day 7) [Gollwitzer 1999].
11. Coping plans for high-risk moments are core to relapse prevention (Day 5, Day 6, ongoing 5) [Marlatt and Gordon 1985].
12. Fixed wake time, getting out of bed after about 20 minutes awake, and a sleep diary are parts of CBT for insomnia (Day 6, ongoing 2) [Edinger et al. 2021 AASM].
13. Sleep often improves in the weeks after stopping alcohol (ongoing 2) [NIAAA].
14. A safety and support plan for the first day lowers early risk (Day 7) [NICE CG115] [ASAM 2020].
15. Watching an urge rise and fall without acting on it is a core skill of mindfulness-based relapse prevention (Day 6 test run, ongoing 1) [Bowen et al. 2014 MBRP].
16. Mixing sleeping pills with alcohol is dangerous (ongoing 2) [NIAAA Harmful Interactions].
17. Planning enjoyable and meaningful activities lifts mood (ongoing 4) [Lejuez et al. 2011 BATD-R].
18. A slip often follows a chain of small choices that seemed harmless, and seeing a slip as a lesson lowers the chance of full relapse (ongoing 6) [Marlatt and Gordon 1985].
19. Structured problem solving helps with stress (ongoing 7) [D'Zurilla and Goldfried 1971].
20. If low mood or anxiety stays after 3 to 4 weeks without alcohol, it needs its own assessment (ongoing 8, doctor card) [NICE CG115].
21. Medicines such as naltrexone and acamprosate help some people stay off alcohol, and a doctor decides who gets them (doctor card) [NICE CG115].
22. Naltrexone is not used with opioid painkillers, and acamprosate needs a kidney check (doctor card team note) [NICE CG115].
23. Heavy drinkers at risk benefit from vitamin B1 (thiamine), decided by a doctor (doctor card) [NICE CG100].
24. A past withdrawal fit, or seeing things on stopping, raises the risk of severe withdrawal (doctor card) [ASAM 2020] [NICE CG115].
25. Doctor card criteria: low mood or worry for 2 weeks or more, panic attacks, trouble sleeping after 2 weeks without alcohol, other drugs or sedative medicines, pregnancy, repeated slips (doctor card) [NICE CG115] [advisor to confirm the 2-week cut-offs].
26. Alcohol makes thoughts of self-harm stronger and acting on them more likely (crisis card) [NICE NG225] [WHO 2014 Preventing suicide].
27. Pregnant women who are not dependent are safe to stop drinking at once, and are advised not to drink at all (`pregnant_stop_now` lines) [NHS].
28. Pregnant women who are dependent need medical help to stop (`pregnant_dependent` lines) [NICE CG115].
