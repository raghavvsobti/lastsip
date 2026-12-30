# LastSip: full scripts

LastSip is a 7-day quit-alcohol app. This is the word-for-word copy (version 3) for the team to record and build from. It follows the scope-of-work doc "Quit alcohol in 7 days: scope of work", fixes every point in the independent review, and applies drafts A to F of the 5-viewpoint review (see content/CHANGES_v3.md). Lines marked `[advisor]` need a named doctor's sign-off before launch.

## Notes for the team

- **Source tags.** Text in square brackets with a source name, like [WHO 2024], is for the medical advisor. Do not read it aloud. On fact cards, turn it into the source link.
- **Placeholders.** Text in square brackets without a source name is personal data the app fills in. The full list is in the "Craving scripts" section.
- **No spoken placeholders.** Recorded voice lines never contain personal data. Personal data appears in on-screen text only.
- **Voice speed.** About 130 spoken words per minute. "(pause 2s)" means 2 seconds of silence. Pauses are counted in the scene time.
- **Standard drink picture text (all countries):** see "Drink picture: What counts as one drink?" under screen 0.2. Keep 10 g as the unit everywhere.
- **Sharing.** Above every share button, show: "This card goes to whoever you share it with. Your name and drinking stay private." Share cards carry no app name by default. A tick box under the card reads: "Add the LastSip name to this card." It is unticked every time. The owner has not decided on the footer yet, so this file uses the safer default: off, opt-in each time.
- **Private notifications.** In Profile, "Private notifications" is On by default. When On, the lock screen shows only the private text of each push (see "Push notifications"). The full text shows only when the user opens the alert in LastSip.
- **Sources.** Every health fact needs a source: WHO (including IARC), NHS, NICE, NIH (including NIAAA and NIDA), CDC, a national clinical guideline (ASAM, AASM, SAMHSA), or a peer-reviewed study or standard clinical textbook.
- **Baby flags and routes.** Safety routes are `safe`, `check`, `withdrawal` and `medicine`. S7 sets one of six baby flags. See "Baby flags" under screen 0.4b, and the routing table in exercises_integration_v2.md section 7. `already_stopped` (screen 0.2n) is set for users who stopped before Day 0.
- **Medical sign-off.** Every line marked with a source tag needs the medical advisor's check before launch. A list of facts to check is at the end of this file.
- **Day opening rule.** The next day opens 12 hours after the last day is done. Day 7 opens at 00:00 on `plan.day7Date`, never sooner than 12 hours after Day 6 is done. If `plan.day7Date` is empty, Day 7 opens 12 hours after Day 6 is done. If the user's lock names an event ("I've talked to a doctor" for `pregnant_stop_now`, "I'm home" for 0.4b-plan option 2), Day 7 opens at the later of the two. A slip redo opens Day 7 12 hours after the redo of Day 6 is done.
- **Push cap.** At most 2 scheduled pushes a day, from Day 0. Safety pushes always send and count toward the cap. If two safety pushes fall on one day, both send.

### Videos: Sam and variant rules

Character bible for the illustrator, the voice director and the writers.

- Name: Sam. Age: about 34. Works full time in an office job.
- Look: the current flat figure, kept close to the frames already made. Short hair, grey-green jumper, dark trousers. No beard, no make-up, no gendered clothes or jewellery.
- Pronouns: none. The voice-over always says "Sam", never "he", "she" or "they". This keeps Sam open to every user, and avoids "they" sounding like a group.
- Home: lives with a partner, Jo. No children. This lets Day 4 show weekend mornings for people without kids, and lets parents see themselves in the "people you love" scenes through the voice-over, not the pictures.
- Friends: Maya (Sam's closest friend, later Sam's support person) and Theo (the friend who pushes). Cast Jo, Maya and Theo as a mix of men and women and skin tones, so every video shows women and men.
- Drinking: a beer or wine most weekday evenings after work, and more at the weekend. This covers both the after-work drinker and the weekend drinker.
- Arc: Day 1, Sam says "Only one tonight" and has four. Day 2, Sam thinks a drink helps with stress. Day 3, Sam gets a blood pressure check. Day 4, Sam loses Saturday mornings, then gets them back. Day 5, Sam's first no at dinner, a few weeks after Day 7. Day 6, Sam on the first free evening. Day 7, Sam pours the drink away, and feels both relief and doubt. Day 30, Sam slips at a wedding, tells Maya the same day, and starts again the next morning.
- Art rules: Sam never looks drunk, ugly or pitiful. Sad scenes show tiredness, not shame. Drinks are never shown as glamorous: no slow-motion pours of alcohol, no glowing glasses, no tasty-looking close-ups of a first sip (Day 7 sip scenes stay on the face).
- Replace every "the person from Day 1" and "the person from earlier days" with Sam. The poster frame for each video shows Sam.

Variant voice-overs, rule for every video: when a user matches more than one variant, use the first match in this order: 1. any baby flag or `already_stopped` (the no-drink variant). 2. the `withdrawal` route variant. 3. the `medicine` and `_dependent` doctor variant. 4. the default. A user with a baby flag or `already_stopped` never hears "have your drink as normal", "keep your drinking as it is now" or "Don't pour it out yet". For the 3.1 and 4.3 scene 9 doctor lines, `_dependent` flags keep the doctor variant ("With your doctor's help..."), because it has no drinking instruction. `already_stopped` always gets the `_stop_now` variant.

# Day 0

Goal: welcome the user, learn about their drinking, and keep them safe.

Dev note: Day 0 screen order (B, A18): 0.0a, 0.0b, 0.1, 0.2 (with 0.2n after "Never"), 0.2r, 0.3, 0.3b, then the screen for the route (0.4a, 0.4b, 0.4c or 0.4d), 0.5, 0.5b, 0.5c, 0.6, 0.6r (when shown), 0.6d, 0.6e, 0.6b, 0.6c, 0.7. Routing rules: exercises_integration_v2.md section 7.

## 0.0a Age check

Screen type: Form (first screen after install)

**Title:** How old are you?

**Field:** Date of birth (day / month / year)

**Button:** Next

**Reply if under 18:** "Sorry, LastSip is for adults 18 and over. If you are worried about drinking, please talk to a doctor, a school nurse or an adult you trust."

**Button:** Close

Dev note: store nothing for users under 18.

## 0.0b Your data

Screen type: Read card with tick box

**Title:** Your data stays private

**Body:**

You'll tell us about your drinking and your health. We treat this as health data.

- We keep it safe and never sell it.
- Only you see your answers.
- Your coach sees your chats with them, and nothing else.
- Delete everything at any time, in Profile.

**Link:** Read our privacy policy

**Tick box:** I agree to LastSip using my answers to give me help.

**Button:** I agree

## 0.1 Welcome

Screen type: Read card

**Title:** Welcome to LastSip

**Body:**

People come here for many reasons. A rough morning. A comment from someone you love. A number on the scale. Or a quiet thought: drinking has turned into a habit, and you wonder how life feels without it.

Every reason is a good reason to be here. You don't need to have decided anything yet.

If drinking scares you, you're in the right place too. We check your safety first. We tell you straight away if you need a doctor.

Here is how it works. One lesson a day for 7 days. About 20 minutes a day. Day 7 takes about 30. Pause any time. We save your place.

You don't have to stop today. Keep your drinking as it is until Day 7. No need to drink more, either.

Each day, you test one belief about alcohol against your own life.

On Day 7, you have one last drink. Then you start life as a non-drinker. The choice stays yours the whole way.

If you're pregnant, trying for a baby or breastfeeding, we ask about it in a moment. We help you plan the safest way to stop.

First, a few quick questions to keep you safe.

**Small print:** LastSip does not replace a doctor.

**Button:** Let's start

Dev note: the baby line is the merged line (X20). The time figure is the one figure used everywhere: about 20 minutes a day, Day 7 about 30.

## 0.2 Your drinking

Screen type: Quiz (one question per screen)

**Intro text:** Three quick questions. Doctors all over the world use them [Bush 1998] [Bradley 2007]. There are no wrong answers. Be honest. Only you see this.

**Question 1:** How often do you have a drink with alcohol in it?

- Never
- Once a month or less
- 2 to 4 times a month
- 2 to 3 times a week
- 4 or more times a week

**Next screen after "Never":** 0.2n (below).

**Question 2:** On a day when you drink, how many drinks do you have?

Helper text: Tap the picture to see how many drinks are in your usual glass, bottle or pint.

- 1 or 2
- 3 or 4
- 5 or 6
- 7 to 9
- 10 or more

**Question 3:** How often do you have 6 or more drinks in one go?

- Never
- Less than once a month
- Once a month
- Once a week
- Every day or almost every day

**Next screen after Question 3:** 0.2r Your result.

Score bands: 0 to 2, 3 to 7, 8 to 12. These use the lower (women's) AUDIT-C cut-off of 3 for everyone, because the app does not ask sex. Medical advisor signs off.

**Button:** Next

### Drink picture: What counts as one drink?

Opens from 0.2 Question 2, D.2, 0.6 field 2 and the 0.6 link "What is a standard drink?".

**Picture title:** What counts as one drink?

**Picture text:**

One drink has about 10 grams of alcohol [WHO]. It is a small glass of beer (250 ml). Or a small glass of wine (100 ml). Or one shot of spirits (30 ml).

Most drinks hold more than one. Here is how to count:

- A small bottle of beer (330 ml): about 1 and a third drinks
- A pint of beer: about 2 drinks
- A 500 ml strong beer (8%): about 3 drinks
- A normal glass of wine (175 ml): about 2 drinks
- A large glass of wine (250 ml): about 2 and a half drinks
- A bottle of wine (750 ml): about 7 and a half drinks
- A bottle of spirits (700 ml): about 22 drinks

Add them up. Your best guess is fine.

**Picture button:** Got it

Dev note: the picture shows rounded values. The 0.6 stepper values (1.3, 2, 3, 1.8, 2.5, 7.5, 1, 22) do the maths (X2). Each launch country checks the list against its own pour sizes and ABV `[advisor]`. Keep 10 g as the unit everywhere.

### 0.2n Which fits you best?

Shown after "Never" on Question 1.

Screen type: Single-select cards

**Title:** Which fits you best?

**Options:**

- I stopped drinking in the last 3 months.
- I stopped a while ago, and I want to stay stopped.
- I don't drink. I'm here for someone else, or to look around.

**Button:** Next

**Reply after option 1 or 2:** "Well done for stopping. LastSip helps you stay stopped. A few more questions first, to keep you safe."

**Reply after option 3:** "Thank you for caring. LastSip is a 7-day course for people who drink and want to stop. Share it with someone, or read how to help someone you're worried about."

**Buttons after option 3:** Share LastSip / How to help someone

Dev note: options 1 and 2 set `already_stopped` and store `stopDate`, then show "When was your last drink?". Option 3 stores nothing and ends Day 0. Full `already_stopped` rules: exercises_integration_v2.md section 7.

### 0.2n When was your last drink?

**Title:** When was your last drink?

**Field:** Date picker (no later than today)

**Helper:** Your best guess is fine. We count your days free from this date.

**Button:** Next

**Line on top of 0.2 Questions 1, 2 and 3, when the last drink was in the last 7 days:** Answer for a normal week before you stopped.

Dev note: last drink in the last 7 days: ask 0.2 Questions 1, 2 and 3 again with the line above, then 0.2r and S1 to S9b, and run the full routing. Last drink 8 or more days ago: skip 0.2 Questions 2 and 3, 0.2r and S1 to S3. Ask S4 to S9b.

### How to help someone

Opens from "How to help someone" on 0.2n.

Screen type: Read card

**Title:** How to help someone who drinks

**Body:**

1. Pick a calm time, when they are sober.
2. Say what you've seen, kindly. "I've noticed you drink most nights. I'm worried about you."
3. Talk about how you feel. Don't call them names or labels.
4. Offer help. "Want me to come with you to a doctor?"
5. Don't expect one talk to change things. Ask again in a few weeks.
6. Look after yourself too. Support groups for families exist in many countries.

If they drink every day, tell them not to stop all at once without a doctor. For some people, stopping suddenly is dangerous [NHS].

**Buttons:** See helplines near me / Share LastSip with them

Dev note: "See helplines near me" opens the clinic and helpline list in Profile. How-to-help steps follow NIAAA and SAMHSA family guidance `[advisor]`.

## 0.2r Your result

Screen type: Result card (one screen, after 0.2 Question 3)

**Top of the card, all bands:** a bar from 0 to 12 in three zones, with a marker at the user's score.

**Zone labels:** 0 to 2 "Lower" / 3 to 7 "Above the health line" / 8 to 12 "High"

**Title:** Your score: [AUDIT-C score] out of 12

**Top line for `already_stopped` (stop in the last 7 days), all bands:** This score is for how you drank before you stopped.

**Body, score 0 to 2:**

Thank you for answering.

Your score sits below the line doctors use to flag a health risk [Bush 1998] [Bradley 2007].

Lower is better. Even so, no amount of alcohol is risk-free for health [WHO 2023].

You have less to undo. This week asks one question. How does your life look and feel when you don't drink at all?

What you do with the answer is your choice.

**Body, score 3 to 7:**

Thank you for being honest.

Doctors use a score of 3 for women and 4 for men as the line for a health risk [Bush 1998] [Bradley 2007]. Yours is [AUDIT-C score].

At this level, alcohol raises your risk of high blood pressure, liver disease and at least 7 kinds of cancer. The risk goes up with each drink [WHO 2023].

Weekend drinks count too. A few big nights a month add up.

The best thing for your health is to stop. You're early, and your body starts to repair within weeks. In one study, regular drinkers who stopped for one month saw their blood pressure go down and lost a little weight [Mehta 2018].

You're here, and you're already doing something about it. The choice is yours. This week gives you the facts to make it.

**Swap for `already_stopped`, band 3 to 7:** "The best thing for your health is to stop." becomes "Stopping was the best thing for your health."

**Body, score 8 to 12:**

Thank you for being honest. Not everyone finds this easy.

Your score is in the top band. Your answers show heavy drinking [Bush 1998]. This is not a judgement. It is a number, and numbers change.

At this level, alcohol raises your risk of high blood pressure, liver disease and at least 7 kinds of cancer [WHO 2023].

The good news: the body starts to repair when drinking stops. Fatty liver often goes back to normal within weeks [NHS].

The next questions check how to make your stop safe. For some people, stopping all at once isn't safe, and a doctor helps them stop safely [NHS].

**Line at the bottom, all bands (world norm):** Did you know? About half of men and about 2 in 3 women in the world did not drink any alcohol in the past year [WHO 2024].

**Line at the bottom for users in the UAE (replaces the world line once the advisor confirms a figure):** Did you know? In the UAE, [advisor: share of adults who did not drink in the past year, from the WHO country profile] adults did not drink any alcohol in the past year.

**Button:** Next

Dev note: this card replaces the three replies after Question 3. It does not route (routing: exercises_integration_v2.md section 7). Never render the UAE line while the figure field is empty `[advisor]` (gate). Hide 0.2r for `already_stopped` users with `stopDate` 8 or more days ago.

## 0.3 Safety check

Screen type: Quiz (one question per screen)

**Intro text:** Now a few quick questions. They keep you safe. For some people, stopping alcohol all at once is dangerous. For most people, it is safe. These questions tell us which group you are in. Please answer honestly. Only you see your answers.

**S1:** Do you ever drink in the morning to feel normal, or to steady your nerves?

Options: Yes / No

**S2:** When you go without a drink, do your hands shake, or do you sweat a lot?

Options: Yes / No

**Helper under S1, S2 and S3 for `already_stopped` (stop in the last 7 days):** Answer for the weeks before you stopped.

**S3:** Think of the last time you went 2 days in a row with no alcohol. How did you feel?

- I felt fine, or a bit restless
- I slept badly, but felt fine in other ways
- I had shaking, sweating, a racing heart, or felt sick
- I haven't gone 2 days without a drink in a long time

**S4:** Have you ever had a fit (seizure) when you stopped drinking? Or seen or heard things no one else saw or heard?

Options: Yes / No

**S5:** Have you ever needed a detox, or been in hospital because you stopped drinking? This includes a bad confusion doctors call DTs.

Options: Yes / No

**S6:** Do you have any of these? Tick each one you have.

Options: Liver problems / Heart problems / Epilepsy / A mental health condition / None of these

**Helper under S6:** Tick it if a doctor told you, or if you take medicine for it.

**S7:** Are any of these true for you right now? Tick each one you have.

Options: I'm pregnant / I'm trying to get pregnant / I'm breastfeeding / None of these

**S8:** Do you take sleeping pills, calming pills like diazepam, or strong painkillers like codeine, tramadol or morphine?

Options: Yes / No

**Helper under S8:** Count them if you take them most days, from a doctor or not.

**S8b:** Do you take medicine for your mood, like an antidepressant?

Options: Yes / No

**S9:** Do you use any other drugs, like cannabis, cocaine, speed or heroin?

Options: Yes / No

**S9b (shows only after S9 = Yes):** Do you use heroin, other opioids, or sleeping or calming pills from outside a doctor, on most days?

Options: Yes / No

**Reply after "Yes" or any ticked box (other than "None of these"):** "Thank you for telling us. This helps us keep you safe."

**Reply after "No" or "None of these":** "Thanks. Next question."

**Reply after S3, first or second option:** "Thanks. Next question."

**Reply after S3, third or fourth option:** "Thank you for telling us. This helps us keep you safe."

**Button after the last question:** Next

Dev note: S3 shows only when 0.2 Question 1 is "2 to 3 times a week" or "4 or more times a week". `already_stopped` 8 or more days ago skips S1 to S3. S8 includes gabapentin and pregabalin in the dev list of sedative medicines `[advisor]`. S3 option 2 sets `sleep.hardWithout = true` (6.3 card shows first on Day 6, no route change). Map: old Q2 to S1, old Q3 to S2, old Q5 to S4, old Q6 to S6, old Q7 to S7, old Q8 to S8 and S8b, old Q9 to S9 and S9b. Old Q1 and Q4 are gone.

## 0.3b Your mood

Screen type: Quiz (one question per screen)

**Intro text:** Four quick questions about how you feel. Think about the last 2 weeks.

**Question 1:** In the last 2 weeks, how often have you had little interest or joy in doing things?

**Question 2:** In the last 2 weeks, how often have you felt down, sad or hopeless?

**Question 3:** In the last 2 weeks, how often have you felt nervous, anxious or on edge?

**Question 4:** In the last 2 weeks, how often have you been unable to stop or control worrying?

**Answer options (all four):** Not at all / On some days / On more than half the days / Nearly every day

**Link under every question:** Thoughts of hurting yourself? Get support now (opens the crisis card, see Emergency screen)

**Button after the last question:** See my result

Dev note: Questions 1 and 2 are PHQ-2 [Kroenke 2003]. Questions 3 and 4 are GAD-2 [Kroenke 2007]. Score each answer 0, 1, 2 or 3 in the order shown. The cut-off is 3 for each pair. Mood and worry scores never change the route and never close Day 7. Store `mood.recheckFreeDay = 28` (28 days after the last drink, see the Day 28 check).

### One more question (Questions 1 and 2 add up to 3 or more)

Screen type: Quiz (one answer)

**Title:** One more question

**Body:** We ask everyone with answers like yours. Your answer stays private.

**Question:** In the last 2 weeks, have you had thoughts you'd be better off dead, or of hurting yourself?

**Options:** Yes / No / I'd rather not say

**Reply if "Yes":** opens the crisis card. The card shows a button at the bottom: "Back to setup". It returns to the mood card.

**Reply if "No":** "Thank you for answering. Let's look at your result."

**Reply if "I'd rather not say":** "It's okay. If dark thoughts come, help is here day or night."

**Buttons after "I'd rather not say":** See where to get help (opens the crisis card) / Continue

Dev note: Day 0 goes on after the crisis card. The lead counsellor alert follows the consent rule on the crisis card `[advisor]`.

### Mood card (Questions 1 and 2, or Questions 3 and 4, add up to 3 or more)

Screen type: Read card

**Title:** Let's look after how you feel too

**Body (low mood part, when Questions 1 and 2 add up to 3 or more):**

Thank you for answering. Your answers show your mood has been low for a while.

This is common when drinking is part of life. It is not your fault, and it is not a weakness.

**Body (worry part, when Questions 3 and 4 add up to 3 or more):**

Your answers show a lot of worry. Worry and drinking feed each other. Alcohol calms worry for a short while. Then the worry comes back, often stronger [NIAAA].

**Body (always, after the parts above):**

Please talk to a doctor about this. Low mood and worry have good treatments. You don't have to wait until you stop drinking to get help.

For many people, mood and worry ease in the first 3 to 4 weeks without alcohol. If they don't, they need their own help. We check in with you again in 4 weeks [NICE CG115].

Keep going with LastSip as well. The two go well together.

**Red box at the bottom:** Thoughts of hurting yourself? Please talk to someone today.

**Button in the red box:** Get support now (opens the crisis card)

**Buttons:** Find a clinic near me / Continue

Dev note: NICE CG115 section number (1.3.8) `[advisor]`.

## 0.4a Safe to continue

Shown when `safety.route = safe` (routing table, exercises_integration_v2.md section 7). A `safe` user with a `trying_stop_now` or `bf_stop_now` flag sees the A7 top line above this body.

Screen type: Read card

**Title:** Good news

**Body:**

Your answers show you are able to follow this program at home.

Do one lesson a day. After Day 7, watch for danger signs for one week. We show you what they are.

If you ever feel unwell, tap the red SOS button on the Home screen. Then tap "I feel unwell".

**Button:** Continue

## 0.4b See a doctor first

Shown when `safety.route = withdrawal` or `medicine`. Old Questions 6 to 9 alone no longer reach 0.4b. `already_stopped` users on `withdrawal` with `stopDate` in the last 7 days see 0.4d in place of 0.4b.

Screen type: Read card with buttons

**Title:** Please see a doctor first

**Extra line at the top when S8 = Yes:** You take medicine for sleep, calm or strong pain. Keep taking it the way your doctor said. Don't take more of it to get through a day without alcohol.

**Extra line at the top when S9 = Yes:** Using other drugs as well as alcohol makes stopping riskier. Tell your doctor about every drug you use, so they plan a safe way to stop.

**Extra line at the top when S6 includes liver problems or heart problems:** Stopping alcohol is good for your liver and your heart. Your doctor helps you do it safely.

**Body A (withdrawal route):**

Your body has got used to alcohol. This is not your fault. It happens when someone drinks a lot on most days.

For you, stopping all at once is not safe. In some people it brings fits (seizures), or a serious confusion called DTs. Without treatment, this kills some people [NHS] [NICE CG100].

A doctor makes this much less likely. They give you medicine to help you stop, and they check on you. This is called a detox. It is common, and doctors do it every day.

**Body A, first paragraph for users routed only by S4 or S5 (replaces "Your body has got used to alcohol... most days."):** You had a fit, DTs or a detox when you stopped before. This raises the risk the next time you stop. This is not your fault.

**Body B (medicine route, and no withdrawal route):**

You take medicine or drugs which slow down the brain. Alcohol adds to them. Together, they slow your breathing [NIAAA].

Stopping alcohol is good for you. A doctor makes it safe. Some medicines need a new dose when you stop drinking `[advisor]`. Some people start to use more of them in place of alcohol. A doctor plans this with you.

**Plan, Body A:**

Here is your plan:

1. Do one lesson a day. Keep drinking your usual amount until a doctor has a plan with you. Don't drink more, and don't stop on your own.
2. See a doctor this week. Show them your doctor summary. It takes 10 seconds.
3. Your doctor sets your stop day. Day 7 opens on the day your doctor's plan says.

**Plan, Body B:**

Here is your plan:

1. Do one lesson a day. If you want to stop drinking before you see your doctor, it is safe to do so. Don't stop or change your medicine on your own.
2. See a doctor this week. Show them your doctor summary.
3. Day 7 opens once you tell us your doctor's plan. On Day 7, you do the lesson without a drink.

**Line under the plan (both bodies):** Day 7 stays closed until you tell us what your doctor said.

**Buttons:**

- Show my doctor summary
- Find a clinic near me
- I've talked to a doctor
- Remind me later

**Link under the buttons:** Hard to get a doctor?

**After "Show my doctor summary":** Opens the doctor summary (below).

**After "Find a clinic near me":** Opens the clinic and helpline list for the user's country (see "Profile tab"). Top line: "Here are places near you that help people stop drinking safely. Many helplines are free to call."

**After "I've talked to a doctor":** Opens 0.4b-plan "What did your doctor say?".

**After "Remind me later" (first tap):** "No problem. We'll remind you in 3 days. Days 1 to 6 stay open for you. Please don't stop drinking all at once before you talk to a doctor." (Push text: see "Doctor reminder" under Push notifications.)

**After "Remind me later" (first tap), Body B users:** "No problem. We'll remind you in 3 days. Days 1 to 6 stay open for you."

**After "Remind me later" (second tap onward):** Opens 0.4b-help "Hard to get a doctor?".

Dev note: Body A wins when both routes apply. The S8 and S9 extra lines still show on top. "Do not stop suddenly" and "keep drinking" lines across the app show only for `withdrawal`, never for `medicine`, `check` or `safe`, and never for `already_stopped`. Baby flags replace lines as set out under "Baby flags". Doctor reminder push: every 3 days for `withdrawal` and `medicine`, daily for `pregnant_dependent` and `bf_dependent`, every 3 days for `trying_dependent`.

### Baby flags (safety S7)

Six flags. Pick one kind with this order: pregnant, then breastfeeding, then trying. `_dependent` = the user is on the `withdrawal` route (including D.5 and the slip rule). `_stop_now` = all others.

| Flag | 0.4b or 0.4c top line | Replacement line | 7.0a body |
|---|---|---|---|
| `pregnant_stop_now` | You're pregnant, so the safest choice is to stop drinking now. Your answers show it is safe for you to stop today. Please tell your doctor or midwife this week you have been drinking. | You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife. | You've done Days 1 to 6. Well done. Before Day 7, please see your doctor or midwife. Keep not drinking. When they have seen you, come back and tap "I've talked to a doctor". |
| `pregnant_dependent` | You're pregnant, so the goal is to stop drinking soon, with help. If you drink a lot, stopping all at once is hard on your body and your baby. Please see a doctor or midwife in the next day or two. They help you stop safely. | You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two. | You've done Days 1 to 6. Well done. Please see your doctor or midwife today or tomorrow. When you have their plan, tap "I've talked to a doctor". |
| `trying_stop_now` | You're trying for a baby, so the safest choice is no alcohol from now on. Your answers show it is safe for you to stop today. Tell your doctor you're stopping. | You're trying for a baby, so the safest choice is no alcohol. If you find it hard, tell your doctor. | (no lock, 7.0a does not show) |
| `trying_dependent` | You're trying for a baby, so the goal is to stop drinking soon, with help. If you drink a lot, stopping all at once is not safe. Please see a doctor this week. They help you stop safely. | You're trying for a baby, so follow your doctor's plan for stopping. If you haven't seen them yet, please go this week. | You've done Days 1 to 6. Well done. Before Day 7, please see a doctor. When you have their plan, tap "I've talked to a doctor". |
| `bf_stop_now` | You're breastfeeding, so the safest choice is no alcohol. Your answers show it is safe for you to stop today. Tell your doctor, midwife or health visitor you're stopping. | You're breastfeeding, so the safest choice is no alcohol. If you do drink, wait 2 to 3 hours for each drink before you feed. `[advisor]` | (no lock, 7.0a does not show) |
| `bf_dependent` | You're breastfeeding, so the goal is to stop drinking soon, with help. If you drink a lot, stopping all at once is not safe. Please see a doctor in the next day or two. They help you stop safely. | You're breastfeeding, so follow your doctor's plan for stopping. If you haven't seen them yet, please go in the next day or two. | You've done Days 1 to 6. Well done. Please see your doctor today or tomorrow. When you have their plan, tap "I've talked to a doctor". |

1. The replacement line replaces every "keep drinking as normal", "keep drinking as you do now", "carry on as you normally would", "have your drink", "no need to stop yet" and "do not stop suddenly" line. The `bf_stop_now` line also replaces the next-morning test task (2.3) and any "tonight's drink" line.
2. All six flags use the no-drink Day 7. "Do it with a drink" never shows.
3. Day 7 lock: a baby flag never removes a route lock. On the `medicine` route, every baby flag waits for a 0.4b-plan outcome. The `_dependent` flags follow 0.4b-plan in full. Off the `medicine` and `withdrawal` routes, `pregnant_stop_now` opens after "I've talked to a doctor", and `trying_stop_now` and `bf_stop_now` have no lock.
4. The 6.5 "Don't buy a drink" line and the hidden Day 6 task item apply to all six flags.
5. The words "You're pregnant" never show to a user who ticked only "trying" or only "breastfeeding". "Your baby" shows only for `pregnant_*` and `bf_*`.
6. Flag words in other sections: "`pregnant_stop_now`" voice variants play for all `_stop_now` flags and `already_stopped`. "`pregnant_dependent`" variants play for all `_dependent` flags. "Both pregnancy flags" lines (no drink tonight, no-drink variants) cover all six baby flags plus `already_stopped`.
7. Pregnant users see the clinic or hospital option first on 0.4b-plan.
8. `already_stopped` users who are not on the `withdrawal` route see this line in place of every "keep drinking" line: "You've already stopped. Keep going. Today's lesson helps you stay stopped." A baby flag line wins when both apply. On the `withdrawal` route, this line never shows.

### 0.4b-plan What did your doctor say?

Replaces the old "I have seen a doctor" confirm screen.

Screen type: Quiz (one answer), then a date picker

**Title:** What did your doctor say?

**Body:** Pick the one closest to your plan. A doctor, a nurse or an alcohol service all count.

**Options:**

1. Stop on a set day, with medicine to help me
2. Stop in a clinic or hospital
3. Cut down slowly first, then stop
4. It's safe for me to stop on my own
5. I don't have a plan yet
6. I haven't talked to a doctor yet

**Line under the options:** Be honest here. This answer keeps you safe. Nobody else sees it.

**After option 1, question:** Which day is your first day with no alcohol?

**After option 1, field:** Date picker. Button under it: "I don't know yet"

**After option 1, reply with a date:** "Good. Day 7 opens on [date], in the no-drink version. Take your medicine exactly as your doctor said. Have your last drink when your doctor's plan says, not before."

**After option 1, reply with "I don't know yet":** "Okay. Day 7 stays closed until you set the day. Tap 'Set my stop day' on Home when you know."

**After option 2, question:** Which day do you go in?

**After option 2, field:** Date picker. Button under it: "I don't know yet"

**After option 2, reply with a date:** "Good. Keep drinking your usual amount until you go in, unless the clinic tells you something else. Don't drink more. When you're home, tap 'I'm home' on Home. Day 7 opens then, in the no-drink version."

**After option 2, reply with "I don't know yet":** "Okay. Keep drinking your usual amount until you go in. Don't drink more. Tap 'Set my clinic day' on Home when you know."

**After option 3, question:** Which day is your last drink in the plan?

**After option 3, field:** Date picker. Button under it: "I don't know yet"

**After option 3, reply with a date:** "Good. Follow your doctor's amounts each day. Day 7 opens on [date], in the no-drink version. Shaky, sweaty or sick while you cut down? Call your doctor."

**After option 3, reply with "I don't know yet":** "Okay. Follow your doctor's amounts each day. Day 7 stays closed until you set your stop day. Tap 'Set my stop day' on Home when you know."

**After option 4:** "Good. Day 7 opens for you when you reach it. Watch for the danger signs for one week after your last drink. We show you what they are."

**After option 5:** "Please ask your doctor for a plan. Day 7 stays closed until you have one. Days 1 to 6 stay open for you."

**Buttons after option 5:** Show my doctor summary / Find a clinic near me / Back

**After option 6:** Opens 0.4b-help "Hard to get a doctor?".

**Home card, options 1 and 3 with a date:** Your stop day: [date]. Day 7 opens in the morning.

**Home button, options 1 and 3 with "I don't know yet":** Set my stop day

**Home buttons, option 2:** Set my clinic day, then "I'm home" from the clinic date onward

**Home line, option 3, daily until the stop day:** Today: follow your doctor's amount.

**Home card when an A8 date passes and Day 6 is not done:** Your stop day has passed. Set a new one?

**Button on this card:** Set my stop day

Dev note: outcomes, Day 7 open times and versions are in exercises_integration_v2.md section 7 (A8 table). Date pickers: today to today + 60 days. Every date writes `plan.day7Date`. For `recentStop` users from 0.4d, option 4 opens Day 7 in the no-drink version. The user changes the answer any time from Profile, "My doctor's plan".

### 0.4b-help Hard to get a doctor?

Opens from the 0.4b link, the second "Remind me later" tap, 0.4b-plan option 6, 7.0a and D.5.

Screen type: Read card with buttons

**Title:** Hard to get a doctor?

**Body:**

Many people wait for a doctor. Here is how to stay safe until you see one.

1. Call a free alcohol helpline today. They help you find a detox near you.
2. Ask a pharmacist. They help you find a service and check your medicines. Ask them about vitamin B1 (thiamine).
3. Try an online or phone doctor, if your area has one.
4. Keep drinking your usual amount until someone has a plan with you. Don't drink more.
5. If you have to stop all at once (you run out, or you're ill), watch for shaking, sweating or confusion. If they come, tap SOS, then "I feel unwell".

Please don't stop all at once on your own. For you, a sudden stop is not safe.

**Line for `already_stopped` (replaces lines 4 and 5 and the last paragraph):** You've already stopped. Don't drink to ease the shakes. Call a doctor first. `[advisor]`

**Line for the `medicine` route (replaces lines 4 and 5 and the last paragraph):** Stopping alcohol is safe for you. Don't stop or change your medicine on your own.

**Buttons:** Call a helpline / Find a clinic near me / Show my doctor summary / Back

Dev note: shown to the `withdrawal` route (and `_dependent` baby flags), `already_stopped` and `medicine` as above. Helpline row per country comes from the clinic list (UK: Drinkline. US: SAMHSA National Helpline). The "online doctor" line hides where the clinic list has no telehealth entry. Thiamine advice via a pharmacist `[advisor]`.

### Doctor summary

Opens from 0.4b, 0.4c, 0.4d, 0.4b-plan option 5, 0.4b-help, the doctor card (Profile) and D.5.

Screen type: Summary card (large text, opens full screen)

**Title:** Show this to your doctor

**Body:**

I am using LastSip to stop drinking.

- AUDIT-C score: [score] out of 12
- Drinks on a usual drinking day: [0.2 Q2 answer] (one drink = 10 g of alcohol)
- Drinks in a usual week: [drinks per week]
- Days I drink: [0.2 Q1 answer]
- After 2 days without alcohol: [S3 answer, or "Not asked"]
- Safety answers: [every Yes answer and ticked box from S1 to S9b, in plain words]
- Mood (PHQ-2): [score] out of 6. Worry (GAD-2): [score] out of 6.
- My planned stop day: [date, or "Not set"]

Please help me plan a safe stop. I'd like to ask about:

- Medicine to help me stop safely
- Vitamin B1 (thiamine)
- A liver blood test and my blood pressure
- Medicine to help me stay stopped

**Line above the buttons:** Made on your phone. We never send it anywhere unless you tap Save as PDF.

**Buttons:** Show full screen / Save as PDF / Close

Dev note: built on the device only. No server copy. "Save as PDF" uses the system share sheet.

## 0.4c Tell a doctor this week

Shown when `safety.route = check`.

Screen type: Read card with buttons

**Title:** Stopping is safe for you. Tell a doctor too.

**Top line (always):** Good news. Your answers show stopping alcohol is safe for you. Day 7 opens as normal.

**Top line and plan step 3 for `pregnant_stop_now` (replaces "Day 7 opens as normal."):** Day 7 opens once you tell us you've talked to your doctor or midwife.

**Reason line, AUDIT-C 8 or more, or 10 or more drinks on a drinking day:** You drink a lot on some days. Your body might find the first days without alcohol a bit rough. Ask a doctor for a liver blood test and a blood pressure check. Check again after a month without alcohol, and compare.

**Reason line, 5 or 6 drinks on most days:** You drink on most days. Some people feel shaky or sleep badly for a few days after they stop. Tell your doctor you're stopping this week.

**Reason line, liver problems:** Stopping alcohol is the best thing for your liver. You don't need to wait for Day 7. If you stop sooner, keep doing one lesson a day. On Day 7, you do the lesson without a drink.

**Reason line, heart problems:** Stopping alcohol helps your heart and your blood pressure. Tell your doctor you're stopping. Some heart medicines need a check.

**Reason line, epilepsy, with no big drinking sessions:** Keep taking your epilepsy medicine every day. Tell your doctor you're stopping alcohol.

**Reason line, epilepsy with big drinking sessions (in place of the line above):** Big drinking sessions raise the risk of a fit, during the session and the day after. Stopping is safe for you, and good for your epilepsy. Keep taking your epilepsy medicine every day. Tell your doctor this week you're stopping. `[advisor]`

**Reason line, past fit, DTs or detox, for `already_stopped` 8 or more days ago:** You had a fit, DTs or a detox when you stopped before. If you ever drink again for more than a day or two, talk to a doctor before you stop.

**Reason line, a mental health condition:** Alcohol often makes mood and worry worse over time. Stopping is good news for your mind. Tell your doctor or care team you're stopping.

**Reason line, mood medicine:** Alcohol works against mood medicine. Stopping helps it work. Keep taking it as your doctor said, and tell them you're stopping at your next visit.

**Reason line, other drugs (S9b = No):** Tell your doctor about every drug you use. Stopping alcohol is still safe for you. If you notice you use more of something else, tell your coach or doctor.

**Plan:**

Here is your plan:

1. Do one lesson a day.
2. Tell a doctor or pharmacist you're stopping, this week if you're able. Show them your doctor summary.
3. Day 7 opens as normal.

**Buttons:** Show my doctor summary / Find a clinic near me / Continue

**Reply after "Continue":** "Great. Let's keep going."

**Push on Day 3 (safety push):** "Have you told your doctor you're stopping? Tap to see your doctor summary." Private text: "You have a reminder. Tap to see."

Dev note: show each reason line which applies, in the order above. No Day 7 lock. No doctor reminder push. Liver flag: Day 7 uses the no-drink version only `[advisor]`. `check` users still get the Days 8 to 10 body question and the full 7.7 danger list.

## 0.4d Let's keep you safe this week

Shown for `recentStop` users (`already_stopped`, last drink in the last 7 days) on the `withdrawal` route, in place of 0.4b.

Screen type: Read card with buttons

**Title:** Let's keep you safe this week

**Body:**

You stopped drinking [N] days ago. Well done.

Your answers show your body was used to alcohol. For you, the first week after stopping carries a risk. Fits (seizures) or a serious confusion called DTs most often start in the first 3 days. Some start later in the week [NICE CG100] [ASAM 2020].

Please call a doctor or a helpline today. Tell them when you stopped and how much you drank. They check if you need medicine or a check-up.

Don't drink to ease the shakes. Call a doctor first. `[advisor]` (gate: hidden until sign-off)

Call [local emergency number] straight away if you:

- have a fit (seizure)
- shake badly
- see or hear things no one else does
- feel confused about where you are
- walk unsteadily, see double, or your eyes move in a strange way
- are sick again and again, and water won't stay down
- have chest pain
- have a high temperature, with a racing heart or heavy sweating

**Buttons:** Call a helpline / Find a clinic near me / Show my doctor summary / I've talked to a doctor

**Push every morning until 7 days after `stopDate` (safety push):** "How is your body this morning? Tap for a 10-second check." Private text: "You have a new message."

Dev note: never shows any "keep drinking" line. "I've talked to a doctor" opens 0.4b-plan. Date pickers for options 1 to 3 allow today. Option 4 opens Day 7 in the no-drink version. Day 7 stays closed until a 0.4b-plan outcome. The push opens the Days 8 to 10 body question (Question 0) alone. Confirm the 0.4d wording `[advisor]`.

## 0.5 Your why

Screen type: Write-in

**Title:** Your why

**Question:** Why do you want to stop drinking? Write 1 to 3 reasons.

**Question for `already_stopped`:** Why did you stop drinking? Write 1 to 3 reasons.

**Helper text:** Use your own words. Short is fine. Examples: my sleep, my Sundays, my kids, my health, my money, my anxiety, my training, my work.

**Text boxes:** Reason 1 / Reason 2 (optional) / Reason 3 (optional)

**Below the boxes:** We show you these reasons again on Day 7, and when cravings hit. Write them the way you would say them to a friend.

**Button:** Save my reasons

**Reply after saving:** "Saved. These are your reasons. Keep them close."

Dev note: for `already_stopped`, 0.5b uses the slider label "How important is it for you to stay stopped?". Nothing else changes on 0.5b or 0.5c.

## 0.6 Your numbers

Screen type: Form

**Title:** Your numbers

**Intro text:** Six quick questions. They help us count your money, send help on the right days, and plan your Day 7. Your best guess is fine.

**Intro text for `already_stopped`:** Six quick questions about how you drank before you stopped. They help us count what you save and send help on the right days. Your best guess is fine.

**Field 1 label:** Which days do you usually drink?

Helper: Tick each one. We send evening messages on these days.

Helper for `already_stopped`: Tick the days you used to drink. These evenings often feel hardest at first.

Options (tick boxes): Mon / Tue / Wed / Thu / Fri / Sat / Sun / It changes from week to week

**Field 2 label:** In a normal week, how many of each do you have?

Helper: Tap + for each one. We do the maths for you.

Steppers (each starts at 0, steps of a half):

- Cans or small bottles of beer (330 ml)
- Pints or big cans of beer (500 ml or more)
- Big cans of strong beer (500 ml, 8% or more)
- Glasses of wine (175 ml)
- Large glasses of wine (250 ml)
- Bottles of wine (750 ml)
- Shots of spirits (30 ml), on their own or in a mixed drink
- Bottles of spirits (700 ml)
- Other drinks

Field 2 extra helper: Count in drinks, not glasses. A pint of beer is about 2 drinks. A bottle of wine is about 7 and a half. Tap the picture to check.

Live line under the steppers: About [drinks per week] standard drinks a week.

Link under the live line: What is a standard drink? (opens the drink picture from 0.2)

**Field 3 label:** About how much do you spend on alcohol in a normal week?

Helper: Add up drinks at home and when you go out. Use your local money.

**Field 4 label:** What time do you usually start drinking?

Helper: On your drinking days, we send a short message one hour before this time, from Day 8.

**Field 5 label:** What time do you usually wake up?

Helper: We send your morning script at this time, from Day 8.

**Field 6 label:** What time do you usually go to bed?

Helper: We send your night script 30 minutes before this time.

**Button:** Save

**Reply after saving (when 0.6r does not show):** "Saved. Next, pick your Day 7."

Dev note: stepper values per serving (10 g drinks): 1.3, 2, 3, 1.8, 2.5, 7.5, 1, 22, other = 1 `[advisor]` per launch country. `drinks per week` = sum of servings × values, rounded. `cost per drink` = weekly spend ÷ `drinks per week`. If `drinks per week` is 0, hide every money line. Stored fields: exercises_integration_v2.md section 2.

## 0.6r Your week in numbers

Shown after 0.6 only when `feature.normsCard` is on (off until advisor sign-off), the AUDIT-C score is 3 or more, the user is not `already_stopped`, and the percentile is 67 or more.

Screen type: Result card

**Title:** Your week in numbers

**Body:**

You have about [drinks per week] standard drinks a week.

Compared with adults in the US, you drink more than about [percentile] in 100 [ARG 2020] `[advisor]`.

Many adults drink much less than this. Many don't drink at all [WHO 2024].

**Body for users in the UAE (replaces the comparison line once the advisor confirms a source):** Compared with adults in the UAE, you drink more than about [percentile] in 100 [advisor: UAE survey source].

**Button:** Next

Dev note: percentile table, the 14 g conversion and the UAE rule are in exercises_integration_v2.md section 7. `[advisor]` gate: `feature.normsCard` stays off until sign-off.

## 0.6d Pick your Day 7

Shown to `safe` and `check` users with no baby flag, and to `already_stopped` users. Hidden for the `withdrawal` and `medicine` routes and for every baby flag.

Screen type: Date picker

**Title:** Pick your Day 7

**Body:**

Day 7 is your last drink, or your first day with none. You pick the date.

Two tips:

1. Pick a day you usually drink. Then the evenings after it are real tests, and you face them with your plan ready.
2. Look at the 3 days after it. Pick a date with no party, brunch or work dinner in those days.

**Field:** Date picker. Pre-selected: [suggested Day 7 date].

**Helper under the picker:** Days 1 to 6 come first, one a day. The earliest date is [earliest Day 7 date].

**Button:** Set my Day 7

**Reply after saving:** "Your Day 7 is [Day 7 weekday], [Day 7 date]. We remind you the day before. Change it any time in Profile."

**Home card (shown when Day 6 is not done by 8 am on the Day 7 date), title:** Move your Day 7?

**Home card body:** Day 6 isn't done yet. Give yourself time. Pick a new date for Day 7.

**Home card buttons:** Pick a new date / Keep it

**Profile row:** My Day 7: [Day 7 weekday], [Day 7 date]. Button: Change

Dev note: stored as `plan.day7Date`. Earliest = Day 0 + 4 days. Latest = Day 0 + 14 days. Suggested = the first ticked drinking day on or after Day 0 + 7 days (with "It changes", Day 0 + 7 days). Day 7 opens at 00:00 on `plan.day7Date`, never sooner than Day 6 done + 12 hours. If `plan.day7Date` is empty, Day 7 opens 12 hours after Day 6 is done. If the user's lock names an event ("I've talked to a doctor" for `pregnant_stop_now`, "I'm home" for 0.4b-plan option 2), Day 7 opens at the later of the two. A slip redo opens Day 7 12 hours after the redo of Day 6 is done. The day-before push is under Push notifications, "Day 7".

## 0.6e Two numbers worth knowing

Screen type: Read card with optional fields

**Title:** Two numbers worth knowing

**Top line for the `withdrawal` and `medicine` routes:** You're seeing a doctor anyway. Ask for both checks at the same visit.

**Top line for `pregnant_stop_now` and `pregnant_dependent`:** Your doctor or midwife checks your blood pressure at your visits. Ask them about a liver test too.

**Body:**

Alcohol raises blood pressure and harms the liver, often with no signs for years [NHS].

Two quick checks show where you are today:

1. Blood pressure. Many pharmacies check it in a few minutes.
2. A liver blood test. Ask a doctor or a lab for "liver function tests, with GGT".

Get them before Day 7 if you're able. Then check again about a month after your last drink, and see the change. In one study, regular drinkers who stopped for a month saw their blood pressure go down [Mehta 2018].

One thing to know: a normal result does not mean alcohol is safe for you. No amount of alcohol is risk-free for health [WHO 2023].

Only you see these numbers.

**Fields (all optional):** Blood pressure: [top number] / [bottom number] / Liver test (GGT): [number] U/L / Date of the test

**Buttons:** Save my numbers / Remind me to book / Skip for now

**Reply after "Save my numbers":** "Saved. About 4 weeks after your last drink, we ask again, so you see the change."

**Reply after "Remind me to book":** "Done. We remind you tomorrow morning."

**Reply after "Skip for now":** "No problem. Find this any time in Profile, under My health numbers."

**Extra line when a saved blood pressure is 140/90 or higher (and below 180/120):** "This blood pressure is high. Please show it to a doctor this week [NHS]."

**Extra line when a saved blood pressure is 180/120 or higher (replaces the line above):** "180/120 or higher: please call your doctor or a helpline today. Chest pain, a bad headache or trouble seeing as well? Call [local emergency number] [NHS]."

Dev note: list labels ("Blood pressure.", "A liver blood test.") are plain text. The design system sets them in bold. The blood pressure lines check the top and bottom numbers. Either at or over the line counts. Stored as `health.bp1`, `health.ggt1`, `health.date1`. Never in pushes or share cards. The app never reads a GGT number as good or bad. Pharmacy checks per country, GGT wording, 140/90 and 180/120 lines `[advisor]`. The "Remind me to book" push is under Push notifications, "Health numbers".

## 0.6b Add an emergency contact

Screen type: Form (also in Profile)

**Title:** Add an emergency contact

**Body:** Pick someone you trust. LastSip calls them when you tap "Call my emergency contact". We never message them without you.

**Fields:** Name / Phone number

**Buttons:** Choose from my contacts / Save / Skip for now

**Reply after saving:** "Saved. [contact name] is your emergency contact."

**Reply after skip:** "No problem. Add one whenever you like, in Profile."

## 0.7 Day 0 complete

Screen type: Day complete

**Task card "Count tonight":** stays above the message, as in exercises_v2.md.

**Title:** Day 0 done

**Your why line (hide if no reason was saved):** You're doing this for: [reason 1].

**Day 7 line (only when `plan.day7Date` is set):** Your Day 7: [Day 7 weekday], [Day 7 date].

**Message:**

Day 1 opens at [Day 1 open time]. It takes about 20 minutes.

Tomorrow, you find out why the first drink of the evening feels so good, and where the good feeling comes from.

Until Day 7, keep your drinking as it is. Go easy on yourself.

**Tip box:** Best time for each lesson: before your first drink of the day. Your head is clear. We remind you at [lesson reminder time].

**Button in the tip box:** Change the time

**Button:** Close

**Third paragraph by flag and route (first match wins):**

| Who | Third paragraph |
|---|---|
| `pregnant_stop_now` | You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife. |
| `pregnant_dependent` | You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two. |
| `bf_stop_now` | You're breastfeeding, so the safest choice is no alcohol. If you do drink, wait 2 to 3 hours for each drink before you feed. |
| `bf_dependent` | You're breastfeeding, so follow your doctor's plan for stopping. If you haven't seen them yet, please go in the next day or two. |
| `trying_stop_now` | You're trying for a baby, so the safest choice is no alcohol. If you find it hard, tell your doctor. |
| `trying_dependent` | You're trying for a baby, so follow your doctor's plan for stopping. If you haven't seen them yet, please go this week. |
| `withdrawal` or `medicine` route, no baby flag (also `already_stopped` on `withdrawal`) | Until you see your doctor, follow the plan on your doctor screen. Go easy on yourself. |
| `already_stopped`, any other route | You've already stopped. Keep going. Day 1 helps you see why the pull to drink comes back, and how to answer it. |
| Everyone else | Until Day 7, keep your drinking as it is. Go easy on yourself. |

**Extra box for `already_stopped` with `stopDate` in the last 7 days, on the `safe`, `check` or `medicine` route:** the 7.7 danger card (7.7 list and timing line), word for word.

Dev note: [Day 1 open time] = Day 0 done + 12 hours, shown as a clock time with "today" or "tomorrow". [lesson reminder time] default = 1 hour before [usual drinking time]. If the day is not open yet, send the reminder when it opens, unless it opens within 1 hour of [bedtime]. Then send it at [wake-up time] plus 2 hours. "Change the time" saves `plan.lessonTime`. The baby flag lines are the "Baby flags" replacement lines. If those change, these change with them.

# Day 1

Goal: the user sees their own drinking pattern. No judging.

## 1.1 Video: The trap

Screen type: Video exercise

**Title:** The trap
**Time label:** 3 min
**Hook (first 5 seconds):** "Think of the last time you said, 'Only one tonight.'"
**Button:** Set my timer

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Sam's kitchen, 7 pm. Sam opens the fridge, takes out one beer, and holds up one finger to nobody. | Only one tonight. | Think of the last time you said, "Only one tonight." (pause 1s) How did it go? | 8 |
| 2 | Same kitchen, 11 pm. Four empty bottles by the sink. Sam rubs both eyes. Sam's name fades in beside the figure. | Meet Sam | This is Sam. Sam said it last night too. Sam had four. Nothing is wrong with Sam. And nothing is wrong with you. | 12 |
| 3 | Title card. Then Sam on the sofa, arms folded, one eyebrow up at the phone. | Day 1: The trap / Not sure yet? Good. | Welcome to Day 1. Today, you keep drinking as normal. There is nothing to give up yet. Not sure this is for you? Good. Don't believe us. Test us. Each day this week, you check one claim against your own life. | 20 |
| 4 | Sam at 19, at a party with friends. Sam makes a small face at the taste of a drink, then laughs with the group. | Where it starts | Think back to your first drinks. Many people did not love the taste. They drank because friends did. Because it felt grown up. Alcohol came with good moments, so it got the credit for them. | 17 |
| 5 | Sam now. A work bag drops by the door, a beer opens. Calendar pages flip. A Friday: Sam at a bar with Maya and Theo. | After work = a drink | Then life got busier. A drink after work felt like a reward. A bottle on Friday felt like the start of the weekend. Over months and years, your brain learned a rule. Tired, stressed or bored? Drink. | 18 |
| 6 | A simple brain with a see-saw inside. A drink pushes one side up. The see-saw slowly tips back the other way. | Your brain pushes back | Here is what goes on inside. Alcohol changes the chemical messengers in your brain. Your brain pushes back to stay balanced [NIAAA]. So when the alcohol wears off, you feel a dip. A little restless. A little flat. | 18 |
| 7 | Split screen. Left: Sam on the edge of the bed at 3 am on a weeknight, awake, a thought bubble with a glass. Right: Sam on the sofa on a grey Sunday afternoon, laptop open, phone buzzing with "Drinks Friday?". Both halves end on the same picture: a glass. | Big dip or small dip. Same loop. | For some people, the dip is big. They wake at 3 am, restless, and they drink to feel normal. For many people, the dip is small. A flat Sunday. A short temper. A little more worry the next day [NHS]. Then Friday comes, and a drink looks like the fix. Often, it fixes a dip the last drink helped make. | 30 |
| 8 | Sam stands still. Three thought bubbles appear one by one: "I like it." "I choose it." "Life would be dull without it." | The story | Along with the habit comes a story. You drink because you like it. Because you choose it. Because life would be dull without it. Some of it feels true. Over the next 6 lessons, we check each part of the story, one at a time. | 21 |
| 9 | A crowd of different people: young, old, office workers, parents, a nurse, a builder. Calm colours. No one looks sad or bad. Sam is one face in the crowd. | You are not alone | None of this means you are weak. Alcohol is an addictive substance [WHO 2024]. Millions of smart, strong people are caught in this same loop. Getting caught says nothing bad about you. It says alcohol does what alcohol does. | 19 |
| 10 | A door in a dark wall opens. Light comes through. Sam stands up and looks at it. | There is a way out | Here is the good news. There is a way out. You don't need huge willpower. You need to see the loop clearly. Do one lesson a day. Each one takes you closer to the door. | 15 |
| 11 | Sam's kitchen, 7 pm. Sam's hand stops on the fridge door. Sam looks at the phone. A timer shows 10:00. | Tonight: the 10-minute wait | Here is your job for tonight. The first time you want a drink, stop. Rate the urge from 0 to 10. Wait 10 minutes. Rate it again. Then decide. Tap the button to set your timer. | 18 |

Total: about 196 seconds (3 min 16 s).

**Variant voice-overs (record these too):**

- Scene 3, all six baby flags (`pregnant_*`, `trying_*`, `bf_*`) and `already_stopped`: "Welcome to Day 1. Today, your only job is to watch, and to be honest with yourself. Not sure this is for you? Good. Don't believe us. Test us. Each day this week, you check one claim against your own life." On-screen text adds the safety line from draft A for the user's flag. Lines with "You're pregnant" show for `pregnant_*` only.
- Scene 11, `withdrawal` route only: "Here is your job for tonight. The first time you want a drink, stop. Rate the urge from 0 to 10. Wait 10 minutes. Rate it again. Then have your drink as normal. This is a short wait, not a cut-down. Tap the button to set your timer."
- Scene 11, all six baby flags (`pregnant_*`, `trying_*`, `bf_*`) and `already_stopped`: "Here is your job for tonight. The first time you want a drink, stop. Rate the urge from 0 to 10. Wait 10 minutes. Rate it again. Notice what the urge did. Tap the button to set your timer."

Dev notes:

- The button "Set my timer" opens the 10-minute wait set-up from the Day 1 task card ("Today in real life", exercises.md) and then goes on to 1.2 My triggers. It does not start the timer now.
- Scene 11 for `withdrawal` users keeps the safety rule from exercises.md: the wait is a delay only, never a cut-down. `medicine` users hear the default line. Alcohol plus sedatives or opioids slows breathing, so no "have your drink" line ever plays for them (draft A rule).
- The mouse and cheese scenes are removed. The word "trap" stays in the title and in scene 10's visual so the Day 1 badge "I see the trap" still fits.
- Safety change: the old 0.4b and pregnancy lines now follow the draft A flags. `already_stopped`, `trying_*` and `bf_*` users never hear "keep drinking as normal".

## 1.2 Write-in: My triggers

Screen type: Write-in (tick boxes plus text box)

**Title:** My triggers

**Question:** When do you drink most? Tick all that fit.

**Options:**

- After work
- When I feel stressed
- When I feel bored
- With friends
- To help me sleep
- When I feel sad or low
- At weekends
- Other (text box: "Write your own")

**Button:** Save

**Reply after saving:** "Thank you. These are your triggers. Seeing a trigger is the first step to beating it. From Day 8, we send help before your usual drinking time."

## 1.3 Read card: The craving is a liar

Screen type: Read card (2 cards, swipe)

**Card 1 title:** The craving is a liar

**Card 1 body:**

A craving says: "You need this."

Here is the truth. A drink only fixes the empty feeling the last drink left behind.

And the craving fades on its own, whether you drink or not.

**Card 2 title:** Your task for today

**Card 2 body:**

Keep drinking as normal today.

But before your next drink, stop for a few seconds. Notice the craving. Ask yourself: "What is this feeling?"

Is it stress? Tiredness? Boredom? Hunger?

Give it a name. Then have your drink if you want it. That is all.

**Card 2 body for all six baby flags and `already_stopped`:**

First line for `pregnant_stop_now`: You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife.

First line for `pregnant_dependent`: You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two.

First line for the other baby flags and `already_stopped`: the flag's replacement line (see "Baby flags" under 0.4b).

Before you reach for a drink, stop for a few seconds. Notice the craving. Ask yourself: "What is this feeling?"

Is it stress? Tiredness? Boredom? Hunger?

Give it a name. That is all.

**Button:** Got it

## 1.4 Day 1 complete

Screen type: Day complete

**Badge:** Day 1: I see the trap

**Message:** Day 1 done. You saw how the trap works. Every way out starts here. Day 2 opens in 12 hours. Tomorrow: seven things people believe about alcohol. Which ones hold up?

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 1 of something good.

# Day 2

Goal: break the beliefs that keep people drinking.

## 2.1 Quiz: True or false?

Screen type: Quiz (one myth per screen)

**Intro text:** Here are 7 things people often believe about alcohol. For each one, tap True, Half true or False. There is no score. Some of these hold a bit of truth. We show you which part.

**Answer options (every question):** True / Half true / False

Dev note: for all six baby flags and `already_stopped`, Myth 1 and Myth 2 replies drop the last sentence ("Check it with your next-morning test."). Their Day 2 test is the mood slider only.

### Myth 1: "Alcohol helps me relax."

**Answer:** Half true

**Reply if user taps Half true:** "Spot on. A drink calms you for an hour or two. As it wears off, your brain swings the other way. Many people feel more on edge the next day [NHS]. So the calm tonight costs you calm tomorrow. Check it with your next-morning test."

**Reply if user taps True:** "It feels true, and for an hour or two it is. Then your brain swings the other way. Many people feel more on edge the next day [NHS]. So the calm tonight costs you calm tomorrow. Check it with your next-morning test."

**Reply if user taps False:** "Partly right. A drink does calm you for an hour or two. Then your brain swings the other way. Many people feel more on edge the next day [NHS]. So the calm tonight costs you calm tomorrow. Check it with your next-morning test."

### Myth 2: "Alcohol helps me sleep."

**Answer:** Half true

**Reply if user taps Half true:** "Spot on. Alcohol helps you drop off faster. Later in the night, it wakes you up and cuts your dream sleep [NIAAA]. So you wake up tired. Check it with your next-morning test."

**Reply if user taps True:** "It feels true, because you fall asleep faster. But later in the night, alcohol wakes you up and cuts your dream sleep [NIAAA]. So you wake up tired. Check it with your next-morning test."

**Reply if user taps False:** "Partly right. Alcohol does help you drop off faster. But later in the night, it wakes you up and cuts your dream sleep [NIAAA]. So you wake up tired. Check it with your next-morning test."

### Myth 3: "Alcohol makes me fun."

**Answer:** Half true

**Reply if user taps Half true:** "Spot on. A drink lowers your guard, so talking feels easier for an hour. But your jokes and your warmth were yours all along. Your first few sober nights out feel a bit stiff. For many people, this eases after a few nights. Then you remember every talk, and you go home when you want."

**Reply if user taps True:** "Lots of people feel this way. A drink lowers your guard, so talking feels easier for an hour. But the fun part is you. Your first few sober nights out feel a bit stiff. For many people, this eases after a few nights. Then you remember every talk, and you go home when you want."

**Reply if user taps False:** "Right, mostly. A drink does lower your guard, so talking feels easier for an hour. But the fun part is you. Your first few sober nights out feel a bit stiff. For many people, this eases after a few nights. Then you remember every talk, and you go home when you want."

### Myth 4: "A drink a day is good for my heart."

**Answer:** False

**Reply if user taps False:** "Right. Some old studies said this, but they had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023]."

**Reply if user taps True:** "You are not alone. This idea was in the news for years. But the old studies had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023]."

**Reply if user taps Half true:** "Not quite. Some old studies said a little alcohol helped the heart. Those studies had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023]."

### Myth 5: "I need to drink to do well at work."

**Answer:** False

**Reply if user taps False:** "Right. In some jobs, drinks are part of the culture. Client dinners. Team nights. A toast to close a deal. But nobody remembers who had the third glass. People remember who listened, who knew their kids' names, and who kept the talk going. Lots of people at work dinners don't drink. Some for health, some for faith, some because they drive, and some for no reason at all. On Day 5, you practise what to say."

**Reply if user taps True:** "Lots of people feel this, most of all in sales and client jobs. In some jobs, drinks are part of the culture. But nobody remembers who had the third glass. People remember who listened, who knew their kids' names, and who kept the talk going. Lots of people at work dinners don't drink. Some for health, some for faith, some because they drive, and some for no reason at all. On Day 5, you practise what to say."

**Reply if user taps Half true:** "Half right. In some jobs, drinks are part of the culture. The drinking is not the part people remember. People remember who listened, who knew their kids' names, and who kept the talk going. Lots of people at work dinners don't drink. Some for health, some for faith, some because they drive, and some for no reason at all. On Day 5, you practise what to say."

### Myth 6: "A few glasses at the weekend is harmless."

**Answer:** False

**Reply if user taps False:** "Right. Fewer drinks means lower risk. But lower is not zero. Even light drinking adds to cancer risk [WHO 2023]. You see more on Day 3. In one study, even a small amount of alcohol made the body recover less well during sleep [Pietilä 2018]. And a few glasses on Saturday often cost you Sunday morning. Less is better. None is best."

**Reply if user taps True:** "Most people think so. Fewer drinks does mean lower risk. But lower is not zero. Even light drinking adds to cancer risk [WHO 2023]. You see more on Day 3. In one study, even a small amount of alcohol made the body recover less well during sleep [Pietilä 2018]. And a few glasses on Saturday often cost you Sunday morning. Less is better. None is best."

**Reply if user taps Half true:** "Half right. Fewer drinks means lower risk. But lower is not zero. Even light drinking adds to cancer risk [WHO 2023]. You see more on Day 3. In one study, even a small amount of alcohol made the body recover less well during sleep [Pietilä 2018]. And a few glasses on Saturday often cost you Sunday morning. Less is better. None is best."

Dev note: Myth 1, 2 and 6 replies (Pietilä 2018 wording) `[advisor]`.

### Myth 7: "I'm in control. I'll stop whenever I want."

**Answer line on screen:** No right answer here. You test this one this week.

**Reply (same for all three taps):** "Let's test it. This week, notice each drink. Did you decide to have it? Or was it in your hand before you thought about it? A habit feels like a choice from the inside. On Day 7, you make a true one."

**Reply for all six baby flags and `already_stopped` (same for all three taps):** "Let's test it. This week, notice each urge to drink. Did it come from a choice? Or from habit, before you thought about it? A habit feels like a choice from the inside. On Day 7, you make a true one."

**Closing card after the quiz:** "Well done. Some of these beliefs hold a bit of truth. None of them tells the whole story. Next, a short video."

**Button:** Watch the video

## 2.2 Video: What alcohol gives you

Screen type: Video exercise

**Title:** What alcohol gives you
**Time label:** 3 min
**Hook (first 5 seconds):** "Does a drink help you relax? Yes. For a while."
**Button:** Pick my test

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Sam comes home after a hard day, pours a glass of wine, sits, and the shoulders drop. | Does a drink help you relax? | Does a drink help you relax? (pause 1s) Yes. For a while. Today, let's look at the rest of the deal. | 10 |
| 2 | An old brass balance scale on a plain background. Left pan: "Gives". Right pan: "Takes". Both pans empty and level. | Day 2: Gives / Takes | Welcome to Day 2. Today, let's be fair to alcohol. We put everything on a scale. What it gives on one side. What it takes on the other. | 14 |
| 3 | A small white feather floats onto "Gives". Label: "A short buzz". | A short buzz | First, a buzz. A warm, loose feeling. It lasts a short while, then it fades. | 8 |
| 4 | A second feather lands on "Gives". Label: "Calm". Sam on the sofa, calm. Then the next morning: Sam at a desk, tapping a pen, a small grey cloud above the head. | Calm: half true | Second, calm. This one is half true. A drink does calm you, for an hour or two. As it wears off, your brain swings the other way. Many people feel more on edge the next day [NHS]. So the calm is real. You pay for it the next morning. | 24 |
| 5 | A third feather lands on "Gives". Label: "A pause". Sam ends the work day, then sits with friends. The drinks in their hands turn into tea, sparkling water and juice. Everyone still smiles. | A pause | Third, a pause. A sign the work day is over. A habit you share with friends. These moments matter. Look closely, though. The pause, the friends, the end of the day. None of them need alcohol. Tea, a walk or a sparkling water does the same job. | 22 |
| 6 | Coins and notes fall onto "Takes" with a heavy clunk. The scale tips. | Your money | Now the other side. First, money. Drink by drink, it adds up. On Day 4, you see your own number. | 10 |
| 7 | A pillow and a crescent moon fall onto "Takes". Sam awake at 3 am, then yawning at breakfast. | Your sleep | Next, sleep. Alcohol helps you drop off faster. Later in the night, it wakes you up and cuts your dream sleep [NIAAA]. You wake up tired, even after 8 hours in bed. | 15 |
| 8 | A simple red heart and a liver shape fall onto "Takes". | Your health | Then, your health. Alcohol raises blood pressure [NHS]. It harms your liver [NHS]. It causes at least 7 types of cancer [WHO 2023]. Tomorrow, we look closer, and at how the body heals. | 15 |
| 9 | A sun and a clock fall onto "Takes". Behind the scale, a window shows a grey, foggy morning. | Your time and your mornings | Then, your time and your mornings. The hours spent drinking. The slow, foggy mornings after. The plans you cancelled because you felt rough. | 11 |
| 10 | A framed photo is set gently onto "Takes". Then Sam on the sofa in the evening. Jo talks, Sam nods, eyes heavy. Jo stops and looks away. Pause on Sam's face. Then the next evening: Sam turns to Jo, phone face down, and listens. | The people you love | And last, the people you love. Not always in big ways. A promise you forgot. A bedtime story you skipped. A talk you were too tired for. (pause 2s) If this stings, it shows how much you care. You are not a bad person. You are a good person caught in a habit. And the next talk is still yours. | 30 |
| 11 | The scale, tipped low on "Takes". The three feathers drift. A soft question mark sits over the scale. | Which side is heavier for you? | Now look at the scale. A few small things on one side. A pile on the other. (pause 2s) You know your life better than we do. Which side is heavier for you? (pause 2s) | 19 |
| 12 | Sam pours a drink at 7 pm and sets a phone reminder: "One hour in". Then a sunrise, and Sam taps a number on the phone. | Tonight: the next-morning test | Here is your job for tonight. Next, you pick the belief you want to test. One hour after your first drink, rate it from 0 to 10. Tomorrow morning, rate it again. Your own numbers show which side is heavier. | 19 |

Total: about 197 seconds (3 min 17 s).

**Variant voice-overs (record these too):**

- Scene 12, all six baby flags (`pregnant_*`, `trying_*`, `bf_*`) and `already_stopped`: "Here is your job for tonight. Before bed, notice how you feel. Tomorrow morning, rate your mood from 0 to 10. Your diary saves it." On-screen text: "Tomorrow: rate your mood".

Dev notes:

- The button "Pick my test" opens 2.2a (Your scale, draft C), then 2.2b (Which one still feels true?). The next-morning test needs the belief word from 2.2b, so the voice-over never names it.
- Scene 11 has no in-video buttons. Draft C's 2.2a lets the user weigh the scale right after the video. The voice-over keeps the question and the 2-second pause.
- Scene 10 uses Sam with a partner, not a child, so users without kids still see themselves. The voice-over still names "a bedtime story" for parents.

## 2.2a Your scale

Screen type: Single-select cards. Shown straight after video 2.2, before 2.2b.

**Title:** Your scale

**Body:** The video put three small things on one side and a pile on the other. You know your life better than we do. For you, which side is heavier right now?

**Options:**

- What alcohol takes
- About even
- What alcohol gives
- I'm not sure yet

**Reply if "What alcohol takes":** "Thank you. You weighed it yourself. Next, you test one belief, then add your own things to the scale."

**Reply if "About even":** "Fair enough. Many people feel this at the start. This week, you add your own data to both sides. We ask you again on Day 6."

**Reply if "What alcohol gives":** "Thank you for being honest. Keep going anyway. Your next-morning test gives you your own numbers. We ask you again on Day 6."

**Reply if "I'm not sure yet":** "Not sure is a fine place to start. Your next-morning test and your diary add real data. We ask you again on Day 6."

**Button:** Next

Dev note: save as `scale.day2` (takes, even, gives, unsure). The same question shows again on 6.0 and saves as `scale.day6`. Never ask the user to list what alcohol gives them. No buttons inside the video. The video's Done button opens 2.2a, then 2.2b.

## 2.3 Day 2 complete

Screen type: Day complete

**Badge:** Day 2: I know the truth

**Message:** Day 2 done. Seven beliefs checked. Your scale, weighed by you. Day 3 opens in 12 hours. Tomorrow: what happens inside your body, and how it heals.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 2. Learning fast.

# Day 3

Goal: show the real damage, then show the body heals. Facts, not horror.

## 3.1 Video: Inside your body

Screen type: Video exercise (animated)

**Title:** Inside your body
**Time label:** 3 min
**Hook (first 5 seconds):** "Your liver starts to repair within weeks of your last drink."
**Button:** Pick my person

Art direction: clean, friendly, medical-style drawings. No blood, no gore, no shock images. Damaged organs are drawn as dull grey or swollen. Healing is shown as warm colour and soft glow returning.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A soft blue outline of a body turns slowly. The liver glows from grey to warm red-brown. Title card. | Day 3: Inside your body | Your liver starts to repair within weeks of your last drink [NHS]. Welcome to Day 3. For each part of the body, you see the damage first, then what heals. | 15 |
| 2 | A glass tips. A golden line flows from the mouth to the stomach, into the blood, then out to every organ like a map of roads. | Alcohol reaches every organ | When you drink, alcohol goes from your stomach into your blood. Within minutes, your blood carries it to every organ [NIAAA]. | 11 |
| 3 | Close-up of the brain. Sparks between cells slow down. The brain is shown a little smaller and dull. Then it glows warm, the sparks speed up, and it fills out a little. | Your brain, and how it heals | Start with the brain. Over years, heavy drinking shrinks parts of the brain and hurts memory, focus and mood [NIAAA]. When people stop, parts of the brain regain some of their size. Memory and focus get better over months [NIAAA]. | 19 |
| 4 | The liver in healthy red-brown. Small yellow fat drops appear. The liver turns red and puffy. Thin grey scar lines appear. Then the fat drops fade, the colour comes back, and a small shield covers the grey lines. | Your liver, and how it heals | Next, your liver. When you drink often, fat builds up in it. Keep drinking, and the liver gets inflamed. This is called alcohol-related hepatitis. After years, it scars. Bad scarring is called cirrhosis [NHS]. Fatty liver often goes back to normal within weeks of stopping. Even with scarring, stopping prevents more damage and helps people live longer [NHS]. | 28 |
| 5 | A heart beating. A blood pressure gauge rises into red. A heartbeat line turns uneven. Then Sam at a pharmacy counter with a cuff on one arm. The gauge drops to green. | Your heart, and how it heals. Check your blood pressure this week, and again in a month. | Now, your heart. Alcohol raises blood pressure. Heavy drinking makes the heart beat out of rhythm, and this raises the risk of stroke [NHS]. When people cut down or stop, blood pressure often falls [NHS]. Ask a pharmacist or doctor to check yours this week. | 22 |
| 6 | The body outline. Seven small spots light up in amber: mouth, throat, voice box, food pipe, liver, bowel, breast. A label "Top group for proof" appears. | At least 7 types of cancer | Alcohol causes cancer. Cancer experts at the World Health Organization put alcohol in their top group for proof. The proof is as strong as the proof for tobacco [IARC]. Alcohol causes at least 7 types of cancer, including mouth, throat, bowel and breast [WHO 2023]. | 21 |
| 7 | A wine glass. A small calendar of weekends, two glasses on each Saturday. Sam and friends at a weekend brunch. Then a graph line drops as the glasses fade from the calendar. | Light drinking counts too | You might think this part is about heavy drinkers. Here is what most people miss. In Europe, about half of the cancers caused by alcohol come from light or moderate drinking [WHO 2023]. Breast cancer risk goes up even at one drink a day [NCI]. When people stop, the risk of some cancers falls over the years [IARC 2024]. Less is better. None is best. | 30 |
| 8 | Sam sits, eyes closed. A soft circle grows and shrinks. Then the body outline fills with warm light, part by part: moon, liver, smiling face, battery, light bulb, heart. A timeline runs along the bottom: weeks, months, years. | Breathe. Now, the healing. | This is a lot to take in. Take a slow breath. (pause 3s) When you stop, your body starts to heal. The first nights are often rough. Within a few weeks, sleep starts to settle [NIAAA]. For many people, mood lifts within a month [NICE CG115] [Brown and Schuckit 1988]. Over years, the risk of liver disease, heart disease and some cancers keeps falling [WHO 2023]. | 31 |
| 9 | Sam stands up, calm. Sam types a short message on the phone to Maya. A small tick appears. | Tonight: tell one person | Your body has been working hard for you this whole time. On Day 7, you give it a break. Here is your job for tonight. Next, you pick one person to tell. Tonight, tell them. | 17 |

Total: about 194 seconds (3 min 14 s). No music intro or outro.

**Variant scenes and voice-overs (record these too):**

- Scene 7, `pregnant_*` flags only (replaces scene 7, from psychiatrist 4.6). Visual: a soft outline of a pregnant body, warm glow around the bump. On-screen text: "No safe amount in pregnancy". Voice-over: "If you're pregnant, alcohol reaches your baby through your blood. No amount is known to be safe [NHS] [CDC]. Every day without alcohol helps your baby grow. Stopping at any point in pregnancy helps." 22 seconds.
- Scene 9, `withdrawal`, `medicine` and all `_dependent` flags: "Your body has been working hard for you this whole time. With your doctor's help, you give it the break it needs. Here is your job for tonight. Next, you pick one person to tell. Tonight, tell them."
- Scene 9, all `_stop_now` flags and `already_stopped`: "Your body has been working hard for you this whole time. Every day without alcohol gives it a break. Here is your job for tonight. Next, you pick one person to tell. Tonight, tell them."

Dev notes:

- The button "Pick my person" goes to 3.3 and then 3.3c (Who's on your side?). The task card "Tell one person" stays as it is, with its safety link for unsafe homes.
- The 2.6 million deaths fact is cut from the video. Keep it on fact card 5 or in the timeline, if the fact-card writer wants it.
- Safety change: scene 9 has no day count for anyone. Day 7 is a picked date, up to 14 days out. Doctor-route users hear "With your doctor's help", per psychiatrist change 3. Unplanned stopping at home is the main risk for these users.
- Safety change: scene 8 no longer promises fast sleep. It now matches screen 6.3 ("The first few nights without alcohol are often hard").
- Scene 5 asks users to get a blood pressure check. This sits alongside psychiatrist change 7 (doctor card 2 and the Day 30 check). `[advisor]` confirm pharmacist blood pressure checks are free or cheap in each launch country, or change "pharmacist or doctor" to "doctor or nurse".

## 3.2 Fact cards: Your body after the last drink

Screen type: Fact card (5 cards, swipe)

**Intro line (top of first card):** First, one fact many people miss. Then, what gets better after your last drink. Everyone heals at their own pace.

| Card | Big text | One line | Source tag |
|---|---|---|---|
| 1 | Even light drinking | In Europe, about half of the cancers caused by alcohol come from light or moderate drinking. Less is better. None is best. | [WHO 2023] |
| 2 | First weeks | The first nights are often rough. Within a few weeks, your sleep starts to settle. | [NIAAA] [Brower 2001] |
| 3 | First month | Fat in your liver starts to clear, and your blood pressure starts to fall. | [NHS] [Mehta 2018] |
| 4 | First months | After a flat patch for some people, more energy, a brighter mood and a sharper memory. | [NIAAA] |
| 5 | Years | Lower risk of liver disease, heart disease and some cancers. | [WHO 2023] [IARC 2024] |

**Button on last card:** Next

Dev note: the set ends on healing. Card 4 links to 6.3e, which explains the flat patch. Card order and the card 2 and card 4 wording `[advisor]`.

## 3.3 Write-in: What I want to protect

Screen type: Write-in

**Title:** What I want to protect

**Question:** Which part of your health do you most want to look after? Who is it for?

**Helper text:** For example: my heart, so I see my kids grow up. My sleep, so I have energy at work. My mood, for me.

**Text box placeholder:** I want to protect...

**Button:** Save

**Reply after saving:** "Saved. You wrote: '[protect text]'. Some things heal in weeks. Some risks fall over years. All of them start on the day you stop."

**Small link under the reply:** Worried about a symptom now? See a doctor. Don't wait for Day 7.

Dev note: save as `protect.text`. [protect text] shows the first 80 characters, then "...". Empty answer: the reply drops the second sentence. The small link opens the clinic list. Same reply for every route.

## 3.4a Try the words

Screen type: Say and rate (one screen). Shown right before each day-complete screen on Days 3, 4, 5 and 6 (3.4a, 4.4a, 5.4a, 6.5a).

**Title:** Try the words

**Body:** Say this once, out loud or in your head.

**Big text:** "I am becoming a non-drinker."

**Small line under the big text, Day 3 (3.4a):** First time. It feels strange for most people. Say it anyway.

**Question:** How true does it feel right now?

**Slider:** 0 = not true at all / 10 = completely true

**Buttons:** Save / Skip today

**Reply after saving, 0 to 3:** "Thanks for being honest. Low numbers are normal at the start. Words feel strange before they feel true. Keep saying them."

**Reply after saving, 4 to 6:** "Good. Each day you say it, it feels a bit more like you."

**Reply after saving, 7 to 10:** "Good. The words are starting to fit you."

**Extra line from Day 4, rating higher than the day before:** "Up from [last rating] yesterday."

**Extra line from Day 4, rating the same:** "Same as yesterday. Keep going."

**Extra line from Day 4, rating lower:** "Down from [last rating] yesterday. Hard days happen. Say it again tomorrow."

Dev note: save as `identity[]` ({day: 3 to 6, rating: int or null, at: datetime}). "Skip today" saves null and shows no reply. Same for every route, every baby flag and `already_stopped`. Never show these ratings to the coach unless the user shares them.

## 3.4 Day 3 complete

Screen type: Day complete

**Badge:** Day 3: I choose my body

**Message:** Day 3 done. You looked at the hard facts and the hopeful ones. Your body is ready to heal. Day 4 opens in 12 hours. Tomorrow: your own numbers, in money and in time.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 3. Choosing my health.

# Day 4

Goal: show the user what alcohol costs them in real numbers.

## 4.1 Calculator: What alcohol costs you

Screen type: Calculator (uses the numbers from Day 0, screen 0.6)

**Title:** What alcohol costs you

**Intro text:** These numbers come from what you told us on Day 0. They are not here to make you feel bad. They show you what comes back to you.

**Your numbers line (top, small text):** You told us: [drinks per week] drinks a week at about [cost per drink] each. Over a year, the drinks alone come to [drinks money per year].

**Extras question:** What else does a drinking night cost you? Taxis, rounds for friends, late food, the takeaway the next morning. Your best guess, per week.

**Extras field placeholder:** For example: [example extras]

**Extras buttons:** Add / Skip

**Line 1 (big number):** [money per year]
**Label:** spent each year on drinks plus the extras

**Line 2 (big number):** [money in 10 years]
**Label:** spent in 10 years on drinks plus the extras

**Label for line 1 when extras = 0:** spent on alcohol each year

**Label for line 2 when extras = 0:** spent on alcohol in 10 years

**Small question under line 2:** How many mornings a month do you wake up feeling rough after drinking?
**Answer options:** 0 / 1 to 3 / 4 to 8 / 9 to 15 / More than 15

**Line 3 (big number):** about [hours per year]
**Label:** hours a year with a drink in your hand, or feeling rough the morning after. About [days per year] full days. You keep the evenings. You lose the rough mornings.

**Reply under the numbers:** Take a moment with these numbers. From Day 7, you keep this money. LastSip counts every bit you save.

**Reply under the numbers, for the `withdrawal` and `medicine` routes and all six baby flags:** Take a moment with these numbers. From the day you stop, you keep this money. LastSip counts every bit you save.

**Reply under the numbers, for `already_stopped`:** Take a moment with these numbers. Since you stopped, you keep this money. LastSip counts every bit you save.

**Button:** Next

Dev notes:

- Drinks money per year = drinks per week × cost per drink × 52.14.
- Extras per year = extras per week × 52.14. Skip or empty = 0. Save extras as `cost.extrasPerWeek`.
- Money per year = drinks money per year + extras per year. Progress money saved uses this figure.
- [example extras] = the local price of one short taxi ride in the user's country. Placeholder only, never added to the total.
- If drinks per week = 0, hide the "Your numbers" line.
- The old "3 drinks a day" example line and the [example price] and [example total] values are removed.
- Money in 10 years = money per year × 10.
- Hours per year = (drinks per week × 52 × 0.5 hours) + (hangover mornings per month × 12 × 4 hours). The 0.5 hours per drink and 4 hours per hangover morning are team estimates, not medical facts. Show "about" before the number.

## 4.2 Write-in: What I will do with this money

Screen type: Write-in

**Title:** What I will do with this money

**Question:** What will you do with the money you save? A trip, a gift for your family, savings, something you have wanted for years?

**Text box placeholder:** My goal is...

**Second field label:** How much does it cost? (optional)

**Button:** Save my goal

**Reply after saving:** "Great goal. You'll see it on your Progress tab, with a bar that fills up as you save. Every day without a drink moves it forward."

## 4.3 Video: The lost mornings

Screen type: Video exercise

**Title:** The lost mornings
**Time label:** 2 min
**Hook (first 5 seconds):** "What did you do last Saturday morning?"
**Button:** Pick my place

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Saturday. Curtains shut. A phone on the bedside table shows 12:47. A hand comes out from under the blanket and turns the phone face down. | Saturday, 12:47 | What did you do last Saturday morning? (pause 2s) Welcome to Day 4. Let's talk about mornings. | 10 |
| 2 | Sam in a grey kitchen, squinting at the light, holding a coffee, rubbing the forehead. | Is this the normal you want? | You know the feeling. Heavy head. Dry mouth. Short temper. The light hurts. You tell yourself you'll feel better by lunch. Many people call this normal. Ask yourself: is it the normal you want? | 17 |
| 3 | Four quick shots through a foggy window: running shoes by the door, unused. Sam on the sofa on a sunny Sunday. Sam at brunch with friends, quiet and pale. A half-finished project on a desk. | Those mornings | Think of what those mornings held. A run you skipped. A Sunday lost on the sofa. A brunch where you sat quiet and tired. A plan for the day, gone by noon. None of this was your fault. It was the habit. | 20 |
| 4 | Calendar pages flip. Some mornings are grey. The grey mornings pile up into a stack. The evenings stay in colour. | You keep the evenings. You lose the fog. | Over a year, those mornings add up to weeks. Stopping doesn't take your evenings away. You keep the evenings. You lose the fog. | 13 |
| 5 | The stack of grey pages turns to colour, page by page. | They're not gone | Here is the good news. Those mornings are waiting for you. | 6 |
| 6 | Saturday, 8 am. Sam wakes before the alarm, stretches, opens the curtains. Sunlight. | A clear head | Picture waking up with a clear head. No guessing what you said last night. No checking your bank app with a sinking feeling. Getting up because you want to. | 15 |
| 7 | Sam jogs in a park. Then buys fruit at a Saturday market at 9 am. Then sits at the desk and finishes the project. | Saturday at 9 am | Saturday at 9 am. A run. The market. The project you keep putting off. The day starts when you start it. | 11 |
| 8 | Sam at dinner with friends, holding a sparkling water, laughing. Cut to the next morning: Sam texts Maya a joke from the night. Maya replies with a laughing face. | You remember it all | Here's a part people don't expect. You remember the whole night. The jokes. The names. The good talk at the end. You get to enjoy it twice. | 14 |
| 9 | Sam looks out the window, calm. A soft circle pulses. Then Sam lifts two bottles from a kitchen shelf and puts a jug of iced water in their place. | Tonight: clear one place | Think of one morning you want back. Hold it in your mind. (pause 3s) After Day 7, it's yours. Here is your job for tonight. Next, you pick one place at home where alcohol lives. Tonight, clear it. | 22 |

Total: about 128 seconds (2 min 8 s). No music tail needed.

**Variant voice-overs (record these too):**

- Scene 9, `withdrawal` route only: "Think of one morning you want back. Hold it in your mind. (pause 3s) Your doctor's plan gets you there safely. Here is your job for tonight. Next, you pick one place at home where alcohol lives. Tonight, move it somewhere else. Don't pour it out yet." Visual: Sam moves the bottles to a high cupboard instead.
- Scene 9, `medicine` route and all `_dependent` flags not on the `withdrawal` route: "Think of one morning you want back. Hold it in your mind. (pause 3s) Your doctor's plan gets you there safely. Here is your job for tonight. Next, you pick one place at home where alcohol lives. Tonight, clear it."
- Scene 9, all `_stop_now` flags and `already_stopped`: "Think of one morning you want back. Hold it in your mind. (pause 3s) Every day without alcohol brings it closer. Here is your job for tonight. Next, you pick one place at home where alcohol lives. Tonight, clear it."

Dev notes:

- The button "Pick my place" goes to 4.3b (Where is alcohol kept?) in exercises.md. The task card "Clear one place" stays as it is, including its "Don't pour it out yet" line, which shows for the `withdrawal` route only.
- Removed on purpose: the child's football game, "the people you love get the best of you, not what's left over", and "months of your life". These counted time with family as lost. The video now counts only foggy mornings.
- Safety change: scene 9 has no day count for anyone. "Don't pour it out yet" plays for `withdrawal` only. `medicine` users clear their alcohol like everyone else.

## 4.4a Try the words

Same screen as 3.4a.

**Small line under the big text, Day 4 (4.4a):** Yesterday, you gave it [last rating] out of 10. Say it again.

**Small line when Day 3 was skipped:** Say it again.

## 4.4 Day 4 complete

Screen type: Day complete

**Badge:** Day 4: My money, my time

**Message:** Day 4 done. You know what alcohol costs you, in money and in mornings. Soon, both come back to you. Day 5 opens in 12 hours. Tomorrow: what to say when someone offers you a drink.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 4. Taking back my time.

# Day 5

Goal: get ready for friends, parties and pressure.

## 5.0 Video: Your first no

Screen type: Video exercise. Shown first on Day 5, before 5.1.

**Title:** Your first no
**Time label:** 3 min
**Hook (first 5 seconds):** "The waiter turns to you. Everyone else ordered wine."
**Button:** Pick my line

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A busy restaurant table, warm light. A waiter's pen hovers. Every face at the table turns to Sam. | Your turn | The waiter turns to you. Everyone else ordered wine. (pause 1s) What do you say? | 9 |
| 2 | Title card. Then the same table, a few weeks after Sam's Day 7. Maya, Theo and two more friends. | Day 5: Your first no | Welcome to Day 5. Today is about other people. Most of them love you. Some of them pour drinks. Let's watch Sam, a few weeks from now. | 12 |
| 3 | The order goes round the table. Sam's hand taps the menu. A small heartbeat line on the edge of the frame speeds up. | The moment | The order goes round the table. Sam's heart beats a little faster. This is the moment most people fear. | 9 |
| 4 | Sam smiles at the waiter. Speech bubble: "A lime and soda, please." The waiter nods and moves on. | It takes 2 seconds | Sam says the line. The waiter nods. The table moves on. Most of the time, this is all. Two seconds. | 10 |
| 5 | Maya leans in: "Not drinking?" Sam: "I feel better without it. How was your trip?" Maya starts talking about her trip. | The question | Sometimes a friend asks why. Most of the time, it's curiosity, not an attack. A short, light answer ends it. Then ask about their life. | 13 |
| 6 | Theo lifts the bottle: "Oh, come on. One glass." Sam shakes the head, still smiling: "No thanks, I'm good." Theo shrugs and pours his own. | The push | Now and then, someone pushes. People push for lots of reasons. Habit. Wanting things to stay the same. Not wanting to drink alone. You don't need to work out why. Say your line again, the same way. When the answer stays the same, people stop asking. | 24 |
| 7 | A quick flash to a work dinner. Sam is the host, pours wine for a client, orders a sparkling water, and leads the talk. The client laughs. | At work too | At work, the same rule holds. If you host, your job is their glass and the talk. Pour for them. Order something good for you. People remember how you treat them, not what you drink. | 15 |
| 8 | Back at the restaurant, later. The friends are louder. Sam laughs too, sharp and awake, then checks the time and leaves at 11. | Still the fun | Watch the rest of the night. Sam laughs. Sam talks. Sam remembers every word, and leaves when Sam wants. | 11 |
| 9 | Saturday, 8 am. Sam opens the curtains and makes coffee. The phone shows the group chat: "Last night was so fun." | The morning after | And the next morning is Sam's. No fog. No checking what was said. The same fun night, without the cost. | 11 |
| 10 | Three quick shots of Sam: a wedding, a birthday, a beach bar on holiday. Each time, a calm shake of the head and a smile. | Every time gets easier | The first no is often the hardest. It gets easier each time. After a while, some friends order your drink for you. | 12 |
| 11 | Sam at home, 7 pm, pours sparkling water with lime into a tumbler and says a line out loud to the mirror. | Tonight: first drink, alcohol-free | Here is your job for tonight. Make your first drink an alcohol-free one. When you pour it or order it, say your line once, out loud. Next, you pick your line. | 16 |

Total: about 142 seconds (2 min 22 s). Add a 10-second music intro to reach about 2 min 32 s if the team wants it.

**Variant voice-overs (record these too):**

- Scene 11, `withdrawal` route only: "Here is your job for tonight. Make your first drink an alcohol-free one. When you pour it or order it, say your line once, out loud. After it, keep your drinking as it is now. Next, you pick your line."
- Scene 11, all six baby flags (`pregnant_*`, `trying_*`, `bf_*`) and `already_stopped`: "Here is your job for tonight. Pour yourself an alcohol-free drink you like. Say your line once, out loud, to a mirror or to one person. Next, you pick your line." On-screen text: "Tonight: say your line once".

Dev notes:

- Day 5 order becomes: 5.0 video, 5.1 read card, 5.2 ways to say no, 5.3 quiz, Day 5 exercise (if-then plans), 5.4 Day 5 complete.
- The button "Pick my line" goes to 5.1. The tonight action matches the existing Day 5 task card "First drink, alcohol-free" in exercises.md.
- Day 5 time label on Home goes up by 3 minutes. Tell the Home and timing writers.
- 5.1 card 1 must change to match scene 6 (no mind-reading). This rewrite belongs to the Day 5 writer. The psychologist's text is the model: "People push for lots of reasons. Habit. Wanting things to stay the same. Not wanting to drink alone. You don't need to work out why."
- Scene 7 shows the host case so 5.3 does not need to carry it alone. If the Day 5 writer adds a client-dinner situation to 5.3, keep the same advice.
- Sam is shown a few weeks after Day 7, so the user sees the no as a future rehearsal, not something to do this week.

## 5.1 Read card: Why people push you to drink

Screen type: Read card (2 cards, swipe)

**Card 1 title:** Why do people push?

**Card 1 body:**

Some people won't notice you're not drinking. Your close friends will. They notice because they care.

Now and then, someone pushes. "Go on, have one." "You're no fun."

People push for lots of reasons. Habit. Wanting the night to feel the same as always. Not wanting to drink alone. In many groups, a drink together says "you're one of us."

You don't need to work out why.

Expect a few questions on your first nights out. After a few weeks, most friends stop asking. The good ones stay your friends.

**Card 2 title:** You don't owe anyone a reason

**Card 2 body:**

You don't need to explain. You don't need to argue. You don't need to make anyone else stop.

A short, friendly no is enough. The calmer you are, the faster people move on.

**Button:** Show me how

## 5.2 Practice: Ways to say no

Screen type: Swipe cards

**Intro text:** Here are 6 ways to say no. Swipe through them and pick your favourite. One tip first. Say "I don't", not "I'm not allowed." "Not allowed" sounds like a rule someone gave you. "I don't" sounds like you. In one study, people who said "I don't" stuck to their goal more often [Patrick and Hagtvedt 2012].

**Card 1:** "No thanks, I don't drink."

**Card 2:** "I'm not drinking tonight. What are you having?"

**Card 3:** "I feel better without it."

**Card 4:** "I'll have a juice, thanks."

**Card 5:** "I don't drink these days. I sleep so much better."

**Card 6:** "I'm off it. I feel great. What's good here without alcohol?"

**Button on each card:** Make this my line

**After the user picks one:** "Great choice. Say it once now, out loud or in your head. Then try a short no in real life today. Next time someone offers you a coffee or a snack you don't want, try it. Say: 'No thanks, I'm good.' Small practice makes the big moment easier."

**Tip under the text:** Order your own drink first. A glass in your hand stops a lot of offers.

**Button:** I said it

**Reply after tap:** "Well done. It's saved to your Tools tab, so it's there when you need it."

Dev note: the default line is Card 1, "No thanks, I don't drink." "I'm driving tonight" is removed from the set (owner decision open: keep it as a hidden line in Tools only?). After "I said it", go to 5.2b.

## 5.2b When they ask why

Screen type: Swipe cards (one question per card, the answer line below it)

**Title:** When they ask why

**Intro text:** People ask the same few questions. A short answer, then a new topic, ends most of them. Pick any you like. They all go to your Tools tab.

**Card 1:** They ask: "Why not?" / You say: "I feel better without it. Anyway, how was your trip?"

**Card 2:** They ask: "For how long?" / You say: "No end date. I like it."

**Card 3:** They ask: "Are you pregnant?" / You say: "Nope. I don't drink. It suits me."

**Card 4:** They ask: "Are you pregnant?" / You say: "It's private. How was your week?"

**Card 5:** They ask: "Not even one?" / You say: "Not even one. I'm good, thanks."

**Small line under card 3 and card 4:** If this question hurts, you're free to say "Not tonight" and change the subject.

**Button on each card:** Save this one

**Button at the end:** Done

Dev note: hide card 3 for `pregnant_stop_now` and `pregnant_dependent`. Card 4 shows for everyone. Saved lines go to Tools under "My lines", below the main no line. "Done" with nothing saved is fine.

## 5.3 Quiz: What would you do?

Screen type: Quiz (one situation per screen, 3 answer options)

**Intro text:** Six real-life moments. Pick what you would do. There is a best answer for each, but no wrong person.

### Situation 1: Your boss offers you a drink at a work dinner.

**Options:**

- A. Smile, say "No thanks", and order a soft drink. **(best answer)**
- B. Take the drink so it isn't awkward.
- C. Tell the whole table your full story about alcohol.

**Reply if A:** "Good choice. A smile and a short no is enough. Most people won't think twice about it."

**Reply if B:** "Lots of people feel that pull. But a short, friendly no is far less awkward than you think. Try this: smile, say 'No thanks', and order a soft drink."

**Reply if C:** "You don't owe anyone your story. A short, friendly 'No thanks' is enough. You decide who hears more, and when."

### Situation 2: A friend says, "Go on, one won't hurt."

**Options:**

- A. "One always leads to more for me. No thanks." **(best answer)**
- B. Have one to keep them happy.
- C. Get angry and walk away.

**Reply if A:** "Good choice. It's honest, it's calm, and it closes the topic. A good friend will let it go."

**Reply if B:** "That's a common move, and it's kind to want to please a friend. But one drink is how the trap opens again. Try this: 'One always leads to more for me. No thanks.'"

**Reply if C:** "It's normal to feel annoyed. But anger keeps the topic going. A calm line ends it faster. Try this: 'One always leads to more for me. No thanks.'"

### Situation 3: You feel left out at a party.

**Options:**

- A. Get a soft drink to hold, find someone to talk to, and leave early if you want to. **(best answer)**
- B. Have a drink so you fit in.
- C. Stay away from every party from now on.

**Reply if A:** "Good choice. A glass in your hand stops most questions. A good talk makes the night. And leaving early is always allowed."

**Reply if B:** "Feeling left out is hard. But the drink won't fix it. It brings back the trap. Try this: grab a soft drink, find one person to talk to, and leave when you want."

**Reply if C:** "Taking a break from parties in the first weeks is fine. But you don't have to give up fun forever. Try this: grab a soft drink, find one person to talk to, and leave when you want."

### Situation 4: You host a client dinner. The client orders a bottle of wine for the table.

**Options:**

- A. Pour for them, order a fresh lime soda for yourself, and lead the talk. **(best answer)**
- B. Have one glass to be polite.
- C. Say nothing and fake-sip all night.

**Reply if A:** "Good choice. You're the host. Your job is their glass and the talk. Clients watch how you treat them, not what you drink."

**Reply if B:** "Many people feel this pull. Pressure at social events is one of the most common reasons people start drinking again [Marlatt and Gordon 1985]. Try this: pour for them, order a fresh drink for you, and lead the talk."

**Reply if C:** "Lots of people try this. It's tiring, and a full glass gets topped up all night. Try this: pour for them, order a fresh drink for you, and lead the talk."

### Situation 5: A friend says, "Wait, you're not drinking? Are you pregnant?"

**Options:**

- A. Smile. "Nope. I feel better without it. What are you having?" **(best answer)**
- B. Laugh, and take a drink to end the questions.
- C. Explain your health worries in detail.

**Reply if A:** "Good choice. Light and short. Then turn the talk back to them. Most people move on in seconds."

**Reply if B:** "The question feels awkward. A drink ends the question and starts the old habit again. Try this: 'Nope. I feel better without it.'"

**Reply if C:** "You owe nobody your story. A short line works best. Save the long talk for people you choose."

**Small line under every reply:** If this question hurts, you're free to say "Not tonight" and change the subject.

### Situation 5, for `pregnant_stop_now` and `pregnant_dependent`: A friend asks, "Why aren't you drinking tonight?"

**Options:**

- A. Smile. "I'm not drinking these days. What are you having?" **(best answer)**
- B. Take a drink to end the questions.
- C. Tell them more than you want to share.

**Reply if A:** "Good choice. Light and short. Then turn the talk back to them. You decide who hears more, and when."

**Reply if B:** "The question feels awkward. Please don't drink to end it. Your doctor or midwife is there to help if not drinking feels hard. Try this: 'I'm not drinking these days. What are you having?'"

**Reply if C:** "You owe nobody your story. A short line works best. Share your news when you choose."

### Situation 6: Friday night. Your partner opens a bottle and pours two glasses.

**Options:**

- A. "Not for me tonight. Pour me one of the fizzy ones?" Then sit and enjoy the evening together. **(best answer)**
- B. Drink it so the evening feels normal.
- C. Go to another room for the night.

**Link under the options:** Skip this one

**Reply if A:** "Good choice. The evening is about the two of you, not the wine. Tell them before Friday, so it's no surprise."

**Reply if B:** "Lots of people feel this pull at home. A glass on the sofa is still the old habit. Try this: 'Not for me tonight. Pour me one of the fizzy ones?' Then sit together."

**Reply if C:** "Taking space on a hard night is fine. But you don't need to hide in your own home. Try this: 'Not for me tonight. Pour me one of the fizzy ones?' Then sit together."

**Small line under every Situation 6 reply:** Partner still drinks? You don't need them to stop. Ask for one or two clear things, like "Please don't offer me one." If home doesn't feel safe, tell your coach. In danger? Call [local emergency number].

Dev note: order Situations 1 to 6. `pregnant_*` users see the pregnancy version of Situation 5, never the "Are you pregnant?" version. The app does not ask about relationships.

**Closing card after the quiz:** "You're ready. You know what to say. A short, friendly no is enough, and most friends get used to it fast."

**Button:** Finish Day 5

## 5.4a Try the words

Same screen as 3.4a.

**Small line under the big text, Day 5 (5.4a):** Say it, then say your no line straight after.

**Small line when no no-line is saved yet:** Say it once more.

## 5.4 Day 5 complete

Screen type: Day complete

**Badge:** Day 5: I know how to say no

**Message:** Day 5 done. You have your line, and you've practised it. When someone offers you a drink, you'll be ready. Day 6 opens in 12 hours. Tomorrow: your tools for cravings and sleep.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 5. Ready for anything.

# Day 6

Goal: give the user tools for the hard moments after Day 7.

## 6.0 Am I giving something up?

Screen type: Read card (3 cards, swipe). Shown before the Day 6 video (6.1).

**Card 1 title:** Am I giving something up?

**Card 1 body:**

Many people feel a loss when they stop. Alcohol has been part of Friday nights, dinners and hard days for years. Feeling a loss is normal.

Let's look at what goes, and what stays.

What goes: a buzz for an hour or two. The dip after it. Rough mornings. The money. The 3 am worry about what you said.

What stays: your friends, the end of the work day, music, food, fun and rest. And you.

**Card 2 title:** What was the drink doing?

**Card 2 body:**

Think back to Day 1. For many people, part of the good feeling from a drink is relief. The drink eases the restless, flat feeling the last drink left behind [NIAAA].

When you stop, the dip fades too. Then you no longer need the relief.

Losing the relief is not a loss. Losing the dip is a gain.

**Card 3 title:** What you get back

**Card 3 body:**

On Day 2, you put this on your side of the scale: [top gain].

Stopping is a trade. You give up a short buzz. You get [top gain] back, every day.

**Card 3 body when [top gain] is empty:** Stopping is a trade. You give up a short buzz. You get your mornings, your money and your time back.

**Question on card 3:** On Day 2, you said [Day 2 scale answer]. For you, which side of the scale is heavier now?

**Options:** What alcohol takes / About even / What alcohol gives / I'm not sure yet

**Reply if the answer moved toward "What alcohol takes":** "Your scale moved this week. You moved it, with your own data."

**Reply if the answer stayed the same:** "Thanks for being honest. Tomorrow, you see for yourself. Keep your Day 2 list close."

**Reply if the answer moved toward "What alcohol gives":** "Thanks for being honest. A hard week makes the drink look bigger. Talk it through with your coach before Day 7, or redo Day 2's next-morning test."

**Button:** Next

Dev note: [top gain] = `gains.top`. [Day 2 scale answer] shows as "what alcohol takes is heavier", "it's about even", "what alcohol gives is heavier" or "you weren't sure yet". If `scale.day2` is empty, hide the first sentence of the question. Order for "moved toward": gives < unsure = even < takes. Save as `scale.day6`. Same for every route, baby flag and `already_stopped`. Card 2 wording for light drinkers `[advisor]`.

## 6.1 Video: Ride the wave

Screen type: Video exercise

**Title:** Ride the wave
**Time label:** 4 min
**Hook (first 5 seconds):** "It's 7 pm on your first free evening. The pull comes."
**Button:** Practise the breathing

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Sam on the sofa, 7 pm. The phone buzzes: "Drinks?". Behind Sam, through the window, a wave rises far out at sea. | 7 pm. The pull comes. | It's 7 pm on your first free evening. The pull comes. (pause 1s) What do you do in the next 10 minutes? | 11 |
| 2 | A calm ocean at sunrise. Small waves. Title card. | Day 6: Ride the wave | Welcome to Day 6. Day 7 comes next. Today, you get ready for what comes after. | 9 |
| 3 | The wave grows. Sam watches from the beach. Small pictures float over the water: a group chat, a wine list, a sunny terrace. | Cravings are normal | After you stop, you'll feel cravings sometimes. Most people who stop feel them, most of all in the first weeks. For some people, a craving is a feeling in the body. For many, it's the Friday feeling. The same tools work for all of them. | 22 |
| 4 | The wave rises, peaks and falls. A curved line traces its shape across the screen. | Rise. Peak. Fall. | A craving is like a wave. It rises. It peaks. Then it falls. It always falls, even when it feels like it won't. | 12 |
| 5 | A kitchen timer ticks. As the hand moves, the wave shrinks. | It passes. When data exists, add: "Your urge went from [before] to [after] in 10 minutes." | Here's the key. The craving passes whether you drink or not. A drink ends this one craving. It also teaches your brain to send the next one, and the next. | 15 |
| 6 | Sam runs into the sea and pushes against a wave. It knocks Sam over. Then Sam paddles out on a board and rides the next wave calmly to the shore. | Don't fight it. Ride it. | Most people try to fight a craving. They grit their teeth and tell themselves, "Don't think about a drink." Fighting a wave knocks you over. So you ride it. First, notice it. Say to yourself, "This is a craving. It will pass." | 21 |
| 7 | Close-up of Sam, eyes closed. A soft circle grows on the in-breath, holds, and shrinks on the out-breath. A counter shows 1 to 5. | Breathe in 5. Hold 5. Out 5. | Second, breathe slowly. In for 5 seconds. Hold for 5. Out for 5. Let's do one now. Breathe in, 2, 3, 4, 5. Hold, 2, 3, 4, 5. And out, 2, 3, 4, 5. | 24 |
| 8 | Three quick shots: Sam makes a cup of tea, walks round the block, texts Maya. Then taps the SOS button on the phone. | Move | Third, move. Make a cup of tea. Walk round the block. Text your support person. Or tap SOS and play your script. | 12 |
| 9 | The user's reasons from Day 0 float above the waves, one by one. | [reason 1] / [reason 2] / [reason 3] | Fourth, remember why. Read the reasons you wrote on Day 0. The craving is loud. Your reasons last longer. | 10 |
| 10 | A calendar runs along the bottom. Week by week, the waves get smaller. Then, in week 6, one tall wave rises out of a flat sea. Sam stands, breathes, and the tall wave falls like the others. | A big wave later is normal | Over the weeks, most waves get smaller, and they come less often. (pause 1s) One more thing to know. Some day, weeks from now, a big craving comes out of nowhere. A song. A smell. A bad day. A holiday. This is normal. It does not mean you are going backwards. Ride it the same way. It falls, the same as the others. | 29 |
| 11 | The sea goes still. A plain card with a red cross icon and the word "Emergency". Calm, clear design, no alarm sounds. The signs appear as a list. | A craving is not dangerous. These signs are. | One more thing. A craving is a feeling. It is not dangerous. Some signs are. After you stop, watch for these. Bad shaking. Seeing or hearing things others don't. Feeling confused. A fit. Walking unsteadily, or seeing double. Being sick again and again. Chest pain. A high temperature with a racing heart. These are not cravings. Call emergency services straight away. These signs most often start in the first 3 days. Some start within hours. Keep watching for a full week. | 39 |
| 12 | Back to the calm sea at sunrise. Sam's phone shows a slider from 0 to 10. | Tonight: rate it, breathe, rate it again | Here is your job for tonight. The next time you want a drink, rate the urge from 0 to 10. Breathe 5-5-5 once. Rate it again. Then decide. Next, let's practise the breathing. | 18 |

Total: about 222 seconds (3 min 42 s).

**Variant voice-overs (record these too):**

- Scene 2, redo after a slip (Slip rule): "Welcome back to Day 6. Tomorrow, you do Day 7 again, without a drink. Today, you get ready for what comes after."
- Scene 12, `withdrawal` route only: "Here is your job for tonight. The next time you want a drink, rate the urge from 0 to 10. Breathe 5-5-5 once. Rate it again. Then have your drink as normal. Next, let's practise the breathing."
- Scene 12, all six baby flags (`pregnant_*`, `trying_*`, `bf_*`) and `already_stopped`: "Here is your job for tonight. The next time you want a drink, rate the urge from 0 to 10. Breathe 5-5-5 once. Rate it again. Notice what the urge did. Next, let's practise the breathing."

Dev notes:

- The button "Practise the breathing" goes to 6.2.
- Scene 4 ("Rise. Peak. Fall.") keeps the version already in the scripts. It says nothing about how long a craving lasts.
- Scene 11 tells users "Tap SOS, then 'I feel unwell'" on screen only, as a button under the card, to save time in the voice-over. On-screen button text: "See what to do".
- Safety change: scene 11 uses the master danger-sign text: it adds unsteady walking, double vision, being sick again and again, chest pain and a high temperature with a racing heart. The timing line says signs most often start in the first 3 days and some start within hours, because fits most often come at 12 to 48 hours. The 7.7 and Emergency screens use the same X8 text.
- Scene 2 has no day count. Day 7 is a picked date, not always tomorrow.
- "Have your drink as normal" lines play for the `withdrawal` route only. `medicine` users hear the default.
- The "Friday feeling" line covers grey-area drinkers without a separate cut.

## 6.2 Tool: 5-5-5 breathing

Screen type: Script player (breathing circle)

**Title:** 5-5-5 breathing

**Intro text:** This is your calm-down tool. Use it any time a craving hits. It takes about 75 seconds. Sit or stand. Let your shoulders drop.

**Button:** Start

**On-screen prompts (loop 5 times):**

- "Breathe in" (circle grows, counter 1 to 5)
- "Hold" (circle stays full, counter 1 to 5)
- "Breathe out" (circle shrinks, counter 1 to 5)

**Round counter:** Round [1] of 5

**Voice (optional, first round only):** "Breathe in through your nose. Hold it gently. Now let it out slowly through your mouth."

**After round 5:** "Well done. Notice how you feel now, compared to a minute ago. This tool is always in your Tools tab, and it opens after every SOS script."

**Buttons:** Do it again / Done

## 6.3 Read card: Sleep without alcohol

Screen type: Read card (2 cards, swipe)

**Card 1 title:** Sleep without alcohol

**Card 1 body:**

The first few nights without alcohol are often hard. You might wake up a lot or have strange dreams. This is normal. It is your brain getting back to its own rhythm.

It gets better. Most people find their sleep is deeper and more restful after a few weeks [NIAAA].

**Card 2 title:** 4 habits for better sleep

**Card 2 body:**

1. Wake up at the same time every day, even at weekends.
2. No screens for 1 hour before bed.
3. No coffee, tea or energy drinks after 2 pm.
4. Still awake after 20 minutes? Get up. Do something calm in low light. Go back to bed when you feel sleepy.

Source tag for card 2: [NHS]

**Button:** Got it

**Message after 3 bad nights in a row** (sleep "Badly" in the daily check-in, or a rested score of 3 or lower in the sleep log):

"You've had 3 hard nights in a row. That's tough, and it's common after stopping. Sleep usually gets better within a few weeks [NIAAA]. Try the Sleep reset. It takes 5 minutes to set up."

**Buttons:** Start sleep reset (opens O2.1 directly) / Not now

**Extra line in the first 7 days after Day 7:** Bad sleep with shaking, sweating or confusion? Tap SOS, then "I feel unwell".

**Message after 2 weeks of poor sleep** (sleep "Badly", or a rested score of 3 or lower, on 10 of the last 14 nights):

"Your sleep has been hard for 2 weeks. Please talk to a doctor. Poor sleep after stopping has good treatments, and most don't need sleeping pills [AASM 2017]."

**Buttons:** Find a doctor / Not now

## 6.3e The first few weeks, honestly

Screen type: Read card (4 cards, swipe). Shown after the Day 6 exercise (6.3d), before 6.4. After Day 6 it lives in Tools, under "The first few weeks, honestly".

**Card 1 title:** The first few weeks, honestly

**Card 1 body:**

The first days are about getting through. Weeks 2 to 6 bring different surprises. Here is what many people notice, so none of it catches you off guard.

Some days feel great. Some feel flat. Both are normal.

**Card 2 title:** Flat days

**Card 2 body:**

Low mood and worry are common in the first weeks after stopping. For most people, they ease within about 4 weeks [Brown and Schuckit 1988].

Evenings feel long. You have hours back, and no plan for them yet. Your evening plan and your Good things plan help here.

Feelings come back louder. Anger, sadness and joy all feel bigger. Alcohol used to dull them.

**Red box at the bottom of card 2:** Low mood for more than 2 weeks, or getting worse? Talk to a doctor. Thoughts of hurting yourself? Get support now.

**Buttons in the red box:** Find a clinic near me / Get support now (opens the crisis card)

**Card 3 title:** Sleep

**Card 3 body:**

Sleep often stays broken for the first 2 to 4 weeks. For some people, it takes longer [NIAAA] [Brower 2001].

For most people, it gets better. Keep your wake-up time the same every day, even after a bad night.

If sleep stays hard for 2 weeks, LastSip points you to help.

**Card 4 title:** Cravings come back

**Card 4 body:**

Cravings fade over the weeks. Then, one day, a big one comes out of nowhere. A song. A smell. A bad day. A holiday. Payday.

This is normal. It does not mean you are going backwards. Your brain keeps the old habit and the new one side by side [Bouton 2004].

Ride it the same way. It falls, like the others.

**Small line under card 4:** Shaking, sweating, confusion or seeing things are not part of this. Tap SOS, then "I feel unwell".

**Button on last card:** Got it

Dev note: shows to everyone, once, on Day 6. No Home re-shows on Day 10 or Day 28. The Home card W2 links here. Timings (mood about 4 weeks, sleep 2 to 4 weeks) `[advisor]`.

## 6.3f Medicine helps too

Screen type: Read card (2 cards, swipe). Shown after 6.3e, before 6.4. Shown to users with an AUDIT-C score of 5 or more, or route `withdrawal` or `medicine`, or any user who saw D.5. All users find it later in Tools, under "Medicine helps too".

**Card 1 title:** Medicine helps too

**Card 1 body:**

Some people stop with lessons and support alone. Many do better with medicine and support together [NICE CG115] [Jonas 2014].

Doctors use a few medicines to cut cravings and help people stay stopped. Taking one is a normal part of treatment. It is not a sign of weakness.

None of the four medicines below is addictive.

They help many people, not everyone. Your doctor decides if one fits you.

**Card 2 title:** The main ones

**Card 2 body:**

- Naltrexone. Takes some of the pull and the reward out of drinking. Not for people who take opioid painkillers, such as codeine or tramadol.
- Acamprosate. Helps your brain settle after you stop, so cravings are weaker. A doctor starts it soon after your last drink.
- Nalmefene. Used in the UK and parts of Europe to help people drink less. You take it on days you think you'll drink.
- Disulfiram. Makes you feel sick if you drink any alcohol, even a little. The reaction is strong, so a doctor gives it only with close support.

Some doctors also use other medicines for some people.

**Footer on card 2:** Ask your doctor: "Is there a medicine to help me stay stopped?"

**Line for users on any of these medicines (always shown, small text):** On one of these medicines? Follow your doctor's plan for Day 7. Do not have the Day 7 drink.

**Line for all six baby flags (replaces the footer):** Pregnant, breastfeeding or trying for a baby? Your doctor or midwife decides which medicines are safe for you. Ask them at your next visit.

**Buttons:** Add this question to my doctor list / Got it

**Reply after "Add this question to my doctor list":** "Added. It's on your doctor card."

Dev note: the question goes on the doctor card and the doctor summary. No doses, no brand names, no links to buy. Every line, including "none is addictive", the opioid warning and the disulfiram line `[advisor]`.

## 6.4 Record your script

Screen type: Voice recorder

**Title:** Record your script

**Intro text:** Hearing your own voice helps you believe the words. You'll read your main craving script out loud. LastSip saves it, and plays it when you tap SOS.

**Tips (small text):**

- Find a quiet spot.
- Hold the phone about a hand's width from your mouth.
- Read slowly and calmly, as if you're talking to a friend.
- It's fine to stumble. Keep going.

**Script on screen:** Script 1, Version A, voice lines only. See "Craving scripts" below. The "Screen:" lines are not read out.

**Buttons:**

- Record
- Stop
- Play back
- Record again
- Save
- Use the app voice instead

**Reply after saving:** "Saved. Your voice is now your SOS script. You're ready for tomorrow."

**Reply after "Use the app voice instead":** "No problem. The app voice plays your script. Record your own any time in the Tools tab."

## 6.5a Try the words

Same screen as 3.4a.

**Small line under the big text, Day 6 (6.5a):** Last practice before Day 7.

## 6.5d Your Day 7

Step on 6.5, shown before the Day 6 message (it confirms the date from 0.6d).

Who sees it: `safe` and `check` users with no baby flag, `already_stopped` users, and 0.4b-plan option 4. Hidden for the `withdrawal` and `medicine` routes, every baby flag and a slip redo.

**Title:** Your Day 7

**Body:** Your Day 7 is [Day 7 weekday], [Day 7 date]. Still a good day? A good Day 7 has:

- no party, brunch, wedding or work dinner in the 3 days after it
- an evening at home, with no driving
- a quiet 30 minutes for the lesson

**Buttons:** Keep [Day 7 weekday] / Pick another day

**Button label when the stored date is earlier than Day 6 done + 12 hours:** Tomorrow

**Date picker label (after "Pick another day"):** Your Day 7

**Line under the picker:** Pick a day in the next 7 days.

**Reply after "Keep":** "Day 7 is on [Day 7 weekday], [Day 7 date]. Until then, keep your week as it is. Don't stock up."

**Reply after a new date:** "Day 7 is on [Day 7 weekday], [Day 7 date]. Until then, keep your week as it is. Don't stock up."

Dev note: range at this step: tomorrow to 7 days after Day 6 is done. Day 7 opens at 00:00 on `plan.day7Date`, never sooner than Day 6 done + 12 hours. If `plan.day7Date` is empty, Day 7 opens 12 hours after Day 6 is done. If the user's lock names an event ("I've talked to a doctor" for `pregnant_stop_now`, "I'm home" for 0.4b-plan option 2), Day 7 opens at the later of the two. A slip redo opens Day 7 12 hours after the redo of Day 6 is done. After 7 days with no Day 7, the missed lesson nudge runs.

## 6.5 Day 6 complete

Screen type: Day complete

**Badge:** Day 6: I am ready

**Message (drink path):** Day 6 done. You know how to ride a wave, calm your body and sleep better. Day 7 is on [Day 7 weekday]. Buy one drink only. Not a pack.

**Message (no-drink path):** Day 6 done. You know how to ride a wave, calm your body and sleep better. Day 7 is on [Day 7 weekday].

**Message (no-drink path, when `plan.day7Date` is empty):** Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you do Day 7 with your reasons, not a glass. Don't buy a drink.

**Message (`withdrawal` and `medicine` routes):** Day 6 done. You know how to ride a wave, calm your body and sleep better. Your next step is your doctor's plan. Day 7 opens on the day the plan says.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 6. Tomorrow is the big day.

**Share card text (`withdrawal` and `medicine` routes):** Day 6. Ready for my next step.

Dev note: the old "Extra line for users sent to screen 0.4b" is removed (the new message covers it). The no-drink path covers all six baby flags and `already_stopped`.

# Day 7

Goal: the user has one last drink (or none, if they are on a doctor's plan), pours the rest away, and becomes a non-drinker.

Lock rule: Day 7 stays closed for users on the `withdrawal` or `medicine` route, and for `_dependent` baby flags, until they choose a plan outcome in "What did your doctor say?" (0.4b-plan). The outcome sets the day and the version. `pregnant_stop_now` opens after "I've talked to a doctor". All `check` and `safe` users, and `trying_stop_now` and `bf_stop_now`, have no lock (a baby flag never removes a route lock).

Open time: Day 7 opens at 00:00 on `plan.day7Date`, never sooner than 12 hours after Day 6 is done. 0.4b-plan options 1 and 3 write `plan.day7Date`. 0.6d and 6.5d set it for `safe` and `check` users with no baby flag, and for `already_stopped`. If `plan.day7Date` is empty, Day 7 opens 12 hours after Day 6 is done. If the user's lock names an event ("I've talked to a doctor" for `pregnant_stop_now`, "I'm home" for 0.4b-plan option 2), Day 7 opens at the later of the two. A slip redo opens Day 7 12 hours after the redo of Day 6 is done.

Slip rule: when a user redoes Day 7 after a slip, Day 7 always uses the no-drink version of 7.1 and 7.3. There is no planned last drink after a slip. The "Do it with a drink" button and the 7.0 drink questions do not show.

On a redo after a slip, use these lines instead:

- **6.1 scene 2 voice-over:** "Welcome back to Day 6. Tomorrow, you do Day 7 again, without a drink. Today, you get ready for what comes after."
- **6.5 message:** "Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you do Day 7 again, with your reasons, not a glass. Don't buy a drink."
- **Home Day 7 day line:** "Your fresh start."
- **Day 7 push (full):** "Today is Day 7 again. Your fresh start. Find 30 quiet minutes and open LastSip."
- **Day 7 push (private):** "You have a new message."

## 7.0a Day 7 closed (locked users only)

Screen type: Read card

**Title:** Day 7 is waiting for you

**Body for the `withdrawal` route:**

You've done Days 1 to 6. Well done.

Day 7 opens when your doctor's plan says. For you, stopping all at once is not safe. A doctor helps you stop safely.

Keep drinking your usual amount until you have their plan. Don't drink more. When you have it, tap "I've talked to a doctor".

**Body for the `medicine` route:**

You've done Days 1 to 6. Well done.

Before Day 7, please talk to a doctor about your medicine and your drinking. Stopping alcohol is safe for you. Don't stop or change your medicine on your own. When you have their plan, tap "I've talked to a doctor".

**Body for a set stop day (0.4b-plan options 1 and 3):** You've done Days 1 to 6. Well done. Day 7 opens on [date], your stop day. Follow your doctor's plan until then.

**Body for a clinic stay (0.4b-plan option 2):** You've done Days 1 to 6. Well done. Day 7 opens when you're home from the clinic. Tap "I'm home" when you're back.

**Body for baby flags:** the 7.0a body in the "Baby flags" table under 0.4b.

**Buttons:** I've talked to a doctor / Show my doctor summary / Find a clinic near me

**Link:** Hard to get a doctor? (opens 0.4b-help, `withdrawal` and `medicine` only)

## 7.0 Before you start

Screen type: Quiz (yes or no, one question per screen)

**Title:** Before you start

**Intro text:** Today is Day 7. Three quick safety checks first.

**Extra line at the top for users on a doctor's plan:** Your doctor's plan comes first today.

**Buttons before the questions:** Do it with a drink / Do it without a drink

**Line above the drink buttons (all users who see them):** Took a sleeping pill, a calming pill or a strong painkiller today? Then do Day 7 without a drink. `[advisor]`

Dev note: on a doctor's plan, the drink buttons show only for 0.4b-plan option 4 without a baby flag, the `medicine` route or the liver flag. All other doctor-plan users go straight to the no-drink version.

**Users with a baby flag or `already_stopped`** do not see these buttons or Questions 1 and 3. Day 7 always uses the no-drink version for them.

**Question 1:** In the last 3 days, did you drink a lot more than usual?

- Reply if Yes: "Thanks for being honest. Many people do this before a last drink. If you drank a lot every day this week, please talk to a doctor before you stop. If it was one or two big nights, go on, and watch for the danger signs this week."
- Buttons after Yes: Go on / Find a doctor
- Reply after "Go on": "Okay. Please tell someone you trust that you're stopping today. Keep the Emergency screen close this week." Then the next question shows.
- Reply if No: "Good. Next question."

**Question 2:** Are you taking any medicine from a doctor to help you stop drinking?

- Reply if Yes: "Then don't have a drink today. Some of these medicines react badly with alcohol. Others work best with no alcohol at all. You'll do today's lesson without a drink. Follow your doctor's plan."
- Effect: the app plays the no-drink version of 7.1 and 7.3.
- Reply if No: "Thanks. One more."

**Question 3:** Will you drive in the next 12 hours?

- Reply if Yes: "Please don't drive after your drink. Do this lesson once you are home for the night."
- Buttons after Yes: I'll do it later / I'm home for the night
- Reply if No: "All set."

**Button:** Next

## 7.1a Quick check

Shown first on Day 7 step 7.1, before the body. Who sees it: `safe` and `check` users with no baby flag, `already_stopped`, and 0.4b-plan option 4. Hidden for the `withdrawal` and `medicine` routes, every baby flag and a slip redo.

**Title:** Quick check

**Question:** Any party, brunch, wedding or work dinner in the next 3 days?

**Buttons:** No / Yes

**Reply if No:** "Good. A quiet start makes the first days easier."

**Reply if Yes:** "Big events in the first days are a common time to slip [Marlatt and Gordon 1985]. Move Day 7 to a quieter day, or go on with an event plan."

**Buttons after Yes:** Move Day 7 / Go on with a plan

**Reply after "Go on with a plan":** "Okay. After today, open the Event planner in Tools and plan it. Order your own drink first, and set a time to leave."

Dev note: "Move Day 7" opens the 6.5d date picker (same range) and closes Day 7 until the new date. The diary and "Yesterday's task" for today stay done. Users move Day 7 once at most from 7.1. The second time, show only "Go on with a plan". "Go on with a plan" sets a flag so the first weekend card and the Event planner card show on Day 8.

## 7.1 Get ready

Screen type: Read card

**Title:** Today is the day

**Body:**

You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.

Today, you have one last drink. Then you pour away the rest of the alcohol at home.

Here is what you need:

- One drink. Only one.
- A quiet place where nobody will interrupt you.
- 30 minutes.
- Your phone on silent, with other apps closed.

No drink with you? Tap "I don't have a drink".

**Buttons:** I'm ready / I don't have a drink (plays the no-drink version)

**No-drink version body** (shown in the same cases as the 7.3 no-drink version):

You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.

Today, you do this lesson without a drink. It is the safe choice for you.

At the end, you clear the alcohol from your home. For real.

You need a quiet place and 30 minutes. Put your phone on silent.

**Line for `withdrawal`, `medicine` and all `_dependent` flags (replaces "At the end, you clear the alcohol from your home. For real."):** At the end, you clear the alcohol from your home, as your doctor's plan says.

**Button:** I'm ready

## 7.2 Your reasons

Screen type: Read card (one reason per screen, large text, tap to go on)

**Title:** Why you are doing this

**Line above the first reason:** On Day 0, you told us why you want to stop.

**Then, one per screen:** [reason 1] / [reason 2] / [reason 3] (skip empty reasons)

**Last screen:** These are your reasons. Keep them in mind for the next few minutes.

**Button:** Start the video

## 7.3 Video: The last sip

Screen type: Video exercise (guided)

**Title:** The last sip
**Time label:** 5 min
**Hook (first 5 seconds):** "This is the last drink Sam plans to have. Today, you have yours."
**Button:** Clear my home

Note: the user follows along with their real drink. Leave the pauses in. Use only a soft background tone under the pauses.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Warm, soft light. A simple table by a window. Sam sits down with one drink. | Day 7: The last sip | This is the last drink Sam plans to have. (pause 1s) Today, you have yours. Welcome to Day 7. For the next few minutes, follow my voice. Do each step with your real drink. Take your time. | 19 |
| 2 | Close-up of the drink on the table. Nothing else in the frame. | Look | Put your drink on the table in front of you. Sit down. Look at it. (pause 2s) Look at the colour. The glass or the bottle. The label. (pause 2s) This small thing has taken a big place in your life. Today, you see it as it is. | 25 |
| 3 | Sam's hand opens the drink and lifts it toward the face. The camera stays on Sam's face, not the drink. | Smell | Now open it. Bring it close and smell it. (pause 2s) Notice the smell on its own. Not the memories. Not the party, or the end of a long day. Only the smell. (pause 2s) | 19 |
| 4 | Small pictures from Day 2 float past: a feather, a scale, a pillow. | The old story | For years, your brain told you this drink meant calm. Fun. A reward. On Day 2, you checked those stories one by one. Now, let's check the drink itself. | 14 |
| 5 | Sam takes a slow sip and holds it, eyes closed. Calm and curious. | Hold it | Take one slow sip. Don't swallow yet. Hold it in your mouth. (pause 3s) Notice the taste. Is it sweet? Bitter? Does it burn a little? (pause 3s) There's no right answer. Only what you notice. | 22 |
| 6 | Sam swallows. The camera stays on Sam's face. A small, honest look of relief. Then a still, thinking face. Nothing changes in the room. | What changed? | Now swallow. Feel it go down. (pause 3s) Wait a moment. Notice what changes. (pause 5s) It felt good, or it felt like nothing much. Both are fine. If it felt good, ask what felt good. For many people, the good part is a low feeling going away. The last drink helped make the low feeling [NIAAA]. If it felt like nothing much, notice how small it is. (pause 3s) Either way, it solved no problem in your life. The promise was always bigger than the drink. | 50 |
| 7 | Sam puts the glass down and pushes it a little away. Three questions appear one by one. | What has it given me? / What has it taken? / Is it worth it? When data exists, add: "Your test: [actual 1 hour] after one hour. [actual morning] the next morning." | Put the glass down. Now ask yourself three questions. What has this given me? (pause 3s) What has it taken from me? (pause 3s) Is it worth it? (pause 3s) | 21 |
| 8 | The user's reasons appear on screen, one after another, in large text. | [reason 1] / [reason 2] / [reason 3] | Read your reasons on the screen. (pause 5s) These are what you choose today. | 12 |
| 9 | Sam stands, walks to the sink and pours the drink away. Slow motion on Sam's face, not on the liquid. | Pour it away | Now stand up. Take your drink to the sink. (pause 3s) Pour it away. Slowly. Watch it go. (pause 5s) Your body never has to clean up this one. | 21 |
| 10 | The empty bottle goes into the recycling. The lid closes. Sam glances at a kitchen cupboard. | Clear it out | Put the empty bottle in the bin. Other alcohol at home? Right after this, you clear it. The next screen shows you how. | 12 |
| 11 | Sam sits back down. A soft circle grows and shrinks with a counter from 1 to 5. | Breathe in 5. Hold 5. Out 5. | Come back and sit down. Let's breathe together. Breathe in, 2, 3, 4, 5. Hold, 2, 3, 4, 5. Out, 2, 3, 4, 5. (pause 2s) | 22 |
| 12 | Light fills the room. Sam stands at the open window. A flicker of doubt crosses Sam's face, then a calm, slow nod. | You are a non-drinker | This was your last drink. (pause 2s) From this moment, you are a non-drinker. Not someone trying to stop. A person who doesn't drink, and who keeps choosing it, day by day. (pause 2s) Tomorrow, part of you might still want one. Cravings on Day 8 are normal. Non-drinkers feel the pull too, now and then. It doesn't change who you are. Who you are shows in what you do next. | 36 |
| 13 | Sam picks up the phone and sends a short message to Maya: "Hard hour starts at 7. Check in?" A heart comes back. | Tonight: follow your plan | Here is your job for tonight. Follow your evening plan. Before your hard hour, send one message to your support person. Next, you clear your home. Then you make your promise. | 13 |

Total: about 286 seconds (4 min 46 s).

Dev notes:

- The button "Clear my home" opens 7.3b (draft D), where the home gets cleared. Then 7.4.
- Scene 7 no longer offers a second sip. One sip is the whole ritual.
- Scene 10 hands the clearing to 7.3b, so the home is cleared in one place only. 7.3b offers "give it away" for gifted or costly bottles.
- Scene 13 uses "support person" in the voice-over because recorded lines never speak personal data. On-screen text under the caption bar: "Text [support name] before [hard hour time]." Hide the second half if the user set no hard hour on Day 6.
- Who sees this version: unchanged. It shows only when the user chose "Do it with a drink" and passed 7.0.
- Safety change: none. Scene 12 now warns about Day 8 cravings, which lowers the risk of a "so I failed" slip on the first evening.

### 7.3 No-drink version

**Shown when:** any baby flag (`pregnant_*`, `trying_*`, `bf_*`), `already_stopped`, the `medicine` route, the liver flag, 0.4b-plan options 1 to 3, a "Yes" to the 7.0 medicine question, "Do it without a drink", "I don't have a drink", the 7.0 sedative line, and every redo after a slip.
**Title:** The last sip
**Time label:** 4 min
**Hook (first 5 seconds):** "Sam did this without a drink. Today, so do you."
**Button:** Clear my home

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Same table by the window. Sam sits down. The table is empty. | Day 7: The last sip | Sam did this without a drink. (pause 1s) Today, so do you. Welcome to Day 7. This is the right choice for you. Follow my voice. Take your time. | 15 |
| 2 | An outline of a drink, drawn in soft grey, appears on the empty table. | Picture it | Close your eyes for a moment. Picture your usual drink on the table in front of you. The colour. The glass or the bottle. The label. (pause 3s) | 16 |
| 3 | The outline fades a little. | The smell | Think of the smell. Sharp and strong. (pause 2s) Notice it's only a smell, without the memories wrapped around it. | 12 |
| 4 | Same as above: small pictures from Day 2 float past. | The old story | For years, your brain told you this drink meant calm. Fun. A reward. On Day 2, you checked those stories one by one. Now, let's check the drink itself. | 14 |
| 5 | The outline stays still. | The taste | Now think of the first sip. The taste. The warmth in your throat. (pause 3s) Notice what your body does when you think of it. | 13 |
| 6 | A wave rises and falls beside the outline. | What came after | You might feel a pull right now. Or nothing much. Both are fine. And what came after the drink? A short buzz. Then the dip. Then the pull toward the next one. (pause 2s) The promise was always bigger than the drink. | 22 |
| 7 | Three questions appear one by one. | What has it given me? / What has it taken? / Is it worth it? | Ask yourself three questions. What has alcohol given me? (pause 3s) What has it taken from me? (pause 3s) Is it worth it? (pause 3s) | 19 |
| 8 | Same as above: the user's reasons in large text. | [reason 1] / [reason 2] / [reason 3] | Read your reasons on the screen. (pause 5s) These are what you choose today. | 12 |
| 9 | The grey outline fades away to nothing. Sam opens both eyes and looks toward the kitchen. | Let it go | Now open your eyes. Watch the drink in your mind fade away. (pause 3s) Other alcohol at home? Right after this, you clear it. The next screen shows you how. | 17 |
| 10 | Sam looks at a fridge shelf. In a quick flash, the bottles on it turn into sparkling water and a bowl of fruit. | Something better goes here | Think of the shelf where alcohol lives in your home. Soon, something better goes there. | 8 |
| 11 | Same as above: Sam sits back down. The breathing circle. | Breathe in 5. Hold 5. Out 5. | Come back and sit down. Let's breathe together. Breathe in, 2, 3, 4, 5. Hold, 2, 3, 4, 5. Out, 2, 3, 4, 5. (pause 2s) | 22 |
| 12 | Light fills the room. Sam at the open window. A flicker of doubt, then a calm nod. | You are a non-drinker | From this moment, you are a non-drinker. A person who doesn't drink, and who keeps choosing it, day by day. (pause 2s) Tomorrow, part of you might still want one. Cravings on Day 8 are normal. Non-drinkers feel the pull too, now and then. It doesn't change who you are. Who you are shows in what you do next. If you have a doctor's plan, follow it every day. | 34 |
| 13 | Same as above: Sam texts Maya. | Tonight: follow your plan | Here is your job for tonight. Follow your evening plan. Before your hard hour, send one message to your support person. Next, you clear your home. Then you make your promise. | 13 |

Total: about 217 seconds (3 min 37 s).

**Variant voice-overs (record these too):**

- Scene 1, redo after a slip: "Sam did this twice. (pause 1s) Today is your fresh start. Welcome back to Day 7. You do it with your reasons, not a glass. Follow my voice. Take your time."
- Scene 1, `pregnant_*` and `bf_*` flags only (`trying_*` hears the default): "Sam did this without a drink. (pause 1s) Today, so do you. Welcome to Day 7. This is the right choice for you and your baby. Follow my voice. Take your time."
- Scene 9, shown only when `doctorPlan.outcome = taper` and today is on or before `doctorPlan.date`: "Now open your eyes. Watch the drink in your mind fade away. (pause 3s) Your doctor's plan comes first. Keep any alcohol where your doctor said, until your stop date." Visual: the cupboard stays closed.

Dev notes:

- Scene 9 safety: users on a doctor's taper keep a supply until their stop date. The variant plays only when `doctorPlan.outcome = taper` and today is on or before `doctorPlan.date`. The same rule hides the clearing step in 7.3b for them.
- Scene 1 slip variant: "Sam did this twice" ties to the Day 30 video, where Sam slips and starts again. If S.6 is not built, use: "Today is your fresh start. Welcome back to Day 7."
- Scene 13 on-screen text: same rule as 7.3 scene 13.
- The real act at home moved to 7.3b (draft D), so the drink and no-drink groups clear their homes on the same screen. The button "Clear my home" opens 7.3b, then 7.4.

## 7.3b Pour it away

Screen type: Checklist. Shown after 7.3 (the "Clear my home" button), before 7.4. Shown for every path, including all six baby flags, `already_stopped` and a slip redo.

**Title:** Pour it away

**Top line for taper users (`doctorPlan.outcome = taper` and today is on or before `doctorPlan.date`):** Your doctor's plan comes first. Keep only what your plan needs. Pour the rest away on your stop date, [doctorPlan.date]. `[advisor]`

**Top line for all other `withdrawal` and `medicine` users, and all `_dependent` flags:** Your doctor's plan comes first. If it tells you to keep anything, keep only this. `[advisor]`

**Body (drink path):**

You poured away your last drink. Now clear the rest. Alcohol in the house makes a hard evening harder.

Go to each place on this list. Bring the alcohol to the sink. Pour it away. Don't taste it.

**Body (no-drink path):** This is your act for today. Go to each place on this list. Bring the alcohol to the sink. Pour it away, one by one. Watch it go.

**Checklist label:** Places from Day 4

**Checklist:** [each place from Day 4 not yet cleared] / Another place

**Field after "Another place":** Where?

**Options for each place:** Poured away / Gave it away / Someone took it / Not mine

**Reply after "Not mine":** "Ask the owner to keep it out of sight, somewhere you don't go."

**Tick box:** No alcohol at home

**Line under the tick box (shown when ticked):** Then open your fridge and look at the space. Tomorrow, fill it with a drink you like.

**Buttons:** Done / I'll do it later today

**Reply after "Done":** "Done. Your home is clear. Tonight is easier already."

**Reply after "I'll do it later today":** "Okay. It's on your 24-hour plan. Do it before [usual drinking time]."

Dev note: places come from `home.places` (Day 4). Ticks write to `plan24.cleared`, so 7.7b "Clear the rest" shows only what is left. "I'll do it later today" keeps the places unticked in 7.7b and in the Day 8 check-in extra reply, and does not block 7.4. Never tell a user on a doctor's taper to pour away the supply the taper needs.

## 7.4 My promise

Screen type: Write-in and sign

**Title:** My promise

**Intro text:** This is your promise. We filled it in from your answers. Change any line so it sounds like you. Then read it out loud and sign it.

**Line under the intro for `withdrawal`, `medicine` and all `_dependent` flags:** Your doctor's plan comes first. If it says something different, follow your doctor.

**Promise text (large, each line editable):**

I am a non-drinker from today.
I stop for [reason 1].
When the pull comes at [usual drinking time], I will [my plan].
If I slip, I will pour the rest away, tell [support name] the same day, and start again straight away.
I choose my health, my people and my future.

**Small line under the slip line:** A slip is not the end. This line is your plan for one. After more than a day or two of heavy drinking, call your doctor or a helpline before you stop again.

**Optional text box label:** Add your own line (optional)

**Placeholder:** For example: "[top gain]"

**Signature box label:** Sign here

**Buttons:** Clear / Sign my promise

**Small link under the buttons:** I'm not sure about forever

**Reply after signing:** Signed on [date] at [time]. Your counter starts now. Your promise and your slip plan are in Tools, under "My promise". Your practice: Day 3, [rating] out of 10. Day 6, [rating] out of 10.

**Line when the user empties the slip line:** Keep a slip plan. You hope never to use it.

Dev notes:

- Fallbacks: no [reason 1], the line reads "I stop for my health and my people." No [my plan]: "make a hot drink and watch a show". No [support name]: "my coach". No [top gain]: "I choose clear mornings with my kids."
- Each line is a text field, max 120 characters. If the user deletes the first line, keep the promise valid.
- The slip line is required. If the user empties it, put the default back and show the line above. Save the edited slip line as `promise.slipPlan`. It fills [slip plan] in the Slip flow and Script 5.
- Tools gets a row "My promise" (signed text, date and signature, read only, with "Edit my slip plan").
- Hide the practice sentence if fewer than 2 ratings exist or the ratings went down. Ratings come from 3.4a to 6.5a.
- "I'm not sure about forever" opens 7.4a only if the owner approves 7.4a. If not, hide the link.

## 7.4a Start with 30 days

Owner decision. Opens from "I'm not sure about forever" on 7.4.

Screen type: Read card

**Title:** Start with 30 days

**Body:**

Fair. Forever is a big word. Start with 30 days.

For 30 days, you live as a non-drinker. LastSip tracks your sleep, money, mood and mornings.

On Day 30, you look at your own results. Then you decide what comes next, with your facts, not old beliefs.

In one study, people who took a month off alcohol were drinking less six months later. This held for people who slipped during the month too. `[advisor]` (gate: the second sentence ships only after sign-off)

**Buttons:** Make it 30 days / Back to my promise

**Promise first line after "Make it 30 days":** For the next 30 days, I live as a non-drinker.

**Reply after signing (30 days):** "Signed on [date] at [time]. Your 30 days start now. On [Day 30 date], we look at your results together."

Dev note: store `promise.length = 30` and `promise.day30Date`. Everything else runs the same. On Day 30, show "Your 30 days" in place of the Day 30 milestone screen, and run Ongoing 8 (Look back) the same day. Hard gate: if the de Visser 2016 sentence "This held for people who slipped during the month too." is not confirmed by a named advisor, cut it. Track how many users pick this, and how many keep going on Day 30, before any "most people" claim.

## 7.5 Video: Your script

Screen type: Video exercise (script player). Calm sea at sunrise. Each line appears on screen as it is spoken.

**Title:** Your script
**Time label:** 2 min
**Hook (first 5 seconds):** "Some night soon, a craving comes. This is what you'll hear."
**Button:** Done

Dev note: scenes 2 to 8 are Script 1, Version A. If the user recorded their own script on Day 6, play their recording over scenes 2 to 8 instead of the app voice. Scenes 1 and 9 always use the app voice. No personal data is spoken. Personal data appears in the on-screen text only.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A calm sea at sunrise, from Day 6. | Your script | Some night soon, a craving comes. This is what you'll hear. (pause 1s) From today, it plays when you tap SOS. Listen now, while you feel calm. (pause 2s) | 15 |
| 2 | Sam on the beach, looking at the sea. | This is a craving. It is not an order. | I am a non-drinker now. Some days, I still feel the pull. It's part of stopping. (pause 2s) This feeling is a craving. It is a feeling in my body. It is not an order. I notice it, and I let it be here. | 23 |
| 3 | A single wave rises, peaks and falls on the shore. | It rises. It peaks. It falls. | I know how waves work. This one rises, it peaks, and it falls. It falls whether I drink or not. | 10 |
| 4 | The balance scale from Day 2, tipped low on "Takes". | What it gave. What it took. | Alcohol gave me a short buzz and an hour or two of calm. And it took my sleep, my money and my mornings. | 10 |
| 5 | The user's reasons appear in large text, one by one. | [reason 1] / [reason 2] / [reason 3] | I remember why I stopped. My reasons are on my screen. They are still true, right now. (pause 3s) | 12 |
| 6 | The body outline from Day 3, glowing warmer. | My body is healing | My body is healing. Some nights are still rough. Each week, my head gets clearer. | 9 |
| 7 | Three quick shots: a glass of cold water, a door opening to the outside, the breathing circle. Then Sam smiling and shaking the head at an offered glass. | My line: [my no line] | If the craving stays strong, then I drink cold water, step outside and breathe 5-5-5. If someone offers me a drink, then I say my line. Short and calm. | 14 |
| 8 | Sam on the beach, calm. The sea is flat. Maya walks up and stands beside Sam. | Right now, I stay with what matters | This craving will pass. I don't have to act on it. I stopped for the people and things I care about. Right now, I stay with them. | 14 |
| 9 | The SOS button on the Home screen, glowing gently. | Tonight: play it once in your hard hour | Here is your job for tonight. When your hard hour starts, tap SOS and play this once, even if you feel fine. Each time you hear it, remember today. | 15 |

Total: about 122 seconds (2 min 2 s). No music outro needed.

Dev notes:

- "I am" lines drop from three ("I am a non-drinker now", "I'm proud of each one", "I am free") to one ("I am a non-drinker now", kept once per non-drinker change 10).
- Scenes 2 to 8 are the merged Script 1, Version A from review X12, word for word. The SOS script and the Day 6 recording use the same text. Spoken "(pause)" marks in X12 become the timed pauses shown here.
- 6.4 Record your script must show the new Version A text, so users record the new lines. Users who recorded the old text keep their own recording.
- Scene 6 now matches screen 6.3 and the new Day 3 scene 8 on sleep.
- Safety change: none.

## 7.6 Celebration

Screen type: Day complete

**Badge:** Day one

**Title:** You did it

**Message:**

You are a non-drinker. Your body starts to heal tonight.

Some days will be easy. Some will be hard. You have a plan for both.

Tomorrow, part of you might still want a drink. It's normal. Non-drinkers feel the pull too, now and then. A craving doesn't change who you are. What you do next shows who you are.

**Counter line:** Alcohol-free for [hours] hours

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** I reached a big goal today. Proud of myself.

**Button:** Next

## 7.7 Your first week: stay safe

Screen type: Read card (must be read before the Home screen opens)

**Title:** Your first week: stay safe

**Lead for low-risk users:**

Your answers on Day 0 showed low risk. At your level, most people feel fine when they stop. A few restless nights are common.

Danger signs are rare for you. Still, know them. Call [local emergency number] straight away if you:

**Lead for everyone else:**

Most people feel fine, or a little restless, in the first days.

Some get mild shakes, sweats, a fast heartbeat or bad sleep. This is common [NHS]. If it bothers you, call your doctor.

For the next 7 days, watch for danger signs. Call [local emergency number] straight away if you:

**Danger list (every user):**

- have a fit (seizure)
- shake badly
- see or hear things no one else does
- feel confused about where you are
- walk unsteadily, see double, or your eyes move in a strange way
- are sick again and again, and water won't stay down
- have chest pain
- have a high temperature, with a racing heart or heavy sweating

Danger signs most often start in the first 3 days after your last drink. Some start within hours. Keep watching for a full week [NICE CG100] [ASAM 2020].

**Extra line for `withdrawal`, `medicine` and all `_dependent` flags:** Keep following your doctor's plan. Take any medicine exactly as they told you. Go to every check-up they booked for you.

Dev note: the low-risk lead shows only when all are true: route is `safe`, 0.2 Question 1 is not "4 or more times a week", D.5 never fired, D.6 did not show in the last 3 days, and 7.0 Question 1 was "No" `[advisor]`. The danger list and the timing line are never hidden or shortened, for every route. The added signs, the pairing and the timing line `[advisor]`.

**Buttons:** Add an emergency contact / Got it

## 7.8 Tonight

Screen type: Read card

**Title:** Tonight

**Body:**

Your plan for the next 24 hours is on Home.

Eat a proper meal. Drink water through the evening.

At [usual drinking time], the pull might come. It's normal on your first night. Tap SOS, or do your plan: [my plan].

Go to bed at your usual time. Your night script plays 30 minutes before bed.

Tomorrow morning, you wake up as a non-drinker. Your one thing: [morning thing].

Tomorrow morning, we ask how your body feels. It takes 10 seconds.

**Line after the water line for `withdrawal`, `medicine` and all `_dependent` flags:** Take any medicine exactly as your doctor said.

**Button:** Go to Home

Dev note: [morning thing] = `plan24.morningThing`. If empty, hide "Your one thing: [morning thing]." The body check line points to the 12-hour body check push. If this push does not ship, hide the line. Keep the "Live your first 24 hours" task card under the body.

# App tabs and SOS

The tab bar shows on every main screen: Home / Progress / Community / Tools / Profile. The Progress and Tools tabs are in "After Day 7".

## Home tab

### Home, Days 0 to 7

- **Header:** Day [current day] of 7
- **Date line:** [weekday], [date]
- **Progress strip label:** [days done]/7
- **Today card:** [day title] / [day line] / "[steps] steps · about [minutes] min"
- **Button:** Start Day [N]
- **Button if the day is started:** Keep going
- **Button if the day is locked:** Day [N] opens in [hours] h [minutes] min
- **Reasons strip:** You stop for [reason 1] and [reason 2]. With one reason: You stop for [reason 1]. With none: hide the strip.
- **SOS button:** SOS
- **Tab bar:** Home / Progress / Community / Tools / Profile

Dev note: [minutes] = the "Total" column of the time budget table in exercises_v2.md (lesson screens + diary + exercise), rounded to the nearest 5. Day 0 = 20. Days 1 to 5 = 20. Day 6 = 25. Day 7 = 30. Never show a figure from lesson screens alone. Doctor-plan Home cards (stop day, "Set my stop day", "Set my clinic day", "I'm home", "Today: follow your doctor's amount.", "Your stop day has passed. Set a new one?") are under 0.4b-plan. The "Move your Day 7?" card is under 0.6d.

| Day | Day title | Day line |
|---|---|---|
| 0 | Getting started | A few questions to keep you safe. |
| 1 | Why do I drink? | See how the trap works. |
| 2 | Myths about alcohol | Seven beliefs. Which ones hold up? |
| 3 | What alcohol does to your body | See what alcohol does inside you, and what heals. |
| 4 | Money and time | What does alcohol cost you each year? |
| 5 | Saying no | Easy ways to say no to a drink. |
| 6 | Cravings and sleep | Set up your tools for after Day 7. |
| 7 | The last sip | Your last drink, and your first day free. (On a redo after a slip, or with a baby flag or `already_stopped`: "Your fresh start.") |

### Lesson list

- **Progress line:** [done] of [total] done
- **Step type labels:** Video / Read card / Quiz / Write-in / Fact cards / Day complete
- **Step meta:** [type] · [minutes] min
- **State labels:** Done / Up next / Locked

### Home, after Day 7

- **Header:** Day [day X] free
- **Header, for 30 days after a slip:** [total free days] free days · This run: Day [day X]
- **Check-in card:** Daily check-in. 30 seconds.
- **Check-in button:** Start
- **Check-in card after it is done:** Checked in today. See you tomorrow.
- **Check-in card on days with no planned check-in (from Day 31):** Check in any time.
- **Button on this card:** Check in now
- **Coach card:** as in "Coach card on Home" (Life coach)
- **Evening card (shown 2 hours before [usual drinking time], on drinking days only):** Evening is coming. Got something good to drink ready? Tea, juice, sparkling water. Your script is one tap away.
- **Health card:** Next health win in [N] days.
- **Health card button:** See all
- **SOS button:** SOS

Dev note: evening cards follow the drinking days from 0.6. With "It changes from week to week", every day until Day 30, then Thursday to Saturday.

### Home card, Day 8: Your first full day

**Card title:** Your first full day

**Body:**

You woke up as a non-drinker.

Tonight, at [usual drinking time], the old habit will call. A craving is not a slip. It's a feeling in your body, and it passes. Non-drinkers feel it too.

Your plan for tonight: [my plan].

**Buttons:** Play my script / Got it

### Home card, Day 9: Day two

**Card title:** Day two

**Body:**

Yesterday, you got through your first full day.

If the pull felt strong, it was normal. It doesn't mean you're doing it wrong. Each evening you get through teaches your brain a new habit.

Your plan for tonight: [my plan].

**Buttons:** Play my script / Got it

Dev note: each card shows from wake time until "Got it" or midnight, above the evening card. "Play my script" opens SOS with Script 1. Hide both cards after a slip on Day 8 or 9. On Day 9, "Yesterday, you got through your first full day." shows only if the Day 8 check-in answer to "Did you drink?" was No.

### Home card FW: Your first weekend free

**Title:** Your first weekend free

**Body:**

The first weekend is a big test for many people. A brunch, a party or a Friday on the sofa is harder than a quiet Tuesday.

Your plan:

1. Pick one good thing for the morning after. A run, a swim, breakfast out.
2. Going out? Order your drink first, and set a time to leave.
3. Tell [support name] which night is hard.
4. Keep your script one tap away.

**Buttons:** Plan my weekend / Open the Event planner / Got it

**Morning-after screen, question:** How did your first weekend night go?

**Morning-after buttons:** Easier than I thought / Hard, but I didn't drink / I had a drink

**Reply after "Easier than I thought":** "Good. One first done."

**Reply after "Hard, but I didn't drink":** "Hard and done. You got through it once, so you know you're able to."

**After "I had a drink":** opens the Slip flow.

**After either of the first two replies, title:** First clear weekend morning

**Body:** How do you feel this morning, compared with a weekend morning before?

**Slider:** 0 = rough / 10 = great

**Reply:** "Saved. Keep this number. It's your own proof."

Dev note: show the card from 2 days before the first weekend drinking day after Day 7 (Friday, Saturday or Sunday ticked on 0.6), until the morning after it. With "It changes from week to week", or no answer: Friday and Saturday. If the first weekend falls on Day 7 or Day 8, show the card on Day 7 night under the 24-hour plan. "Go on with a plan" on 7.1a also shows the card on Day 8. "Plan my weekend" opens O9.2 with "First weekend" set and dated. "Open the Event planner" opens O5 with the date prefilled. Save the slider as `firstWeekend.morning`. Pushes: weekend rows only, no pushes of its own.

### Home card W2: A big wave later is normal (Day 12 to Day 14)

**Title:** A big wave later is normal

**Body:**

Somewhere in weeks 3 to 12, many people get a big craving out of nowhere. After a quiet week. A song. A smell. A payday. A bad day at work. `[advisor]`

This is normal. It does not mean you're going backwards. Your brain keeps the old habit and the new one side by side for a while. The new one gets stronger each time you use it.

Ride it the same way. Name it. Breathe 5-5-5. Play your script. It rises, it peaks, and it falls.

Some weeks also feel flat. Tired, a bit dull, feelings louder than before. For most people, this passes too.

**Link under the body:** Read: The first few weeks, honestly (opens card 6.3e in Tools)

**Buttons:** Got it / Practise urge surfing

Dev note: show once. After "Got it", it lives in Tools under "Exercises" as "A big wave later is normal".

### Home card W3: Dreamt about drinking? (Day 18, for 3 days)

**Title:** Dreamt about drinking?

**Body:** Many people do, in the first months. A dream is not a slip. Your free days still count.

**Buttons:** Read more (opens M7) / Got it

Dev note: also show it once, the morning after a check-in where the good-thing text or a coach chat holds the word "dream".

### Other Home cards after Day 7

- **Slip resume card (the day after a slip check stopped at the crisis card or Emergency screen):** Finish your slip check. 3 minutes. Button: Open (resumes at Slip 3)
- **Missed check-ins card (two planned check-ins missed in a row, before Day 90, at most once a week):** We've missed you. Everything OK? 30 seconds. Buttons: Check in / Message my coach
- **Firsts with no date (first Monday of each month):** Any of your firsts coming up? Add a date. Button: Open my firsts
- **Story card (Day 30, for 3 days):** Your first month helps someone on Day 1. Write 3 lines? Buttons: Write my story / Not now
- **Thought check re-offer (60 and 180 days after the last drink), title:** Heard this one yet?
- **Thought check re-offer body:** "I've proved I'm in control. One is fine." This thought shows up for many people once life goes well. It sounds fair. It's the same old habit, with a new reason. Check it in 6 minutes.
- **Thought check re-offer buttons:** Check it now / Not now
- **Weekly exercise card:** This week: [exercise name] · [minutes] min

Dev note: from Day 90, two missed planned check-ins show O11 "My plan if things go wrong" on Home in place of the missed check-ins card. "Check it now" opens O3.1 with the first chip pre-selected.

## SOS screen

Screen type: Script player (opens from the red SOS button on Home)

**Header label:** SOS

**Title:** Your craving script

**Player line:** Your voice · [time left] (or "App voice · [time left]")

**Pause button label (for screen readers):** Pause script

**Button, always at the bottom:** I feel unwell (opens the "I feel unwell" question screen, see Emergency screen)

**Line above the player (one only, first match):** Your truer thought: [truer thought] (for 7 days after ongoing exercise 3), else For [value 1]: [action 1] (for 7 days after O10), else Your top trigger: [trigger 1].

**Extra line above the player (Day 15 to Day 90, the first SOS tap after 7 days with no SOS use):** A big wave after a quiet patch is normal. Ride it the same way.

**Link under the player (once M8 is saved):** My big day kit

**Order:** the main craving script plays first. The 5-5-5 breathing comes after it, never at the same time.

**When the script ends:**

**Question:** How do you feel now?

**Buttons:** Better / Still strong / Surf it

- After "Better": "Well done. You rode that wave." Button: Close
- After "Still strong": first, when a plan exists, the line "Your plan for [trigger 1]: [trigger plan 1]". Then "Let's breathe together." Then the 5-5-5 breathing tool (screen 6.2) plays.
- After "Surf it": opens the urge-surfing guide (ongoing exercise 1 in exercises_v2.md).

**After the breathing, the same question shows again.** If the user taps "Still strong" again:

**Title:** Talk to someone now

**Body:** Saying a craving out loud to someone often helps it pass.

**Buttons:** Message [support name] (only if ticked on 7.7b) / Text my buddy / Message my coach / Call [contact name]

Dev note: hide any button whose person is not set. If none is set, show "Play my script again" and "Find a clinic near me".

## Community tab

**Title:** Community

**Section tabs:** Stories / My buddy / Groups

### Stories

- **Heading:** Stories from people who stopped
- **Line:** Real people. Our team checks every story before it goes up.
- **Filter chips:** For me (default) / Week 1 / Month 1 / Month 6 / A year or more / Never drank
- **Story card meta:** [first name or initial] · [stage label]
- **Stage labels:** "Week 1" / "Month 1" / "Month 6" / "[N] years" / "Never drank"
- **Button on a story:** This helped me ([count])
- **Link:** Report this story
- **Report reply:** "Thanks. Our team will look at it today."
- **Empty state for one filter:** No stories at this stage yet. Here are stories from the stages around it.
- **Empty state if the whole list fails to load:** We couldn't load stories right now. Pull down to try again. Your SOS button works without the internet.

Dev note: launch rule: Community goes live only with at least 16 real stories, with written consent, at least 3 in each stage filter. Never write or edit a story to make it sound better. Fix spelling and remove names and places only, with the writer's OK. "For me" shows stories one stage ahead of the reader first. If the count drops below 16, the team adds real stories from staff or volunteers who have stopped, with consent, labelled "From our team".

### My buddy

- **No buddy, title:** Find a buddy
- **Body:** A buddy is someone at the same stage as you. You face the same days together. You chat in LastSip. Nobody sees your phone number.
- **Guide line under the body:** Your group also has a guide. A guide stopped drinking at least 6 months ago and had training. They know what's ahead. Ask them anything.
- **Button:** Find me a buddy
- **While searching:** "Looking for someone at your stage. We'll let you know."
- **Matched:** "Meet [buddy name]. They're on Day [buddy day]. Say hi."
- **First-message chips (empty chat):** "Hi! What day are you on?" / "What's your hardest time of day?" / "What got you through today?"
- **Guide row (under the buddy chat):** Your guide: [guide name] · [guide stage] · Message
- **Chat input placeholder:** Type a message...
- **Chat banner:** Your buddy is not a doctor. In an emergency, call [local emergency number].
- **Link at the top of the chat:** How to be a good buddy
- **Menu items:** Report / Leave buddy chat
- **Leave confirm:** "Leave this buddy chat? We'll find you a new buddy if you want one."
- **Leave confirm buttons:** Leave / Stay

### How to be a good buddy

**Title:** How to be a good buddy

**Body:**

1. Check in once a day. One line is enough. "How's today?"
2. Listen first. Ask "What would help?" before you give advice.
3. Share what worked for you. Not what they should do.
4. If your buddy slips, say "Thanks for telling me." No lectures. Point them to the "I had a drink" button.
5. No talk of what or how much anyone drank. It sets off cravings.
6. If your buddy talks about hurting themselves, or feels badly unwell, tell them to call [local emergency number]. Then tap Report, so our team helps too.
7. Look after yourself. If a chat makes you want a drink, step back and tap SOS.

**Button:** Got it

Dev note: show this card once, the first time a buddy chat opens. Guide name and stage come from the guide of the user's in-app group. If none is assigned, hide the guide line and the guide row.

### Groups

- **Row:** Join a group (opens the "Join a group" screen in "WhatsApp groups")
- **In-app group header:** [group name] · [member count] members
- **Link at the top:** Group rules (opens the pinned rules)
- **Mentor tag on messages:** Mentor
- **Guide tag on messages:** Guide
- **Banner for guides and mentors in every chat:** You are not a doctor. In an emergency, tell them to call [local emergency number], then tap Report.

## Profile tab

**Title:** Profile

| Row | Line or value | Action |
|---|---|---|
| Your first name | [first name], or "Add your first name. Your coach uses it." | Edit |
| My reasons | [reason 1] | Edit |
| My numbers | Drinks, price and times from Day 0 | Edit |
| My Day 7 | [Day 7 weekday], [Day 7 date] | Change |
| My doctor's plan | [plan outcome] | Change |
| My health numbers | Blood pressure and liver test | Open |
| Reminders | Morning script [time] / Before drinking time [time] / Night script [time] / Daily check-in | On / Off for each |
| Check-in | 3 times a week / Every day / Once a week (from Day 91) / Once a month (from Day 366) | Choose |
| Show dating tips | Month 5 card | On (default) / Off |
| Private notifications | Your lock screen shows "You have a new message" only. | On (default) / Off |
| Voice | App voice (female) / App voice (male) / My voice | Choose |
| Emergency contact | [contact name], or "Add an emergency contact" | Edit |
| Badges | [earned] of 22 earned | Open |
| Guide training | [part] of 4 done | Open |
| Find a clinic near me | Help to stop safely | Open |
| I feel unwell | Shaking, sweating or confused? Tap here. | Open |
| Privacy policy | Read how we keep your data safe. | Open |
| Delete my data | Removes everything you told us. | Open |

Dev note: "My Day 7" shows for users who saw 0.6d. "My doctor's plan" shows for the `withdrawal` and `medicine` routes and `_dependent` flags. "Guide training" shows only after "Start the training".

**Delete confirm:**

- **Title:** Delete everything?
- **Body:** This removes your answers, reasons, recordings and progress. There is no way to undo this.
- **Buttons:** Delete everything / Keep my data
- **After deleting:** "Done. Your data is deleted."

**Footer:** LastSip does not replace a doctor.

### Clinic and helpline list

Opens from "Find a clinic near me" (screens 0.4b, 0.4c, 0.4d, 0.4b-help, Day 7 closed screen, Profile, coach replies).

- **Title:** Get help to stop safely
- **Top line:** Here are places near you that help people stop drinking safely. Many helplines are free to call.
- **Row:** [name] · [Clinic or Helpline] · [distance or "Phone"]
- **Row buttons:** Call / Directions
- **Empty state:** "We don't have a list for your area yet. Please call your own doctor, or [local emergency number] in an emergency."

# After Day 7

Screens and messages that support the user every day after the program.

Dev note: "Day N" in the check-in, exercise schedule and push schedule is a program day. Day 8 is the first day after Day 7 was done. Milestones, monthly cards, Thought check re-offers and the Day 28 and three-month checks count free days since the last drink (Day 7, or `stopDate` for `already_stopped`, or the 0.4b-plan stop date).

## Daily check-in

Screen type: Quiz (one question per screen, from Day 8)

**Title:** Check-in

**Intro text (Days 8 to 30):** 30 seconds. Four taps and one good thing.

**Intro text (from Day 31):** 30 seconds. How have things been since [weekday of last check-in]?

### Question 0: First, your body (Days 8 to 10 only, before Question 1)

**Title:** First, your body

**Question 0:** Since your last drink, have you had any of these? Tick each one you have.

**Options:**

- Shaky hands
- Sweating a lot
- Feeling sick
- Being sick again and again
- Racing heart
- Feeling anxious or on edge, more than usual
- Seeing or hearing things no one else does
- Feeling confused
- Walking unsteadily, or seeing double
- Had a fit (seizure)
- Chest pain
- A high temperature
- None of these

**Reply, any of "Being sick again and again", "Seeing or hearing things no one else does", "Feeling confused", "Walking unsteadily, or seeing double", "Had a fit (seizure)", "Chest pain" or "A high temperature", or "Racing heart" with "A high temperature":** opens the Emergency screen.

**Reply, two or more of the other signs:** "These are signs of withdrawal. They are common, and a doctor helps. Please call your doctor or a helpline today. If they get worse, tap SOS, then 'I feel unwell'."

**Buttons after this reply:** Call a helpline / Find a doctor / Next

**Reply, one of the other signs:** "Thanks. Mild signs are common in the first days. If it gets worse, tap SOS, then 'I feel unwell'."

**Button after this reply:** Next

**Reply, "None of these":** goes to Question 1.

**Reply on Days 8 to 10, when Question 0 had any sign ticked and Question 1 = Hard (in place of the craving script):** "Thanks for telling us. With these signs, your doctor or a helpline comes first today. Your SOS script is here when a craving comes."

**Buttons after this reply:** Call a helpline / Play my script

Dev note: Question 0 shows to every user on Days 8 to 10, all routes (first match wins, "Racing heart" alone stays a mild sign). For 0.4b-plan option 2 users, Days 8 to 10 count from the "I'm home" tap. `recentStop` users also get Question 0 every morning until 7 days after `stopDate`. The 12-hour body check push opens Question 0 alone. Question 0 triage `[advisor]`.

### Questions 1 to 5

**Question 1 (Days 8 to 30):** How are you today?
**Question 1 (from Day 31):** How have you been since your last check-in?
**Options:** Great / OK / Hard

**Question 2 (Days 8 to 30):** How did you sleep last night?
**Question 2 (from Day 31):** How have you slept since your last check-in?
**Options:** Well / OK / Badly

**Question 3:** Any cravings since your last check-in?
**Options:** None / A few / Strong

**Question 4:** Did you drink since your last check-in?
**Options:** No / Yes

**Question 5 (optional):** One good thing from today?
**Text box placeholder:** A walk, a laugh, a clear morning...
**Link:** Skip

**Link on every check-in screen (Days 8 to 14):** Shaking, sweating or confused? Tap here. (Opens the "I feel unwell" screen.)

**Replies (the first match wins):**

- Question 4 = Yes: opens the Slip flow.
- Question 1 = Hard, or Question 3 = Strong: "Thanks for telling us. Let's ride this one together." Then the main craving script plays.
- Question 2 = Badly on 10 of the last 14 nights: the screen 6.3 "2 weeks of poor sleep" message.
- Question 2 = Badly for 3 days in a row: the screen 6.3 "3 bad nights in a row" message, with its first-week extra line.
- Question 3 = A few: "A few cravings are normal. Each one you ride makes the next one easier to ride. Nice work."
- Question 5 filled in, rotate: "Day [day X] free. Your good thing today: [good thing]. Keep it." / "Day [day X] free. [good thing]. A sober day made room for it."
- All other answers, rotate: "Day [day X] free. You remember all of today." / "Day [day X] free. Tomorrow starts clear." / "Day [day X] free. Nice work. See you next time."

**Button:** Done

### Check-in frequency

**Frequency screen (once, at the Day 31 check-in, after the reply), title:** How often should we check in?

**Body:** You've checked in every day for a month. From now on, we suggest 3 times a week, on your hardest days. You choose.

**Options:** 3 times a week (suggested) / Every day

**Reply:** "Done. You'll get your check-ins on [weekday 1], [weekday 2] and [weekday 3]. Check in any other day from Home."

**Frequency screen (once, at the first check-in after Day 90), title:** How often from now?

**Body:** Three months free. From now on, we suggest once a week. You choose.

**Options:** Once a week (suggested) / 3 times a week / Every day

**Reply:** "Done. Your check-in is on [weekday]. Check in any other day from Home."

**Line when check-ins go back to daily for a while:** Back to [frequency] check-ins. Tap here to keep them daily.

Dev note: default: daily to Day 30, 3 a week from Day 31 to Day 90, weekly from Day 91. The 3 days: the evenings of the user's top drinking days, plus one midweek day (with "It changes", or for users from before the drinking days field: Wednesday, Friday, Saturday). Weekly day: top drinking day, else Saturday. Back to daily for 14 days after any slip, and after two "Hard" or "Strong" answers in a row. Sleep rules from Day 31: "Badly" on 3 check-ins in a row shows the "3 bad nights" message. The 2-week rule uses the sleep log when on, else "Badly" on every check-in for 14 days `[advisor]`. Question 5 saves to `goodThingsDaily[]`.

## Progress tab

**Title:** Your progress

**Block 1 (big number):** [day X]
**Label:** days alcohol-free
**When 0:** Your first day starts now.
**Under it, shown only after a slip:** Total free days: [total free days]

**Block 1, for 30 days after a slip (big number):** [total free days]
**Label for 30 days after a slip:** free days in total
**Line under it for 30 days after a slip:** This run: [day X] days. When 0: "This run starts today."

**Line under Block 1 once M6 is saved:** I am someone who [identity line]

**Block 2 (big number):** about [money saved]
**Label:** saved so far

**Block 3: goal bar**

- With a goal and a price: "[goal]: [percent]% there"
- With a goal and no price: "[goal]. Add a price to see the bar fill." Button: Add a price
- No goal: "Add a goal to see your savings grow toward it." Button: Add a goal
- Goal reached: "You've saved enough for [goal]. Go and enjoy it." Button: Set a new goal

**Block 4 (big number):** about [drinks not taken]
**Label:** drinks not taken
**Helper:** Based on the [drinks per week] drinks a week you told us about on Day 0. We count them on your usual drinking days.

**Block 5: Body healing card**
**Title:** Your body is healing
**Line:** Next win in [N] days: [next win title]
**Button:** See all

**Block 6 title:** Good things this week
**Block 6 body:** up to 7 lines, newest first: "[weekday]: [good thing]"
**Block 6 empty state:** Add one good thing at your next check-in. Small counts.

Dev formulas: on each drinking day after Day 7 (or after `stopDate`), add drinks per week ÷ number of ticked days to drinks not taken. With "It changes", add drinks per week ÷ 7 every day. Show the total rounded down. Money saved = drinks not taken × cost per drink, plus extras (4.1). Block 6 uses the last 7 days of `goodThingsDaily[]` and hides if the user never filled in Question 5 and is past Day 30. `slip.lastAt` decides the 30-day window.

## Milestone screens

Screen type: Day complete (milestone). Each opens the first time the app is opened after the milestone. Days count free days since the last drink, in the current run.

| Day | Badge | Title | Message | Button |
|---|---|---|---|---|
| 1 | First day free | One full day | One full day as a non-drinker. The first day is a big one. Your night script is ready for tonight. | Thanks |
| 3 | Three days strong | Three days strong | Three days free. Your body is working hard. Keep an eye out for danger signs this week. Your first health wins are on the timeline. | See my body healing |
| 7 | One week | One week free | A whole week. Seven days ago, this felt far off. Want to share it? | Share my week |
| 14 | Two weeks | Two weeks free | Two weeks. Notice one thing you do now and didn't before. | Add it to my good things |
| 30 | One month | One month free | 30 days. Your body has been healing every one of them. You have a new script, made for this stage. | Hear my new script |
| 60 | Two months | Two months free | 60 days. Count the weekends you've had free. | See my progress |
| 90 | Three months | Three months free | 90 days. This is who you are now. Your story helps people who are on Day 1. | Share my story |
| 180 | Six months | Half a year free | Six months. Half a year of mornings with a clear head. Is "one won't hurt" showing up? Check it in 6 minutes. | Check my thoughts |
| 270 | Nine months | Nine months free | 270 days. [money saved] saved. What has this year given you? | Add a good thing |
| 365 | One year | One year free | A full year without alcohol. You know the way. Want to help someone on Day 1? | Become a mentor |
| 730 | Two years | Two years free | Two years. You've been a non-drinker longer than most habits take to form. | Share my story |
| 1095 | Three years | Three years free | Three years. Thank you for staying with us. Someone on Day 1 needs to hear from you. | Share my story |
| 1825 | Five years | Five years free | Five years. Look back at your Day 0 words: "[importance reason]". | See my Day 0 words |
| Each year after 5 | [N] years | [N] years free | [N] years. Thank you for being here. | Thanks |

**Total free days badges (users with a slip):**

| Total free days | Badge | Message |
|---|---|---|
| 100 | 100 days in total | 100 free days in total. Every one of them counts. |
| 365 | A year of free days | 365 free days in total. A full year, in your own steps. |

**Second button on the Day 30 milestone:** Watch Sam's story (2 min)

**Privacy line above every share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Day 7 share card text:** One week. Feeling good.

**Day 30 card:**

- Title: 30 days. A new start.
- Line: One month of clear mornings. Proud of myself.
- Button: Share

**Story invite (Day 90):**

- Title: Share your story
- Body: Your story helps people who are where you were. Write a few lines about how you stopped. What helped? What was hard? Our team reads every story before it goes up. We never show your full name.
- Text box placeholder: My story...
- Buttons: Send my story / Not now
- Reply after sending: "Thank you. We'll let you know when it's live."

**Story invite prompt (Day 30):** Write a few lines for someone on Day 1. What helped? What was hard? What do you wish someone had told you?

Dev note: "730" line `[advisor]` ("longer than most habits take to form", Lally 2010). After a year: check-ins stay weekly unless the user picks another option, pushes drop to milestones, events, the yearly holiday card and the user's own check-in. The anniversary event repeats every year. Script 1 keeps Version E.

### Your 30 days (30-day promisers, owner decision)

Replaces the Day 30 milestone screen for `promise.length = 30` only.

Screen type: Read card with three buttons

**Title:** Your 30 days

**Body:**

30 days ago, you made a promise for one month. Here is what changed.

[snapshot changes]
[money saved] saved.
Free days: [total free days] out of 30.

Your reasons from Day 0:
[reason 1] / [reason 2] / [reason 3]

What comes next?

**Buttons:** Make it my promise for good / Another 30 days / Talk to my coach first

**Reply after "Make it my promise for good":** Done. Your promise now reads "I am a non-drinker." Signed on [date].

**Reply after "Another 30 days":** "Okay. 30 more days, starting now. We look again on [Day 30 date]."

**Reply after "Talk to my coach first":** "Good idea. Your coach sees your 30 days before the chat."

Dev note: "Make it my promise for good" sets `promise.length = forever`, changes line 1 of the stored promise to "I am a non-drinker from today." and keeps the other lines, then shows the normal Day 30 milestone. "Another 30 days" resets `promise.day30Date` to today + 30, max two repeats. "Talk to my coach first" opens the coach chat with the 30-day summary. Hide [snapshot changes] if empty.

### Guide invite (Day 180)

**Title:** Become a guide

**Body:**

Guides help people in their first month. You answer questions in one in-app group and share what worked for you.

You never give medical advice. You never handle an emergency alone. A trained moderator is always in the group with you.

Training takes about 2 hours, on your phone, at your own pace:

1. How to listen
2. What to do if someone is in danger
3. How to talk about a slip without shame
4. How to look after yourself

You stay a guide for as long as you like. Step back any time.

**Buttons:** Start the training / Not now

**Reply after "Start the training":** "Great. Your first part is ready in Profile, under 'Guide training'. About 30 minutes."

**Reply after finishing the training:** "You're a guide. We'll add you to a new group this week. Your moderator is [moderator name]."

**Private message to a guide who logs a slip:** You're on a short break as a guide. It's for you, not a punishment. Look after yourself first. Your group knows you're away, not why. `[advisor]`

Dev note: shows when the current run reaches 180 days and the user made at least 10 check-ins in the last 60 days. Not if the crisis card opened in the last 90 days. Shows again 30 days after "Not now", once. A guide who logs a slip is paused for 30 days. Training content needs sign-off from the lead counsellor and the medical advisor `[advisor]`.

### Mentor invite (Day 365)

**Title:** Become a mentor

**Body:**

Mentors are guides with a year or more free. You help run a group with our moderator, and you support new guides.

You never give medical advice. You share your own story and you listen.

If you're already a guide, there's one more hour of training. If not, the guide training comes first.

**Buttons:** Yes, tell me more / Not now

**Reply after "Yes, tell me more":** "Great. Your coach will message you this week with the next steps."

## Day 28 check

Runs 28 days after the last drink (Day 7, or `stopDate` for `already_stopped`, or the 0.4b-plan stop date). Slips do not move it. Repeats 84 days after the last drink as "Your three-month check".

Screen type: Quiz (one question per screen), then a results card, then "Your body numbers", then O8 Look back 1.

### Day 28 intro

**Title:** Your one-month check

**Title (84 days):** Your three-month check

**Body:** Before you stopped, you answered some questions about your drinking and your mood. Let's ask them again and put the answers side by side. About 4 minutes.

**Button:** Start

### Day 28 mood questions

**Intro text:** Think about the last 2 weeks.

**Question 1:** In the last 2 weeks, how often have you had little interest or joy in doing things?

**Question 2:** In the last 2 weeks, how often have you felt down, sad or hopeless?

**Question 3:** In the last 2 weeks, how often have you felt nervous, anxious or on edge?

**Question 4:** In the last 2 weeks, how often have you been unable to stop or control worrying?

**Answer options (all four):** Not at all / On some days / On more than half the days / Nearly every day

**Link under every question:** Thoughts of hurting yourself? Get support now (opens the crisis card)

**One more question (after Question 2, only when Questions 1 and 2 add up to 3 or more), screen title:** One more question

**Body:** We ask everyone with answers like yours. Your answer stays private.

**Question:** In the last 2 weeks, have you had thoughts you'd be better off dead, or of hurting yourself?

**Options:** Yes / No / I'd rather not say

**Reply if "Yes":** opens the crisis card. The card's bottom button reads "Back to my check". It returns to Question 3.

**Reply if "No":** "Thank you for answering. Let's go on."

**Reply if "I'd rather not say":** "It's okay. If dark thoughts come, help is here day or night."

**Buttons after "I'd rather not say":** See where to get help (opens the crisis card) / Continue

### Day 28 drinking questions

**Intro text:** Think about the last 4 weeks. There are no wrong answers.

**Question 5:** In the last 4 weeks, how often did you have a drink with alcohol in it?
**Options:** Never / Once / 2 to 4 times / 2 to 3 times a week / 4 or more times a week

**Question 6 (skipped if Question 5 = Never):** On a day when you drank, how many drinks did you have?
**Options:** 1 or 2 / 3 or 4 / 5 or 6 / 7 to 9 / 10 or more

**Question 7 (skipped if Question 5 = Never):** How often did you have 6 or more drinks in one go?
**Options:** Never / Once / 2 or 3 times / Once a week / Every day or almost every day

**Button:** See my results

### Day 28 results card

Screen type: Read card with a side-by-side table

**Title:** Day 0 and today

| | Day 0 | Today |
|---|---|---|
| Drinking score, last 4 weeks (out of 12) | [audit day 0] | [audit day 28] |
| Low mood score (out of 6) | [phq2 day 0] | [phq2 day 28] |
| Worry score (out of 6) | [gad2 day 0] | [gad2 day 28] |

**Line under the table:** Lower is better on all three. [day X] days free · [money saved] saved.

**Reply (drinking score today is 0, whatever the mood and worry scores):** "Look at the first line. Your drinking score went from [audit day 0] to 0. This is what four weeks did. Keep going."

**Reply (drinking score today is 1 or more):** "Thanks for being honest. Your drinking score went from [audit day 0] to [audit day 28]. Lower is still a step. Want to look at what happened?"

**Buttons after this reply:** Trace what happened (opens O6) / Message my coach / Next

**Mood line (under any reply when the low mood or worry score today is 3 or more):** "About a month after stopping is when doctors check mood and worry again. Your answers show they are still high. This is common, and it's treatable. Please book a doctor."

**Buttons under the mood line:** Find a doctor / Message my coach

**Button:** Next

Dev note: scoring: mood items 0 to 3 each. Low mood = Q1 + Q2 (PHQ-2). Worry = Q3 + Q4 (GAD-2). Drinking = Q5 + Q6 + Q7, each 0 to 4 (AUDIT-C scoring, last 4 weeks) `[advisor]`, never used for routing. Show "Not asked" in a Day 0 cell only for users who did Day 0 before this release. Q5 "Never" sets Q6 and Q7 to 0. Q5 "2 to 3 times a week" or more, or Q7 "Once a week" or more: open the Slip flow after the results card. Show the doctor card once only. A "Yes" to the suicide question opens the crisis card. The counsellor alert follows the coach consent rule. Save as `recheck[]` {phq2, gad2, auditC, at, source}. The 84-day table adds a "Day 28" column.

### Your body numbers

Step after the results card, before O8 Look back 1.

**Title:** Your body numbers

**Body:** About a month free. Time to check your numbers again. Ask for your blood pressure and a liver blood test with GGT. Then add the new numbers here.

| | Before | Now |
|---|---|---|
| Blood pressure | [old BP] | [new BP field] |
| Liver test (GGT) | [old GGT] | [new GGT field] |

**Line when there are no "before" numbers:** No numbers from before? Get them now anyway. They are your starting point for the next check.

**Button:** Save

**Reply when a new number is lower than the old one:** "Your numbers went down. Your body did this, one day at a time."

**Reply in every other case:** "Thank you for checking. Numbers move at their own pace. Show them to your doctor, and keep going."

**Extra line when the new blood pressure is 140/90 or higher (and below 180/120):** "This blood pressure is high. Please show it to a doctor this week [NHS]."

**Extra line when the new blood pressure is 180/120 or higher (replaces the line above):** "180/120 or higher: please call your doctor or a helpline today. Chest pain, a bad headache or trouble seeing as well? Call [local emergency number] [NHS]."

Dev note: stored as `health.bp2`, `health.ggt2`, `health.date2`. The blood pressure lines check the top and bottom numbers. The 180/120 line `[advisor]`.

## Monthly cards (months 4 to 12)

One card a month on Home, first shown on the first morning of each month of the current run, counted in free days since the last drink (Day 91, 121, 151 and so on). Each card stays on Home for 7 days, then lives in Tools under "Monthly cards".

### M4 (Day 91): The "one won't hurt" month

**Title:** The "one won't hurt" month

**Body:**

Around now, many people feel so good they start to think: "I've proved my point. One is fine."

This thought is common. It shows up when life goes well.

Before you act on it, ask yourself three questions.

What happened the last times I had only one?

Who would I tell about it?

What do I hope one drink gives me?

**Buttons:** Open Thought check / Not now

### M5 (Day 121): Dating and new people

**Title:** Dating and new people

**Body:**

"Want to grab a drink?" is how many dates start. You have other choices.

Suggest coffee, a walk, food, a game of pool, a climbing wall.

If they ask why, you don't owe a story. "I don't drink. I like it this way." is enough.

If someone keeps pushing after you say no, notice it. It tells you something about them.

Sober first dates feel more nervous. They are also more honest. You know what you think of them, and you remember it.

**Buttons:** Got it / Plan a date (opens O5 with "Dinner out")

### M6 (Day 151): Who am I now?

**Title:** Who am I now?

**Body:**

At first, "non-drinker" felt like a label. By now, it's turning into part of you.

Finish this line: "Since I stopped, I am someone who..."

**Examples (tap to use):** ...goes for a swim on Saturday. / ...listens better. / ...keeps promises to my kids. / ...remembers every night out.

**Text box placeholder:** Since I stopped, I am someone who...

**Button:** Save

**Reply:** "Saved. It's on your Progress tab now."

### M7 (Day 181): Drinking dreams

**Title:** Dreams about drinking

**Body:**

Many people dream about drinking after they stop. Some wake up feeling guilty, as if it happened.

It didn't. A dream is not a slip. Your free days still count.

In one large study of people who had stopped drinking or using drugs, about 1 in 3 had these dreams. They got less common as the years went by. `[advisor]`

If a dream leaves a craving in the morning, ride it like any other wave. Play your morning script.

**Buttons:** Got it / Play my morning script

### M8 (Day 211): Big days and big feelings

**Title:** Big days and big feelings

**Body:**

Sooner or later, something big happens. A loss. A fight. Bad news. A big win.

The old you reached for a drink to turn the feeling down, or to celebrate.

Plan your "big day kit" now, while things are calm.

**Field 1 label:** Who will I call?

**Field 2 label:** Where will I go?

**Field 3 label:** What will I do in the first hour?

**Button:** Save my kit

**Reply:** "Saved. On a big day, open SOS. Your kit is at the top."

### M9 (Day 241, or earlier): Holidays and trips

**Title:** Holidays and trips

**Body:**

Holidays bring three hard things at once: family, free time and drinks everywhere.

Plan your first hour at each event. Who will you talk to? What will you drink?

Have a way to leave. Your own car, a bus time, a friend who leaves with you.

Airports, planes and hotel bars are big triggers for many people. Plan for them too.

Start one new tradition. A morning walk on the big day. A film night. A breakfast out.

Feeling the pull? Tap SOS. It works on holiday too.

**Buttons:** Plan a holiday or trip (opens O5 with "Holiday") / Got it

### M10 (Day 271): Helping someone else

**Title:** Helping someone else

**Body:**

You know things now which someone on Day 3 needs to hear. The first week passes. The evenings get easier. A slip is not the end.

People who help others in recovery often stay stopped longer themselves. `[advisor]`

Three ways to help, big or small:

1. Tap "This helped me" on a story.
2. Write your own story.
3. Become a guide. 2 hours of training, on your phone.

**Buttons:** Write my story / Tell me about guides / Not now

### M11 (Day 301): Check your plan

**Title:** Check your plan

**Body:** Three months ago you made a plan for if things go wrong. Is it still right? People change. Phone numbers change. Take 2 minutes.

**Button:** Open my plan (opens O11 with the saved answers)

**Button when no plan exists:** Make my plan

### M12 (Day 331): Your first year is close

**Title:** Your first year is close

**Body:**

A month from now, you reach one year.

Anniversaries bring big feelings. Pride, and sometimes a pull to "celebrate". Plan the day now.

How do you want to mark it? A meal out. A trip. A gift from your savings. A message to the people who helped.

**Text box placeholder:** On my one-year day, I will...

**Button:** Save

**Reply:** "Saved. We'll remind you the week before."

Dev notes:

- M4 "Open Thought check" opens O3.1 with "I've proved I'm in control. One is fine." pre-selected. M4 replaces a third Thought check re-offer.
- M5: Profile switch "Show dating tips" (default On). Off skips M5 and shows M6 a month earlier.
- M6 saves `identityLine`. M7 also opens from Tools, "Sleep help", row "Dreams about drinking", from Day 8. M8 saves `bigDayKit`. If any M8 field holds a self-harm list word, open the crisis card.
- M9 shows on whichever comes first: 7 days before any "Holiday" or "Work trip" event, 7 days before the main holiday season per launch country, or Day 241. Then once a year.
- M10 "Tell me about guides" opens the guide invite. Hide item 3 and the guide button for guides. M12 creates an `events[]` row on Day 365 (type `anniversary`).
- Counting uses the current run. Cards already shown stay in Tools after a slip. Never two cards in one month. Each card sends one push on the day it first shows.

## Body healing timeline

Screen type: Timeline (Progress tab, "See all")

**Title:** Your body is healing

**Intro:** Here are the health wins you have reached since your last drink.

**Small print under the intro:** For most people. Every body heals at its own pace.

**Reached card label:** Reached

**Coming card label:** In [N] days

**Link under each card:** Source

**After a slip:** wins already reached stay reached. The countdown to the next one starts again.

| When | Icon | Text on the card | Source |
|---|---|---|---|
| 1 day | Water drop | Your first full day. Drink plenty of water and eat well today. | [NHS] |
| 3 days | Shield | Shakes, sweats and bad nights are often worst in the first 3 days. For most people, they ease after this. Keep watching for danger signs all week. Getting worse, walking unsteadily, or being sick again and again? Tap SOS, then "I feel unwell". | [NHS] |
| 1 week | Moon | One week. For many people, sleep is starting to settle. For some, it takes a few more weeks. Keep your wake-up time the same. | [NIAAA] |
| 2 weeks | Drop | Two weeks. Your liver test numbers often start to get better. Ask your doctor to check. | [NHS] `[advisor]` |
| 1 month | Liver | Fat in your liver is starting to clear. | [NHS] |
| 1 month | Heart | Your blood pressure is likely to be lower. | [NHS] |
| 1 month | Stomach | Heartburn and stomach upset are settling. | [NHS] |
| 3 months | Smile | Your mood and energy are steadier. Many people feel less anxious. | [NIAAA] |
| 6 months | Brain | Your memory and focus are getting sharper. | [NIAAA] |
| 9 months | Calendar | About 270 clear mornings. [money saved] saved. | (no health claim) |
| 1 year | Heart | Your risk of liver disease, heart disease and some cancers keeps going down. | [WHO 2023] |
| 5 years | Ribbon | Your risk of mouth and food pipe cancer keeps falling. The longer you stay free, the lower it gets. | [IARC 2024] |

**Extra line on the 1-day card for the `withdrawal` route:** Shaking, sweating or bad sleep in the first days is withdrawal. If it gets worse, tap SOS, then "I feel unwell".

## Tools tab

**Title:** Your tools

| Row | One line | Button |
|---|---|---|
| SOS script | Your main craving script. Tap when a craving hits. | Play |
| 5-5-5 breathing | 75 seconds to calm your body. | Start |
| My no line | [my no line] | Change |
| My lines | Your answers for when they ask why. | Open |
| My evening plan | [my plan] | Set my plan |
| My promise | Your promise and your slip plan. | Open |
| Record my script | Hear your own voice when you need it. | Record |
| Sleep help | 4 habits for better sleep. | Open |
| The first few weeks, honestly | What weeks 2 to 6 bring. | Read |
| Medicine helps too | Medicines which help people stay stopped. | Read |
| About alcohol-free beer and wine | Helpful for some people. A trigger for others. | Read |
| Monthly cards | Your cards from month 4 on. | Open |
| I had a drink | Tell us. We'll help you start again. | Open |
| I feel unwell | Shaking, sweating or confused? Tap here. | Open |

Dev note: "My promise" opens the signed text, date and signature, read only, with "Edit my slip plan". "Sleep help" adds a row "Dreams about drinking" (opens M7) from Day 8. "Monthly cards" shows once M4 has shown. The rows "My lines", "The first few weeks, honestly", "Medicine helps too" and "My promise" show once their screens have shown.

### About alcohol-free beer and wine

**Title:** Alcohol-free beer and wine

**Body:**

Some people like alcohol-free beer, wine or spirits. It helps them join in, and it fills the hand at a party.

For others, it looks, smells and tastes close enough to set off a craving. Some people find they want the real thing more.

Try this test. After an alcohol-free drink, rate your craving from 0 to 10. Do it three times.

If the number goes up, skip them for now. Pick drinks which don't look or taste like alcohol. Tea, juice, sparkling water with fruit, a soft drink you like.

If you're on a doctor's plan, or you had a hard time stopping, ask your doctor first. Some alcohol-free drinks hold a little alcohol. Check the label for "0.0%". `[advisor]`

**Button:** Got it

Dev note: in the 4.3d shopping list and O5.2 Field 1 chips, show alcohol-free beer, wine and spirits below the other chips, never first. When the user saves one of these chips, show this card once.

### My evening plan

**Title:** My evening plan

**Question:** What will you do at [usual drinking time] instead of drinking?

**Helper:** Pick one or write your own.

**Options:**

- Make a hot drink and watch a show
- Go for a walk
- Cook a proper meal
- Call or text someone
- Have a bath or shower
- Other (text box: "Write your own")

**Button:** Save my plan

**Reply:** "Saved. Your scripts remind you of this plan."

## Slip flow

Entry points: the daily check-in ("Did you drink? Yes") and the "I had a drink" row in the Tools tab.

Order: Slip 1, Slip 2, Slip 2b (after "A few drinks in one day" or "A lot, on more than one day"), Slip 2c (every slip), Slip 3, Slip 3b, Slip 4, Slip 4b (from Slip 4, or from Sam's story), Slip 5.

Dev note: if any safety screen opens the crisis card or the Emergency screen, stop the slip flow there and save progress. If Slip 2c opens the crisis card, the card's bottom button reads "Back to Home", and the next day Home shows the slip resume card (resumes at Slip 3). A doctor message from Slip 2 or 2b shows in full before Slip 3. Set `slip.lastAt` when Slip 1 opens. Every screen after Slip 2c has a small "Skip" link at the top right. Never show "Days free: 0" anywhere in the slip flow.

### Slip 1: Thanks for telling us

Screen type: Read card

**Title:** Thanks for telling us

**Body:**

You had a drink. You told us. Both of those are true, and the second one matters most.

A slip is one moment. It is not who you are. Many people who stop for good slip on the way [NIAAA].

The next 24 hours matter most. Let's take them one step at a time.

**Line under the body (hide if empty):** Your plan from Day 7: [slip plan]

**Button:** Next

### Slip 2: How much?

Screen type: Quiz

**Question:** How much did you drink?

**Options:** One or two drinks / A few drinks in one day / A lot, on more than one day

- Reply if "One or two drinks" or "A few drinks in one day": "Thanks. Let's look at what happened."
- Reply if "A lot, on more than one day": "Thank you for being honest. After several days of heavy drinking, stopping again is not always safe [NICE CG100]. Next, one question to keep you safe."
- Buttons after "A lot, on more than one day": Find a doctor / See danger signs / Next

### Slip 2b: Right now

Shows after "A few drinks in one day" or "A lot, on more than one day".

Screen type: Quiz

**Title:** Right now

**Question:** Are you still drinking, or has it stopped?

**Options:** It has stopped / I still drink on some days / I'm still drinking most days

**Reply if "It has stopped", after "A lot, on more than one day":** "Good. Watch your body for the next week. Danger signs most often start in the first 3 days after your last drink. Some start within hours. Shaking badly, seeing things, confusion, walking unsteadily or being sick again and again? Call [local emergency number]."

**Buttons after this reply:** See danger signs / Next

**Reply if "It has stopped", after "A few drinks in one day":** "Good. Let's look at what happened."

**Button after this reply:** Next

**Reply if "I still drink on some days", when the rule below does not move the user to `withdrawal`:** "Thank you for telling us. Let's look at what happened, then plan your next stop."

**Reply if "I'm still drinking most days", or "some days" when the rule below moves the user to `withdrawal`:** "Thank you for telling us. After days of drinking again, stopping at once might not be safe. Each round of withdrawal makes the next one harder on your body. Please call your doctor or a helpline before you stop. Until then, don't drink more than you are now."

**Buttons after this reply:** Show my doctor summary / Call a helpline / See danger signs / Next

**Reply in every other "still drinking" case:** "Thank you for telling us. Your answers show stopping again is safe for you. Pick a day, then redo Day 6 and Day 7. Shaky or sweaty after you stop? Tap SOS, then 'I feel unwell'."

**Buttons after this reply:** Redo Day 6 and Day 7 / Next

Dev note: Slip 2b moves the user to `withdrawal` only when one of these holds: Slip 2 = "A lot, on more than one day" and Slip 2b is not "It has stopped". Or the user was already on `withdrawal`. Or Slip 2b = "I'm still drinking most days" and Day 0 had `midMostDays`, `heavyMostDays` or `bingeHeavy` `[advisor]`.

### Slip 2c: And you?

Shows after every slip, after Slip 2 or 2b.

Screen type: Quiz

**Title:** And you?

**Question:** How are you feeling about yourself right now?

**Options:** Okay / Low / I'm having thoughts of hurting myself

**Reply if "Okay":** "Good. Let's look at what happened."

**Reply if "Low":** "A slip feels heavy. You are not alone. Slips are common on the way to stopping for good [NIAAA]. Your coach is here."

**Buttons after "Low":** Message my coach / Next

**Reply if "I'm having thoughts of hurting myself":** opens the crisis card. The card's bottom button reads "Back to Home".

Dev note: two "Low" answers in Slip 2c within 14 days show the doctor card.

### Slip 3: What happened?

Screen type: Write-in (tick boxes plus text box)

**Question:** What happened right before you drank? Tick all which fit.

**Options:**

- I felt stressed
- I felt bored
- I felt sad or low
- I felt lonely
- I had good news, or wanted to celebrate
- I thought one would be fine
- I was with people who drank
- Someone offered me one
- I was at a brunch, a party or a dinner out
- I was at a work dinner or with clients
- It was my usual drinking time
- I was awake and restless
- Other (text box: "Write your own")

**Second question (only if the user has saved thoughts in Thought check):** Did one of these thoughts show up?

**Chips:** [saved thought 1] / [saved thought 2] / [saved thought 3] / None of these

**Third chip row (only if the user has a saved problem in Problem solver):** Something I'm stuck on: [problem]

**Button:** Save

**Reply:** "Saved. We've added this to your triggers. Now you know where to plan for next time."

Dev note: each tick adds a `triggers[]` row with `source: slip`. "I thought one would be fine" also adds the chip to the top of Thought check and sets `slip.oneThought = true`. The two event options pre-fill the Event planner chip the next time it opens.

### Slip 3b: What would you say to a friend?

Screen type: Write-in (one text box)

**Title:** What would you say to a friend?

**Body:** Think of a good friend. They tell you they had a drink after [total free days] days free. They feel bad about it. What would you say to them?

**Text box placeholder:** I'd tell them...

**Examples (tap to use):** "You did [total free days] days. One night doesn't wipe them out." / "You told someone. It took courage." / "Get some sleep. Start again in the morning." / "What do you need right now?"

**Button:** Next

**Second screen, title:** Now read it again

**Second screen body:** Read your words once more, slowly. This time, they're for you.

**Second screen text:** [the user's text, large]

**Button:** I read it

**Reply:** "Good. Speak to yourself like this. This kind voice helps you start again. The harsh one pushes you back to the drink."

Dev note: save as `slip.kindWords` (up to 280 characters) with the date. If the text holds any word from the coach chat self-harm list, open the crisis card before the second screen. If saved, Script 5 shows "Your words: [kind words]" under its first voice line.

### Slip 4: Your free days still count

Screen type: Read card

**Title:** Your free days still count

**Big number:** [total free days]

**Label under it:** free days so far

**Small line:** A new run starts today.

**Body:**

One drink does not wipe out [total free days] days. Your body healed on every one of them. Your health wins stay on your timeline.

What you do in the next 24 hours matters most. Let's plan them.

**Body when [total free days] is under 3:** You started. You stopped for [total free days] days. You know how to do it. What you do in the next 24 hours matters most.

**Buttons:** Make my next-24-hours plan / Next

Dev note: "Make my next-24-hours plan" opens Slip 4b, then Slip 5. "Next" goes straight to Slip 5.

### Slip 4b: Your next 24 hours

Screen type: Checklist and short fields on one scrolling screen (same layout as 7.7b)

**Title:** Your next 24 hours

**Line at the top when a doctor message showed in this slip:** Your doctor's advice comes first. Follow it before this plan.

**Body:** You planned your first 24 hours on Day 7. Let's plan these 24 the same way. 3 minutes.

**Section 1 label:** Who you'll tell today

**Field:** [support name] (filled in, editable)

**Tick box:** Send [support name] a message now (opens the phone's message app with no text filled in)

**Section 2 label:** Clear what's left

**Checklist:** Any alcohol at home from the slip / Any bottles I bought or was given / Other (text box)

**Line under the checklist:** Pour it away, give it away, or ask someone to take it. Today.

**Section 3 label:** Look after your body

**Checklist:** Drink water today / Eat a proper meal / Go to bed at my usual time

**Section 4 label:** Tonight's hard hour

**Line (filled in):** [usual drinking time]: [my plan]

**Button under the line:** Change it

**Section 5 label:** Tomorrow morning

**Field label:** One thing I'll do tomorrow morning with a clear head

**Placeholder:** A walk, breakfast out, a call to a friend...

**Section 6 label:** If I feel unwell

**Line (fixed):** Shaking badly, seeing or hearing things, feeling confused, a fit, walking unsteadily or seeing double, being sick again and again, chest pain, or a high temperature with a racing heart: call [local emergency number] now. Mild shakes or bad sleep: call my doctor or a helpline today.

**Button:** Save my plan

**Reply after saving:** "Saved. Your plan is on Home for the next 24 hours. You've done this before. You know how."

Dev note: save as `slipPlan24` (same fields as `plan24` plus `slipId`). Show the Home card "Your 24-hour plan" for 24 hours. Section 6 is fixed text, never hidden or shortened.

### Slip 5: What would help now?

Screen type: Read card with buttons

**Title:** What would help now?

**Line above the buttons when an O11 plan exists:** Your plan: tell [person]. If it's two days, [field 2].

**Line above the buttons when the user moved to `withdrawal`:** Your Day 7 redo opens once your doctor has a plan with you.

**Line above the buttons after repeat heavy slips:** You've had more than one heavy run. Before you stop again, a doctor's plan keeps you safe.

**Buttons:**

- Play my slip script (plays Script 5)
- Trace what happened (opens Decision chain, 7 minutes)
- Check the "one would be fine" thought (shown only if `slip.oneThought = true`, opens Thought check)
- Watch Sam's story (2 min)
- Redo Day 6 and Day 7 (Day 6 opens now. Day 7 opens 12 hours after you finish it, always in the no-drink version.)
- Talk to a doctor first (in place of the redo button after repeat heavy slips, opens the doctor summary and the clinic list)
- Message my coach
- I'm OK, back to Home

**Reply after "Redo Day 6 and Day 7":** "Good plan. Day 6 is open now. Take it at your own pace. This time, Day 7 has no drink. You do it with your reasons, not a glass."

**Reply after "Message my coach":** "Your coach sees you had a slip. Not the details. Say as much or as little as you like."

**Reply after "I'm OK, back to Home":** "Good. Your new run starts now. [total free days] free days are already behind you."

Dev note: redo rule: when the user moves to `withdrawal`, the redo of Day 7 stays closed until a 0.4b-plan outcome. A second slip with "A lot, on more than one day" within 60 days, or any slip with "A lot, on more than one day" for a user with S4 or S5 = Yes, hides "Redo Day 6 and Day 7" and shows "Talk to a doctor first" `[advisor]`. After any slip, the next 14 days of check-ins go back to daily. Decision chain shows as the "This week" exercise card for 7 days.

## S.6 Video: Sam's slip

Screen type: Video exercise

**Screen IDs:**

- S.6: shown in the Slip flow, as a new button on Slip 5 (What would help now?): "Watch Sam's story (2 min)".
- M30: shown on the Day 30 milestone card, as a second button under "Hear my new script": "Watch Sam's story (2 min)".

**Title:** Sam's slip
**Time label:** 2 min
**Hook (first 5 seconds):** "One month free. Then a wedding."
**Button (slip flow):** Make my 24-hour plan (opens Slip 4b)
**Button (Day 30):** Check this thought

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A wedding hall, fairy lights. A waiter offers a tray of glasses. Sam looks at the tray. | One month free. Then a wedding. | One month free. Then a wedding. (pause 1s) Here is what happened to Sam. | 8 |
| 2 | A Saturday morning, a month after Sam's Day 7. Sam in a bright kitchen, rested, a coin jar half full. A thought bubble appears. | "One would be fine." | One month in, Sam feels good. Sleep is better. Money is better. And a quiet thought shows up. "I've proved I'm in control. One would be fine." | 14 |
| 3 | The thought bubble sits over Sam's head. It is the same grey colour as the Day 1 thought bubbles. | Same pull, new reason | Many people meet this thought in the first months. It sounds fair. It's the same pull to drink, with a new reason. | 9 |
| 4 | At the wedding, Sam takes a glass. Then a second. Then a taxi home. The next morning: Sam on the edge of the bed, head in hands. | "I've blown it." | At the wedding, Sam says yes. One glass. Then three. The next morning, Sam wakes up with a heavy head, and a heavier thought. "I've blown it." | 15 |
| 5 | The thought "I've blown it" grows big, then a hand on the phone pauses it. | The thought to watch | "I've blown it" is the thought to watch. It turns one night into weeks. Sam did something different. | 9 |
| 6 | Sam calls Maya. Maya listens and nods. Then Sam opens LastSip and taps "I had a drink". Then Sam pours the rest of a bottle away and writes a short plan. | Sam told someone, the same day | Sam told Maya the same morning. Sam did the slip check in LastSip and saw what led to the drink. Sam made a plan for the next 24 hours. And Sam started again the same day. | 18 |
| 7 | Sam's Progress tab. Big line: "31 free days so far". Small line under it: "New run starts today". A body outline with a warm glow. | 31 free days so far | One night did not wipe out 31 days. Sam's body healed on every one of them. What you do in the next 24 hours matters most. | 15 |
| 8 | A calm card with a doctor icon. No alarm. | Drinking for days? Talk to a doctor first. | If a slip turns into days of heavy drinking, stopping again might not be safe. Talk to a doctor before you stop [NHS]. | 13 |
| 9 | Sam weeks later, on a run on a Saturday morning. A small counter shows "Day 70". | Sam is at day 70 | Sam is at day 70 now. The slip taught Sam one thing. "One would be fine" is the thought to watch for. | 11 |
| 10 | Sam at home, 7 pm, texts Maya. Then a plan card fills in on the phone. | Tonight: tell one person, then plan | Here is your job for tonight. Tell one person what happened. Then make your plan for the next 24 hours. | 11 |

Total: about 123 seconds (2 min 3 s).

**Variant voice-overs (record these too):**

- Scene 10, played from M30 (Day 30), not after a slip. Visual: Sam opens the Thought check tool and types an answer. On-screen text: "Tonight: check this thought". Voice-over: "Here is your job for tonight. Write down your own answer to 'One would be fine.' Keep it where you'll see it." 13 seconds.
- Scene 9, played from S.6 when the user chose "A lot, on more than one day" on Slip 2: replace with scene 8 played a second time, then: "Please call your doctor or a helpline today. Sam's story waits for you here." The video then ends, and the button reads "Find a doctor".

Dev notes:

- S.6 never plays on its own in the first 10 minutes of a slip report. It sits as an option on Slip 5, after the user has seen Slip 2 and the safety reply.
- The slip-flow button "Make my 24-hour plan" opens Slip 4b, the slip version of the 24-hour plan. Slip 5 lists "Watch Sam's story (2 min)".
- The Day 30 button "Check this thought" opens Ongoing 3 (Thought check), with its first chip ("I've proved I'm in control. One is fine.") as the selected thought.
- Scene 7 uses Sam's own numbers. It never shows "Days free: 0". It matches psychologist change 1 for Slip 4 ("[total free days] free days so far" / "New run starts today").
- The video shows drinking at a wedding without glamour: no slow-motion pours, no close-up sips, no music swell on the glass.
- Users with any baby flag see the same video. Scene 8 also covers them, since anyone pregnant or breastfeeding who drinks for days needs a doctor.
- Safety change: scene 8 repeats the Slip 2 warning in the video, so no user hears "start again the same day" without it.

## Life coach

### Coach card on Home

- Title: Your coach
- Line 1: [coach name]
- Line 2: Next check-in: [date]
- Button: Message your coach
- Small print: Replies within 12 hours. In an emergency, tap SOS.

### Chat screen

- Header: [coach name], your coach
- Input placeholder: Type a message...
- Voice note button label: Hold to talk
- Reply time line: Usually replies within 12 hours
- Banner (always visible): Your coach is not a doctor. In an emergency, call [local emergency number].

### Book a call

- Title: Book a call with [coach name]
- Line: Pick a time that suits you.
- Question 1: How long?
- Options: 15 minutes / 30 minutes
- Question 2: Pick a day
- Question 3: Pick a time
- Small print: Times are in your time zone ([time zone]).
- Button: Book this time
- Reply after booking: "Booked. We'll remind you 1 hour before."

### After a chat or call

- Title: How was your chat?
- Stars: 1 to 5
- Optional box placeholder: Anything we should do better?
- Button: Send
- Reply: "Thanks. This helps us help you."

### Out-of-hours auto reply

"Thanks for your message. [coach name] is away right now and replies within 12 hours. Having a craving? Tap SOS for your script. Feeling unwell? Call [local emergency number]."

### Coach messages (sent by the coach, word for word)

**Welcome (after Day 0):** "Hi [first name], I'm [coach name], your coach for the next few months. I'm here to help you plan for the hard moments, and to cheer you on. You don't have to change anything yet. Do Day 1 when it opens. Want to tell me a bit about why you're here? Reply any time."

**Day 3:** "Hi [first name], you're halfway through the lessons. How is it going? Has anything surprised you so far? I'd love to hear."

**Day 7 (evening):** "[first name], today was a big day. Well done. How are you feeling tonight? The first days after stopping are often when cravings are strongest. Your SOS script is ready. And I'm here."

**Day 14:** "Two weeks, [first name]. How have the evenings been? Here's a heads-up. Somewhere in the next few weeks, a big craving might hit out of nowhere. It's normal, and it passes. Some people also feel flat around now. If the flat feeling hasn't lifted in 2 more weeks, tell me. Want to book a short call to plan your hardest time of day?"

**Day 30:** "One month free, [first name]. That's a real achievement. What has changed for you? Sleep, money, mood? Tell me one thing you've noticed."

**Day 90:** "Three months, [first name]. Let's plan for what's coming: holidays, big events, stressful weeks. What's on your calendar that worries you?"

**After a slip:** "Hi [first name], I saw you logged a drink. Thank you for being honest. You still have [total free days] free days behind you. The next 24 hours matter most. Want to plan them with me, or talk through what happened? No judgement. I'm here."

Dev note: sent within 12 hours of Slip 1. The coach sees only the slip date and total free days, not the answers.

### Coach replies for set situations

**Medical question:** "That's a good question for a doctor, and I'm not one. Please ask your doctor or pharmacist. If you feel unwell right now, call [local emergency number]."

**Danger signs (fits, seeing things, confusion, chest pain):** "Please call [local emergency number] now. These signs need a doctor straight away. Don't stay alone. Message me once you're safe."

**Talk of self-harm:** "Thank you for telling me. You matter. Please call [local crisis line] now. They're there for you any time, day or night. If you are in danger right now, call [local emergency number]. I'm letting our lead counsellor know, so you get more support."

**Severe drinking or failed attempts:** "It sounds like stopping on your own has been hard. That's not your fault. A doctor helps people stop safely, often with medicine. Tap 'Find a clinic near me' in your Profile. Want me to stay in touch while you do that?"

## WhatsApp groups

### Join screen (in app)

**Title:** Join a group

**Body:**

Talk with 20 to 30 people who started this week. Share wins. Ask for help on hard days.

One of our trained team runs each group.

Before you join, please know:

- Everyone in the group sees your phone number and your WhatsApp name.
- What you share is seen by everyone in the group.
- You are free to leave at any time.

Prefer to stay private? Use our in-app group chat. Nobody sees your number there.

**Choose a group:**

- Language: (list of the app's launch languages)
- Group type: Everyone / Women only / Men only

**Tick box:** I understand my phone number is visible, and I agree to the group rules.

**Buttons:** Join on WhatsApp / Use the in-app chat instead / Not now

### Pinned group rules (word for word)

Welcome to the group. A few rules keep this a safe place for everyone.

1. Be kind. No shaming, ever.
2. No photos, videos or stories that make others want a drink.
3. No selling or ads.
4. No medical advice. Ask a doctor instead.
5. What is shared here stays here. No screenshots.
6. Feeling unwell, or in danger? Don't wait for a reply here. Tap SOS in LastSip, or call your local emergency number.

Your moderator is [moderator name]. Message them with any problem.

### Welcome post (moderator, first day of the group)

"Hi everyone, I'm [moderator name], and I'll be with you for the next few months. You all started this week, so you're on the same day. Say hi and tell us one reason you're here. Short is fine."

### Morning posts (rotate, one a day, 8 am local time)

1. "Good morning. Day [group day]. How did you sleep last night?"
2. "Morning, all. Day [group day]. One word for how you feel today?"
3. "Day [group day]. What's one thing you want to do today with a clear head?"
4. "Good morning. Who woke up without a hangover today? That's worth a cheer."
5. "Day [group day]. What's your plan for this evening?"
6. "Morning. Quick check: has anyone noticed a change in sleep or mood yet?"
7. "Day [group day]. What helped you most yesterday? Share it. It might help someone else."

### Evening posts (rotate, one a day, 1 hour before the most common drinking time in the group)

1. "Evening is the hardest time for many of us. Got something good to drink ready? Sparkling water, juice, tea? What's yours tonight?"
2. "Craving tonight? Name it. Breathe 5-5-5. It rises, it peaks, it falls."
3. "Tonight's line, if someone offers you a drink: 'No thanks, I don't drink.' Short and calm."
4. "Tip: plan a proper meal for your old drinking time. A full plate and a busy hand help the evening pass."
5. "Feeling the pull? Tap SOS in LastSip and play your script. About 90 seconds."
6. "A drink is not a reward. Rest is. What's your real reward tonight?"
7. "Remember: a craving passes whether you drink or not. Ride it out."

### Weekly wins post (Sunday)

"Wins round. Share one good thing from this week. Big or small. Slept well? Saved money? Said no at a party? Let's hear it."

### Milestone shout-outs

- Day 7 (whole group): "Today the whole group hits one week free. Look at you all. Well done."
- Day 30 (each member, when they tell the group): "30 days for [member name]. A whole month. Huge."
- Day 90 (each member): "90 days for [member name]. Three months of clear mornings. Proud of you."

### Moderator replies for set situations

**Someone shares a drink photo or a craving trigger:** "Hi [member name], I've removed that post. Photos of drinks set off cravings for others. Thanks for understanding."

**Someone gives medical advice:** "Thanks for wanting to help, [member name]. We keep medical advice to doctors, because every body is different. The checked health facts are in LastSip, in Day 3."

**Someone mentions danger signs:** "[member name], please call [local emergency number] now. Shaking badly, seeing things, confusion or a fit need a doctor straight away. I'm messaging you directly too."

**Someone mentions self-harm:** "[member name], thank you for telling us. Please call [local crisis line] now. I'm messaging you directly." (The moderator then follows the escalation plan and alerts the lead counsellor.)

**Someone slips:** "Thanks for being honest, [member name]. A slip is not a failure. Most of us have been there. What helped others here after a slip?"

**Removing a member:** "[member name] has been removed for breaking the group rules. If you have any worries, message me."

**Group goes quiet (no posts for 2 days):** "It's quiet in here. That's often a good sign. Quick round: how many days free is everyone? Reply with your number."

# Craving scripts

Short scripts the user hears or reads when a craving hits. Each one is 60 to 90 seconds when read aloud at a calm pace, with the pauses.

**How to use these scripts**

- Written in the first person ("I"), so the user hears it as their own voice.
- Each script has one or more if-then plans.
- The app rotates Versions A, B and C so the scripts stay fresh. Script 1 gets Version D at day 30 and Version E at day 90.
- "(pause)" means 2 seconds of silence.
- **Recorded lines never contain personal data.** The app voice and the user's own recording say the same words for everyone. Personal data (reasons, day count, money, lines, plans) appears on screen only, in the "Screen:" lines under the voice line they go with. The screen line shows while that voice line plays.
- **User recordings:** on Day 6, the user reads Script 1, Version A. The words are the same for every user, so the recording never goes out of date. Users who recorded the old Version A keep their recording. Tools offers "Record your new script". Script 1, Version A is used word for word in the SOS script, the Day 6 recording and the 7.5 video scenes 2 to 8.
- **"Your words" and "My slip plan" lines** hide when empty.
- **Why fewer "I am free" lines (team note, not shown in the app).** In 2009, Joanne Wood, Elaine Perunovic and John Lee ran three studies on positive self-statements. People with low self-esteem who repeated "I'm a lovable person" felt worse afterwards than people who did not repeat it. People with high self-esteem felt slightly better. The authors' reading: a big claim far from how a person feels sparks the opposite thought ("No, I'm not"), and the opposite thought wins. A user mid-craving, or on the night after a slip, is the person this hits. At such a moment, "I am free" is a big claim. So the scripts now lean on three kinds of line: coping lines, which state what is true now and what to do ("This craving will pass. I don't have to act on it."). Values lines, which name what the user cares about ("I stopped for the people and things I care about."). Values affirmation lowers defensiveness to health messages (Epton et al. 2015 meta-analysis). And a few identity lines, kept where they help most: the main SOS script, the Day 30 and Day 90 versions, the night script and the after-slip script. Each one now sits next to a line saying cravings and slips are normal, so the identity holds up when the user feels the pull. Evidence for noun-based identity ("be a voter") is mixed: Bryan et al. 2011 found a strong effect, and a larger replication did not (Gerber et al. 2016). So we keep identity lines few and paired.

**Placeholders used across this file (screen text only, never spoken)**

| Placeholder | What the app fills in | If empty |
|---|---|---|
| [reason 1], [reason 2], [reason 3] | Reasons from screen 0.5 | Hide that reason |
| [day X] | Days alcohol-free | When 0, show "Free since today" |
| [total free days] | All alcohol-free days so far, including before a slip | Always filled |
| [next lesson day] | The next program day the user has not done | Always filled |
| [usual drinking time] | Time from screen 0.6 | Show "your usual time" |
| [my no line] | Line picked on screen 5.2 | "No thanks, I don't drink." |
| [my plan] | The Day 6 evening plan slot at [usual drinking time]. Else the Tools "My evening plan" choice. | "Make a hot drink and watch a show" |
| [money saved] | From the money counter | Hide the line |
| [goal] | Goal from screen 4.2 | Hide the line |
| [buddy name] | Buddy from Community | Show "my buddy" |
| [first name] | First name from the Profile tab ("Your first name") | "there" |
| [coach name] | The user's coach | Always filled |
| [moderator name], [member name], [group day] | WhatsApp group details. [group day] = days since the group's Day 7 | Always filled |
| [contact name] | Emergency contact from screen 0.6b | Hide the line |
| [local emergency number] | Emergency number for the user's country | Always filled per launch country |
| [local crisis line] | Crisis line for the user's country | Always filled per launch country |
| [example extras] | Screen 4.1, the local price of one short taxi ride | Always filled per launch country |
| [slip plan] | The slip line from the Day 7 promise (promise.slipPlan) | "Pour the rest away, tell someone, start again." |
| [Day 30 date] | Date the 30-day promise ends (promise.day30Date) | Hide the line |
| [kind words] | Slip 3b text (slip.kindWords) | Hide the line |
| [AUDIT-C score] | Score from screen 0.2 | Always filled |
| [percentile] | Screen 0.6r table | Hide 0.6r |
| [suggested Day 7 date], [earliest Day 7 date] | Screen 0.6d | Always filled |
| [Day 7 weekday], [Day 7 date] | plan.day7Date | Hide the line |
| [Day 1 open time], [lesson reminder time] | Screen 0.7 | Always filled |
| [next drink day] | Next ticked drinking day from 0.6 | Show the current 2.3 task text |
| [old BP], [old GGT], [new BP field], [new GGT field] | Screen 0.6e and the Day 28 body numbers step | "Not set" |
| [N] (0.4d) | Days since stopDate | Always filled |
| [protect text] | Screen 3.3 | Drop the sentence |
| [top gain] | gains.top from 2.2d | See 6.0 and 7.4 fallbacks |
| [Day 2 scale answer] | scale.day2 | Hide the sentence |
| [last rating], [rating] | Try the words ratings | Hide the line |
| [drinks money per year], [cost per drink] | Screen 4.1 | Hide the line |
| [good thing] | Check-in Question 5 | Use the other reply |
| [audit day 0], [audit day 28], [phq2 day 0], [phq2 day 28], [gad2 day 0], [gad2 day 28] | Day 28 check | "Not asked" |
| [identity line], [value 1], [action 1] | M6 and O10 | Hide the line |
| [stage label], [guide name], [guide stage] | Community | Hide the guide line |
| [importance reason] | Screen 0.5c | Hide the quote |
| [doctorPlan.date], [plan outcome] | 0.4b-plan | Hide the line |
| [snapshot changes] | Ongoing 8 | Hide the line |
| [date], [time], [hours], [date of last drink] | From the Day 7 promise | Always filled after Day 7 |
| [N], [next win title], [percent], [drinks not taken], [drinks per week] | Progress tab numbers | Always filled |
| [current day], [days done], [day title], [day line], [steps], [minutes], [hours], [done], [total], [type], [weekday] | Home tab and lesson list | Always filled |
| [time left] | Time left in the SOS script | Always filled |
| [buddy day] | The buddy's program day | Always filled |
| [group name], [member count] | In-app group details | Always filled |
| [count] | "This helped me" count on a story | Show 0 |
| [first name or initial], [days] | Story card details | Show "A member" |
| [time zone] | The phone's time zone | Always filled |
| [earned] | Badges earned so far | Show 0 |
| [name], [distance] | Clinic and helpline list | Show "Phone" for distance |

**Safety rule:** if the user taps "I feel unwell" (shaking, sweating, confusion), show the Emergency screen, not a script.

## Script 1: Main (SOS button)

### Version A

I am a non-drinker now. Some days, I still feel the pull. It's part of stopping. (pause)

This feeling is a craving. It is a feeling in my body. It is not an order. I notice it, and I let it be here. (pause)

I know how waves work. This one rises, it peaks, and it falls. It falls whether I drink or not. (pause)

Alcohol gave me a short buzz and an hour or two of calm. And it took my sleep, my money and my mornings. (pause)

I remember why I stopped. My reasons are on my screen. They are still true, right now. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

My body is healing. Some nights are still rough. Each week, my head gets clearer. (pause)

If the craving stays strong, then I drink cold water, step outside and breathe 5-5-5. If someone offers me a drink, then I say my line. Short and calm. (pause)

> Screen: My line: [my no line]

This craving will pass. I don't have to act on it. I stopped for the people and things I care about. Right now, I stay with them.

> Screen: [day X] days free

### Version B

Right now, my old habit is calling. I hear it. I don't have to answer it. (pause)

Let me notice where I feel it. In my chest? My throat? My hands? (pause)

It's only a feeling in my body. Feelings come and go. This one will go too. (pause)

Here's the truth. A drink would not fix my day. It would quiet this craving for a while, and bring the next one sooner. (pause)

I remember why I stopped. I read my reasons now. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

I remember the mornings. Waking up with a clear head. A clear head is worth more than any drink. (pause)

If this craving is still here in 5 minutes, then I open the breathing tool and do 5 rounds. If I still feel stuck after the breathing, then I text my buddy, or someone I trust. (pause)

> Screen: [buddy name]

I'm learning a new way to live. This wave is already getting smaller.

> Screen: [day X] days free

### Version C

Stop. Breathe. (pause)

This is a craving. It is not an emergency. (pause)

Breathe in, 2, 3, 4, 5. Hold, 2, 3, 4, 5. Out, 2, 3, 4, 5. (pause)

The craving says I need a drink. It's an old message from an old habit. I hear it. I don't have to obey it. (pause)

Alcohol calmed me for an hour. Then it left me more on edge the next day. It helped me drop off to sleep. Then it broke up my nights. (pause)

On Day 7, I chose my reasons. I'm still choosing them. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If I'm at home, then I make something warm to drink and sit in a different room. If I'm out, then I order a soft drink and step outside for a few minutes. (pause)

My body is healing. This wave is passing. I stay with what matters to me.

> Screen: [day X] days free

### Version D (opens at day 30)

I am a non-drinker. I've been one for over a month. (pause)

This craving is real. Some days it's small. Some days it surprises me with how big it is. Big or small, I've ridden waves before. (pause)

I know what's happening. My brain is still clearing out an old pattern. A big craving weeks later is normal. It doesn't mean I'm going backwards. Every time I don't answer, the pattern gets weaker. (pause)

A month ago, I didn't know if I'd make it this far. Now I know I'm able to. (pause)

I remember why I stopped. My reasons are on my screen. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

My money stays mine now. My mornings are clear. My sleep is getting better. (pause)

> Screen: [money saved] saved

If this craving stays strong, then I breathe 5-5-5 and text my buddy. If I'm out, then I order a soft drink and step outside for a few minutes. (pause)

More than a month free. I keep choosing this, day by day.

> Screen: [day X] days free

### Version E (opens at day 90)

Three months. I am a non-drinker, and this is who I am now. (pause)

Cravings are rare these days. So when one comes, it feels like a surprise. (pause)

It's a surprise. A memory from an old habit. Not a need. (pause)

I remember what my evenings used to be like. And I know what they're like now. Calm. Clear. Mine. (pause)

I stopped for my reasons. They are stronger now than they were on Day 7. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If someone offers me a drink, then I say my line. If I feel low, then I talk to someone I trust. (pause)

> Screen: My line: [my no line]

Three months of clear mornings. I chose each one, and I choose today too.

> Screen: [day X] days free

## Script 2: Morning

### Version A

Good morning. Today is another day of my new life. (pause)

> Screen: Day [day X]

I woke up with a clear head. No guessing about last night. No heavy feeling in my body. Alcohol never gave me mornings like this. (pause)

Let me take one slow breath and notice how I feel. (pause)

My body is still healing. Some mornings feel great. Some feel ordinary. Both are fine. An ordinary morning without a hangover is a good morning. (pause)

Today, I remember why I stopped. My reasons are on my screen. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If a craving comes today, then I name it, I breathe, and I ride the wave. If I feel low, then I open LastSip and message my buddy. (pause)

My money stays in my pocket now. My goal is getting closer. (pause)

> Screen: [money saved] saved. Goal: [goal]

Today, I choose my reasons again. I'm ready for this day.

### Version B

Morning. Another day free. (pause)

> Screen: Day [day X]

Before I start my day, I take a moment for me. Feet on the floor. One slow breath in. (pause) And out. (pause)

Last night, I went to bed sober. This morning, I woke up as myself. It's worth noticing. (pause)

What do I want from today? A walk. Time with someone I love. Good work. A calm evening. (pause)

None of these need alcohol. All of them are better without it. (pause)

Today has a tricky time: my old drinking time. I know it's coming. So I make my plan now. If I feel the pull then, I follow my evening plan. (pause)

> Screen: [usual drinking time]. My plan: [my plan]

My reasons are still here. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Today, I spend my time on what matters to me.

### Version C

Good morning. Another day free. (pause)

> Screen: Day [day X]

Three things are true this morning. (pause)

One. I didn't drink yesterday. My body had a whole night to rest and repair. (pause)

Two. My body is settling. My mind is getting clearer. (pause)

Three. I chose this. Nobody forced me. I stopped for my reasons, and they are still worth it. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Some days, the old habit is quiet. Some days, it's loud. Either way, it's a habit I'm leaving behind. (pause)

If I wake up with a craving, then I drink a big glass of water, eat breakfast, and get moving. I look after my body first. (pause)

Today, I choose my reasons again.

## Script 3: Before trigger time

### Version A

It's nearly my old drinking time. This is when my old habit used to wake up. (pause)

> Screen: [usual drinking time]

I know this feeling. My body learned a pattern. Same time, same place, same drink. The pattern is still running, even though I've stopped. (pause)

It's an old pattern. I notice it. I don't have to act on it. (pause)

Tonight, I have a plan. If I feel the pull, then I make a hot drink, put on music, or call my buddy. (pause)

Every evening I get through without a drink, the pattern gets weaker. My brain is learning a new rule. Evenings are for rest, not for drinking. (pause)

I remember why. My reasons are on my screen. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Tonight adds one more free day. I ride this wave.

> Screen: [day X] days free

### Version B

In one hour, it's my old drinking time. Let me get ready now, while I feel calm. (pause)

> Screen: [usual drinking time]

Where will I be tonight? Who will I be with? What will I drink instead? (pause)

I'll have a drink I like ready in the fridge. Sparkling water, juice, or tea. And I'll eat a proper meal, so I'm not running on empty. (pause)

If someone offers me a drink, then I say my line. If I'm home alone and the craving hits, then I tap SOS and play my script. (pause)

> Screen: My line: [my no line]

The craving will come. It will rise. It will fall. I don't need to fear it. (pause)

Alcohol used to be my way to end the day. Now I end the day another way. Tonight, I follow my evening plan. (pause)

> Screen: My plan: [my plan]

Tonight, I do my plan and look after myself.

### Version C

The day is ending. This is when the old habit says, "You've earned a drink." (pause)

Let me be honest about it. I have earned something. Rest. Food. Quiet. Time with people I love. (pause)

A drink is not a reward. I pay for it with my sleep, my money and my mornings. (pause)

So tonight, I give myself a real reward. I follow my evening plan. (pause)

> Screen: My plan: [my plan]

If the craving gets strong, then I breathe 5-5-5, five times. If it's still strong after the breathing, then I text my buddy. (pause)

I stopped for my reasons. They haven't changed since this morning. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Each evening like this one makes the next one easier. Tonight, I stay with what matters to me.

## Script 4: Night (sleep)

### Version A

I did it again today. One more day free. (pause)

> Screen: Day [day X] done

Let me lie back and let my body get heavy. (pause)

Breathe in slowly. (pause) And out. (pause)

No alcohol is breaking up my sleep tonight. Night by night, my sleep settles. For some people, it takes a few weeks. (pause)

Some nights, sleep comes slowly. It's normal, and it gets better. If I'm still awake in 20 minutes, then I get up. I sit somewhere dim and calm. I come back when I feel sleepy. (pause)

Tomorrow, I'll wake up with a clear head. (pause)

Today was not perfect. I got through it without a drink. (pause)

Good night. I am a non-drinker.

### Version B

Another day is almost over. I'll put my phone down after this. (pause)

> Screen: Day [day X] done

Let me relax my body, one part at a time. My forehead. (pause) My jaw. (pause) My shoulders. (pause) My hands. (pause) My stomach. (pause) My legs. (pause) My feet. (pause)

Today, I didn't drink. My body had a day off from alcohol. My mind is clearer than it was a week ago. (pause)

If thoughts about drinking come up tonight, then I let them float past like clouds. I don't have to chase them. (pause)

My reasons are why I'm here. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Sleep is coming. Each night, it comes a little easier. Good night.

### Version C

Before I sleep, three quick questions. (pause)

What went well today? (pause)

What was hard? (pause)

What helped me get through it? (pause)

Whatever the answers, I got through the day without a drink. One more day on my count. (pause)

> Screen: Day [day X] done

I used to think I needed alcohol to switch off at night. Now I know it did the opposite. It got me to sleep, then broke my sleep apart. (pause)

Tonight, alcohol is not breaking up my sleep. (pause)

If I wake up restless in the night, then I breathe 5-5-5. I remind myself it's my body healing. It passes. (pause)

My savings grew again today. My goal is closer. (pause)

> Screen: [money saved] saved. Goal: [goal]

Good night. Tomorrow, I choose my reasons again.

## Script 5: After a slip

**Note shown above every version (on screen, not read aloud):** Drank a lot for days in a row? Stopping again might be risky. Check the Emergency screen and talk to a doctor first.

### Version A

I had a drink. (pause)

> Screen: Your words: [kind words]

I'm not going to pretend I didn't. And I'm not going to beat myself up about it either. (pause)

One slip does not undo my progress. All my free days still happened. My body still healed in those days. (pause)

> Screen: Total free days: [total free days]

On Day 7, I made a plan for this moment. I follow it now. (pause)

> Screen: My slip plan: [slip plan]

A slip is information. It shows me where my plan needs work. (pause)

So let me look. What happened right before I drank? Where was I? Who was I with? How did I feel? (pause)

I'll write it down in LastSip. Then I'll make a plan for next time. If the same moment comes again, I'll know what to do. (pause)

I'm not starting from zero. I'm starting from experience. (pause)

I stopped for my reasons. They are still true. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

I'm still choosing to be a non-drinker. I start again now.

### Version B

Okay. It happened. I drank. (pause)

> Screen: My slip plan: [slip plan]

> Screen: Your words: [kind words]

Let me take a breath before I do anything else. Breathe in. (pause) And out. (pause)

The old habit is clever. It waited for a weak moment, and it found one. That doesn't make me weak. It makes me human. (pause)

Here's what I know. Alcohol didn't give me what it promised. Not tonight. Not ever. (pause)

I won't use this slip as an excuse to keep drinking. "I've already blown it" is the trap talking. (pause)

If there's still alcohol near me, then I pour it away now. If I feel like drinking more, then I tap SOS and play my main script. (pause)

Tomorrow, I redo Day 6 and Day 7 if I want a fresh start. (pause)

Every one of my free days still counts. I know how to do this. I start again now.

> Screen: Total free days: [total free days]

### Version C

I slipped. (pause)

> Screen: My slip plan: [slip plan]

> Screen: Your words: [kind words]

That's hard to admit. Thank you, me, for being honest. (pause)

Lots of people slip on the way to stopping for good [NIAAA]. A slip is part of learning. It's not proof that I failed. (pause)

Let me be curious, not cruel. What did the drink promise me? Did it deliver? How do I feel now? (pause)

This feeling, right now, is what I'm moving away from. (pause)

My reasons haven't changed. They're still worth it. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If I feel ashamed, then I talk to my buddy, or someone I trust. Saying it out loud makes it smaller. (pause)

If I drank a lot, then I drink water, eat something, and rest. (pause)

I'm still a non-drinker. One drink doesn't change who I've chosen to be. I start again now.

## When the app shows each script

| Script | When |
|---|---|
| Main (SOS) | SOS button, any time. Also after a "Hard" or "Strong" daily check-in |
| Morning | Push alert at the wake-up time from screen 0.6, to Day 14. After Day 14, from Home and Tools, or by push when "Morning script" is On in Profile, Reminders |
| Before trigger | 1 hour before the usual drinking time from screen 0.6, on drinking days |
| Night | 30 minutes before the bedtime from screen 0.6. To Day 90, the night push is merged with the check-in push |
| After a slip | Slip flow, screen "What would help now?" |

# Push notifications

All under 90 characters. The app rotates the lines within each group.

**Private notifications.** In Profile, "Private notifications" is On by default. When it is On, the lock screen shows only the private text in each table below. The full text shows only when the user opens the alert in LastSip. Private texts never mention alcohol, drinking, days free, money or health.

**Cap and priority.** From Day 0, LastSip sends no more than 2 scheduled pushes a day. This counts every push the app chooses to send, safety pushes included. Safety pushes always send. If two safety pushes fall on one day, both send. This is the only time the cap is passed. Not counted: a message from a real person (buddy, coach, guide) and a reminder for a call the user booked. Days 0 to 7 priority: 1. Safety (doctor reminder, 0.4c Day 3 doctor push, `already_stopped` body check). 2. Lesson ready. 3. Day before Day 7. 4. "Remind me to book" (once). 5. Everything else. From Day 8: 1. Safety (Days 8 to 10 body check, doctor reminder). 2. Slip follow-up. 3. Day before an event or a first, and the morning after one. 4. Before trigger time, on drinking days. 5. Check-in, on planned check-in days. 6. Weekend eve and first weekend. 7. Milestone alerts. 8. Monthly card and weekly exercise. 9. Health wins. 10. Morning and good-thing pushes. Every push which loses its place becomes a Home card for the day.

**Timing.** No push between bedtime and wake-up time from screen 0.6. At least 3 hours between two pushes. A milestone alert waits for the next free slot, up to 2 days. Health wins and milestone alerts never send on the same day as a slip follow-up. Profile, Reminders keeps one On or Off switch per group. Turning a group off frees its slot.

**Drinking days.** Before-trigger pushes and the evening card show only on the drinking days from screen 0.6. With "It changes from week to week", or for users who did Day 0 before the field shipped, every day counts as a drinking day until Day 30, then Thursday, Friday and Saturday.

## Daily lesson reminders

| Day | Full text | Private text |
|---|---|---|
| 1 | Day 1 is ready. 20 minutes to see how the trap works. | You have a new message. |
| 2 | Day 2 is ready. 7 beliefs about alcohol. Which ones hold up? | You have a new message. |
| 3 | Day 3 is ready. See what alcohol does inside you, and what heals. | You have a new message. |
| 4 | Day 4 is ready. What does alcohol cost you each year? Let's count. | You have a new message. |
| 5 | Day 5 is ready. Learn easy ways to say no to a drink. | You have a new message. |
| 6 | Day 6 is ready. Set up your craving tools for tomorrow. | You have a new message. |
| 7 | Today is Day 7. Your last drink. Find 30 quiet minutes and open LastSip. | You have a new message. |
| 7 (doctor-plan users) | Day 7 is open. Today is your stop day. Follow your doctor's plan first, then open today's lesson. | You have a new message. |
| 7 (redo after a slip) | Today is Day 7 again. Your fresh start. Find 30 quiet minutes and open LastSip. | You have a new message. |
| 7 (evening) | Your first night as a non-drinker. Your sleep script is ready. | You have a new message. |

Dev note: the Day 7 push fires on `plan.day7Date`, 2 hours before [usual drinking time]. Lesson reminders go at [lesson reminder time] (screen 0.7).

## Day before Day 7

Sent the day before `plan.day7Date`, at [usual drinking time]. Priority 3.

| Path | Full text | Private text |
|---|---|---|
| Drink path | Day 7 is tomorrow. Buy one drink only. Find 30 quiet minutes. | You have a new message. |
| No-drink path | Day 7 is tomorrow. Find 30 quiet minutes. | You have a new message. |

## Safety pushes

| When | Full text | Private text |
|---|---|---|
| 0.4c users, Day 3 | Have you told your doctor you're stopping? Tap to see your doctor summary. | You have a reminder. Tap to see. |
| `recentStop` users, every morning until 7 days after `stopDate` | How is your body this morning? Tap for a 10-second check. | You have a new message. |
| The later of 12 hours after Day 7 is done and [wake-up time] | How is your body this morning? Tap for a 10-second check. | You have a new message. |
| Days 8, 9 and 10, at wake-up time | Shaky, sweaty or feeling sick? Tap here first. | You have a new message. |

Dev note: the 12-hour push opens Question 0 alone. On Day 8 it replaces the wake-up push (one body-check push, not two). For 0.4b-plan option 2 users, Days 8 to 10 count from the "I'm home" tap.

## Health numbers

| When | Full text | Private text |
|---|---|---|
| Next day, 2 hours after [wake-up time], after "Remind me to book" on 0.6e (once) | Book your blood pressure and liver check. It takes 2 minutes to book. | You have a reminder. Tap to see. |

## Morning

| # | Full text | Private text |
|---|---|---|
| 1 | Good morning. Day [day X] free. A clear head is yours today. | Good morning. You have a new message. |
| 2 | Morning. Your body healed a little more last night. Day [day X]. | Good morning. You have a new message. |
| 3 | Day [day X]. Take one slow breath before your day starts. | Good morning. You have a new message. |
| 4 | You've saved [money saved] so far. Have a good morning. | Good morning. You have a new message. |
| 5 | Good morning. Your morning script is ready when you are. | Good morning. You have a new message. |

Dev note: the Morning group ends at Day 14 for the push channel. The morning script stays in Tools and plays from Home. A user who turns on "Morning script" in Profile, Reminders gets it in slot 1 on days with no before-trigger push, inside the cap.

## Before trigger time

| # | Full text | Private text |
|---|---|---|
| 1 | [usual drinking time] is close. Your plan is ready. Tap for your script. | You have a new message. |
| 2 | The old habit wakes up soon. You know how to ride the wave. | You have a new message. |
| 3 | Evening is coming. Got something good to drink? Tea, juice, fizzy water? | You have a new message. |
| 4 | A craving later? It will pass. Your script is one tap away. | You have a new message. |
| 5 | Tonight at [usual drinking time]: [my plan]. | You have a new message. |

## Merged evening push, Days 8 to 10 only

| # | Full text | Private text |
|---|---|---|
| 1 | [usual drinking time] is close. Your plan is ready. Check in later tonight. | You have a new message. |

## Night

| # | Full text | Private text |
|---|---|---|
| 1 | Day [day X] done. One more day free. Tap for your sleep script. | Time to wind down. You have a new message. |
| 2 | Time to wind down. Your body rests better without alcohol. | Time to wind down. You have a new message. |
| 3 | Phone down soon. Here's a calm script to help you sleep. | Time to wind down. You have a new message. |

Dev note: to Day 90, the Night and Daily check-in groups are replaced by "Check-in, merged with the night script".

## Daily check-in

| # | Full text | Private text |
|---|---|---|
| 1 | How was today? Your 30-second check-in is ready. | How was today? You have a new message. |

Sent at the usual drinking time plus 3 hours.

## Check-in, merged with the night script (Days 8 to 90)

| # | Full text | Private text |
|---|---|---|
| 1 | Day [day X] done. 30-second check-in, then your sleep script. | Time to wind down. You have a new message. |
| 2 | How was today? One good thing? Your check-in is ready. | How was today? You have a new message. |
| 3 | Check-in time. Then phone down and a calm script for sleep. | Time to wind down. You have a new message. |

## Check-in from Day 31 (3 a week, then weekly)

| # | Full text | Private text |
|---|---|---|
| 1 | Check-in time. How have things been since [weekday]? | You have a new message. |
| 2 | Your check-in is ready. One good thing from this week? | You have a new message. |

## Missed check-ins

| # | Full text | Private text |
|---|---|---|
| 1 | We've missed you. Everything OK? 30 seconds. | You have a new message. |

Sent when two planned check-ins in a row are missed, no more than once a week.

## Morning and good things (Days 15 to 90)

| # | Full text | Private text |
|---|---|---|
| 1 | Good morning. Day [day X] free. A clear head is yours today. | Good morning. You have a new message. |
| 2 | Day [day X]. Who got the best of you yesterday? | Good morning. You have a new message. |
| 3 | [money saved] saved. Spend some of it on something good. | Good morning. You have a new message. |
| 4 | Your good thing this week: [good thing]. Time to plan one more? | Good morning. You have a new message. |
| 5 | You remember all of yesterday. Nice. | Good morning. You have a new message. |

No more than 3 a week, and only in slot 1.

## Weekend

| When | Full text | Private text |
|---|---|---|
| Evening before the first weekend drinking day, Days 8 to 30 (replaces slot 1) | The weekend starts soon. Your plan is ready. Tap to look. | You have a new message. |
| First weekend drinking day after Day 7, 2 hours before [usual drinking time] (replaces slot 1) | Your first free [weekday] night. Your plan is ready. Tap to see it. | You have a new message. |
| Monday after the first free weekend, 1 hour after wake-up (slot 1) | A full weekend free. How do you feel this Monday? | Good morning. You have a new message. |
| Weekend eve, Days 31 to 90 (replaces slot 1 on Thursday or the day before) | [weekday] tomorrow. Any plans? Your no line is ready. | You have a new message. |

Weekend pushes skip users with no weekend drinking day saved after Day 30.

## Events and firsts

| When | Full text | Private text |
|---|---|---|
| Day before, 1 hour after wake-up | Tomorrow: [event]. Your plan is ready. Tap to look at it. | You have a reminder. Tap to see. |
| Day before a first | Tomorrow is your first [first] free. Your plan is ready. | You have a reminder. Tap to see. |
| Morning after, 1 hour after wake-up | Yesterday was [event]. How did it go? 30 seconds. | You have a new message. |

Event names use the event label only, never words like "drinks" or "bar". The private text always hides them.

## Slip follow-up

| When | Full text | Private text |
|---|---|---|
| Morning after Slip 1, 1 hour after wake-up | New day. [total free days] free days so far. Your plan is on Home. | Good morning. You have a new message. |
| 3 days after a slip | 3 days into your new run. How are you doing? | You have a new message. |

## Week-2 warning and exercises

| When | Full text | Private text |
|---|---|---|
| Day 12 (Monday slot if later) | A big craving out of nowhere later on is normal. Tap to read why. | You have a new message. |
| Day of each weekly exercise | This week: [exercise name]. [minutes] minutes. | You have a new message. |
| 28 days after the last drink | Your one-month check is ready. 4 minutes. | You have a new message. |
| 60 and 180 days after the last drink | Heard the thought "one is fine" yet? Check it in 6 minutes. | You have a new message. |

## Monthly cards

| Card | Full text | Private text |
|---|---|---|
| M4 | Month 4. The "one won't hurt" thought. Tap to read. | You have a new message. |
| M5 | Month 5. Dating and new people, without a drink. | You have a new message. |
| M6 | Month 6. Who are you now? One line. | You have a new message. |
| M7 | Dreamt about drinking? You're not alone. Tap to read. | You have a new message. |
| M8 | Make your big day kit now, while things are calm. | You have a new message. |
| M9 | Holidays coming. Plan your first hour. Tap to start. | You have a new message. |
| M10 | Someone on Day 3 needs your story. 3 lines? | You have a new message. |
| M11 | Your "if things go wrong" plan. Still right? 2 minutes. | You have a new message. |
| M12 | One year is a month away. How will you mark it? | You have a new message. |

Push schedule by phase: exercises_integration_v2.md section 7.

## Milestone alerts

| Milestone | Full text | Private text |
|---|---|---|
| Day 1 | 24 hours free. Your first full day as a non-drinker is done. | You reached a new goal. Tap to see. |
| Day 3 | 3 days free. Well done. Feeling unwell? Check the Emergency screen. | You reached a new goal. Tap to see. |
| Day 7 | One week free. Well done. | You reached a new goal. Tap to see. |
| Day 14 | Two weeks free. Tap to see what has changed. | You reached a new goal. Tap to see. |
| Day 30 | 30 days free. A whole month. Tap to see what has healed so far. | You reached a new goal. Tap to see. |
| Day 60 | Two months free. Count the weekends you've had free. | You reached a new goal. Tap to see. |
| Day 90 | 90 days free. Three months of clear mornings. That's huge. | You reached a new goal. Tap to see. |
| Day 180 | Half a year free. Six months of clear-headed mornings. | You reached a new goal. Tap to see. |
| Day 270 | Nine months free. [money saved] saved. Tap to see. | You reached a new goal. Tap to see. |
| Day 365 | One year free. Tap to see your year. | You reached a new goal. Tap to see. |
| 2, 3, 5 years and each year after | [N] years free. Thank you for being here. | You reached a new goal. Tap to see. |
| Total 100 or 365 | [total free days] free days in total. Every one counts. | You reached a new goal. Tap to see. |

## Health wins

| # | Full text | Private text |
|---|---|---|
| 1 | New health win on Day [day X]. Tap to see what your body did. | You reached a new goal. Tap to see. |

## Doctor reminder

| # | Full text | Private text |
|---|---|---|
| 1 | Have you seen a doctor yet? Day 7 opens once you have. Tap to update. | You have a reminder. Tap to see. |

Sent 3 days after the user taps "Remind me later" on screen 0.4b, then every 3 days until they choose a 0.4b-plan outcome, for the `withdrawal` and `medicine` routes and `trying_dependent`. For `pregnant_dependent` and `bf_dependent`, it is sent after 1 day, then daily. A safety push. It continues after 0.4b-plan option 1 or 3 with "I don't know yet", and option 5.

## Coach call reminder

| # | Full text | Private text |
|---|---|---|
| 1 | Your call with [coach name] starts in 1 hour. | Your call starts in 1 hour. |

## Buddy

| # | Full text | Private text |
|---|---|---|
| 1 | You have a new buddy. Say hi. | You have a new message. |
| 2 | New message from [buddy name]. | You have a new message. |

## Missed lesson nudge

| # | Full text | Private text |
|---|---|---|
| 1 | Your next lesson is waiting. No rush. Open it when you have 20 minutes. | You have a new message. |
| 2 | It's been a few days. Day [next lesson day] is still here for you, whenever you're ready. | You have a new message. |

Sent no more than once every 3 days.

# Badges

22 badges: 7 program badges and 15 milestone badges.

**Badges screen (opens from Profile):** Title: Badges. Section headings: Program badges / Milestone badges. Locked badge label: In [N] days.

## Program badges

| Badge | Name | One-line message |
|---|---|---|
| Day 1 | I see the trap | You saw the trap for what it is. |
| Day 2 | I know the truth | Seven beliefs checked. The facts are on your side. |
| Day 3 | I choose my body | You looked inside, and you chose to heal. |
| Day 4 | My money, my time | Your money and your mornings are coming back. |
| Day 5 | I know how to say no | You have your line, and you're ready to use it. |
| Day 6 | I am ready | You have the tools for every wave. |
| Day 7 | Day one | Your first day as a non-drinker. |

## Milestone badges

| Milestone | Name | One-line message | Opens |
|---|---|---|---|
| Day 1 | First day free | One full day as a non-drinker. | Night script |
| Day 3 | Three days strong | Three days free. Keep an eye out for danger signs this week. Your body is working hard. | Your body is healing timeline |
| Day 7 | One week | A whole week free. | Share card |
| Day 14 | Two weeks | Two weeks. Notice one thing you do now and didn't before. | Good things |
| Day 30 | One month | 30 days free. Your body has been healing every one of them. | Script 1, Version D, and the "30 days. A new start." card |
| Day 60 | Two months | 60 days. Count the weekends you've had free. | Progress tab |
| Day 90 | Three months | 90 days free. This is who you are now. | Script 1, Version E, and the story invite |
| Day 180 | Six months | Six months. Half a year of mornings with a clear head. Is "one won't hurt" showing up? Check it in 6 minutes. | Thought check |
| Day 270 | Nine months | 270 days. [money saved] saved. What has this year given you? | Good things |
| Day 365 | One year | A full year free. Now you show others the way out. | Mentor badge in Community |
| Day 730 | Two years | Two years. You've been a non-drinker longer than most habits take to form. | Share my story |
| Day 1095 | Three years | Three years. Thank you for staying with us. Someone on Day 1 needs to hear from you. | Share my story |
| Day 1825 | Five years | Five years. Look back at your Day 0 words: "[importance reason]". | Your Day 0 words |
| Total 100 | 100 days in total | 100 free days in total. Every one of them counts. | Progress tab |
| Total 365 | A year of free days | 365 free days in total. A full year, in your own steps. | Progress tab |

Dev note: the Badges screen line reads "[earned] of 22 earned". "Each year after 5" shows on the milestone screen and push only, with no extra badge.

# Emergency screen

Screen type: Emergency (red header, white background, large text)

## Entry point: "I feel unwell"

**Where it is:** a button in the SOS screen, the Tools tab and Profile.

**Button label:** I feel unwell

**Screen text:** Are you shaking a lot, sweating a lot, confused, seeing or hearing things, walking unsteadily, seeing double, or being sick again and again?

**Buttons:**

- Yes: opens the Emergency screen
- No, I have a craving: opens the main craving script
- I'm having thoughts of hurting myself: opens the crisis card

## Crisis card

Screen type: Emergency (calm colours, large text). Opens from the "I feel unwell" screen, the mood card and the suicide question (screen 0.3b), Slip 2c, the Day 28 check, 6.3e, the coach chat word list and the "When to see a doctor" card.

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

**Dev note:** opening this card alerts the lead counsellor only if the user has agreed to coach support in Profile. The card itself never sends a message without the user tapping a button. This copy matches the crisis card in exercises.md word for word.

## Emergency screen copy

**Title:** Get help now

**Lead line:** If you have any of these signs, call [local emergency number] now.

**Danger signs:**

- A fit (seizure): shaking you have no control over, or passing out.
- Seeing, hearing or feeling things no one else does.
- Severe shaking of your hands or body.
- Confusion: not knowing where you are, what day it is, or who people are.
- Walking unsteadily, seeing double, or eyes moving strangely.
- Being sick again and again, so water won't stay down.
- Chest pain.
- A high temperature, with a racing heart or heavy sweating.

**Big button:** Call [local emergency number] now

**Second button:** Call my emergency contact ([contact name])

**If no contact is saved, the second button reads:** Add an emergency contact

**What to tell them (shown under the buttons):** Tell them: "I stopped drinking alcohol on [date of last drink]." Then tell them which signs above you have.

**If there is no last-drink date:** Tell them when you last had a drink. Then tell them which signs above you have.

**While you wait:**

- Do not stay alone. Ask someone to stay with you.
- Do not drive.
- Sit or lie down somewhere safe.
- Open the front door if you are able, or tell someone where you are.

**If someone else is having a fit:**

- Move hard or sharp things away from them. Put something soft under their head.
- Do not hold them down. Do not put anything in their mouth.
- When the shaking stops, gently roll them onto their side.
- Stay with them until help arrives. [NHS]

**Why this matters (small text at the bottom):** If you drank a lot and stop all at once, your body reacts. These signs most often start in the first 3 days after the last drink. Some start within hours [NICE CG100] [ASAM 2020]. They need a doctor straight away. Getting help fast keeps you safe.

## Not an emergency, but unwell

**Heading:** Feeling unwell, but none of the signs above?

**Text:** Mild shakes, sweating, feeling sick, feeling anxious or poor sleep are common after stopping [NHS]. Call your doctor or a helpline today. Tell them you stopped drinking. If you're sick more than twice, or a sign above starts, call [local emergency number].

**Buttons:** Call a helpline / Find a doctor

**Footer (every emergency screen):** LastSip does not replace a doctor.

# Facts to check before launch

For the medical advisor. Every line below appears with a source tag. Each needs a link to the exact page before launch.

1. Standard drink: about 10 grams of alcohol in a 250 ml beer, a 100 ml glass of wine or a 30 ml shot, and the pour sizes on the drink picture (screen 0.2 drink picture) [WHO]. Pour sizes per launch country `[advisor]`.
2. AUDIT-C questions and score bands 0 to 2, 3 to 7, 8 to 12, using the cut-off of 3 for everyone, and 3 for women and 4 for men on 0.2r (screens 0.2 and 0.2r) [Bush 1998] [Bradley 2007].
3. Stopping all at once is not safe for dependent drinkers: fits, DTs, and without treatment death for some (screen 0.4b) [NHS] [NICE CG100].
4. Alcohol changes the chemical messengers in the brain, and the brain pushes back (Day 1 video, scene 6) [NIAAA].
5. Alcohol is an addictive substance (Day 1 video, scene 9) [WHO 2024].
5a. After drinking, many people feel low or worried the next day (Day 1 video, scene 7, Day 2 video, scene 4) [NHS].
6. Alcohol calms for an hour or two, then many people feel more on edge the next day (Day 2 quiz and video) [NHS].
7. Alcohol helps you drop off faster, then wakes you later in the night and cuts dream sleep (Day 2 quiz and video) [NIAAA].
8. No amount of alcohol is safe for health, and the old heart-benefit studies had flaws (Day 2 quiz) [WHO 2023].
9. Alcohol raises blood pressure (Day 2 and Day 3 videos) [NHS].
10. At least 7 types of cancer: mouth, throat, voice box, food pipe, liver, bowel, breast (Day 2 and Day 3 videos) [WHO 2023].
11. Alcohol reaches every organ through the blood within minutes (Day 3 video, scene 2) [NIAAA].
12. Heavy drinking shrinks parts of the brain and hurts memory, focus and mood (Day 3 video, scene 3) [NIAAA].
13. After stopping, parts of the brain regain some of their size, and memory and focus get better over months (Day 3 video, scene 3) [NIAAA].
14. Liver disease stages: fatty liver, alcohol-related hepatitis, then scarring called cirrhosis (Day 3 video, scene 4) [NHS].
14a. The liver starts to repair within weeks of the last drink (Day 3 video, scene 1) [NHS].
15. Fatty liver often goes back to normal within weeks of stopping (Day 3 video, scene 6) [NHS].
16. With scarring, stopping drinking prevents more damage and helps people live longer (Day 3 video, scene 6) [NHS].
17. Heavy drinking makes the heart beat out of rhythm, and this raises the risk of stroke (Day 3 video, scene 7) [NHS].
18. Blood pressure often falls after cutting down or stopping (Day 3 video, scene 8) [NHS].
19. Alcohol is in IARC Group 1. The proof it causes cancer is as strong as the proof for tobacco. The group shows strength of proof, not size of risk (Day 3 video, scene 6) [IARC].
20. The more you drink, the higher the cancer risk (Day 3 video) [WHO 2023].
20a. In Europe, about half of alcohol-caused cancers come from light or moderate drinking (Day 3 video, scene 7, and fact card 1) [WHO 2023].
20b. Breast cancer risk goes up even at about one drink a day (Day 3 video, scene 7) [NCI].
21. Risk of some cancers, including mouth and food pipe cancer, falls over the years after stopping (Day 3 video, scene 7, and timeline 5-year card) [IARC 2024].
22. Cut from the Day 3 video. Keep only if a fact card still uses it.
23. In Europe, about half of alcohol-caused cancers come from light or moderate drinking (Day 3, fact card 1, and Day 2 Myth 6) [WHO 2023].
24. Healing: first nights often rough, sleep settles within a few weeks, mood lifts within a month for many, long-term risks fall over years (Day 3 video, scene 8, and fact cards 2 to 5) [NIAAA] [Brower 2001] [NICE CG115] [Brown and Schuckit 1988] [WHO 2023].
24a. A pregnancy fact: no amount of alcohol is known to be safe in pregnancy (Day 3 video, scene 7 pregnancy variant) [NHS] [CDC].
25. Day 6 video, scene 4 says nothing about how long a craving lasts. No time claim to check.
25a. Danger signs after stopping include unsteady walking, double vision, being sick again and again, chest pain and a high temperature with a racing heart. They most often start in the first 3 days, and some start within hours. Watch for a full week (Day 6 video, scene 11, screen 7.7, Emergency screen, 0.4d) [NICE CG100] [ASAM 2020].
25b. For many daily drinkers, the good feeling from a drink is a low feeling going away, a low feeling the last drink helped make (Day 7 video, scene 6, and 6.0 card 2) [NIAAA].
26. Sleep is deeper and more restful after a few weeks without alcohol (screen 6.3) [NIAAA].
27. Sleep habits: same wake time, no screens 1 hour before bed, no caffeine after 2 pm, get up after 20 minutes awake (screen 6.3) [NHS].
28. Removed: the 7.0 medicine reply no longer makes this claim.
29. Mild withdrawal signs (shakes, sweats, fast heartbeat, bad sleep) are common in the first days (screen 7.7, Emergency screen) [NHS].
30. Danger signs most often start in the first 3 days after the last drink, some within hours (screen 7.7, Emergency screen) [NICE CG100] [ASAM 2020].
31. Withdrawal signs are often worst in the first 3 days, then ease for most people, and danger signs still need watching all week (timeline, 3-day card) [NHS].
32. Body healing timeline: all 12 cards (After Day 7, Body healing timeline) [NHS] [NIAAA] [WHO 2023] [IARC 2024].
33. After several days of heavy drinking, stopping again is not always safe (Slip flow, screen 2) [NICE CG100].
33a. After days of heavy drinking, stopping again might not be safe (Sam's slip video, scene 8) [NHS].
34. Fit first aid steps (Emergency screen) [NHS].
35. Lots of people slip on the way to stopping for good (Script 5, Version C, Slip 1, Slip 2c) [NIAAA].
36. PHQ-2 and GAD-2 questions, scoring and the cut-off of 3 (screen 0.3b, Day 28 check) [Kroenke 2003] [Kroenke 2007].
37. Low mood has good treatments, and help does not have to wait until drinking stops (screen 0.3b) [NHS].
38. Alcohol makes thoughts of self-harm stronger and acting on them more likely (crisis card) [NICE NG225] [WHO 2014].
39. Using other drugs as well as alcohol makes stopping riskier (screen 0.4b, Question 9 line) [NIDA].
40. Sleep usually gets better within a few weeks of stopping (screen 6.3, 3-night message) [NIAAA].
41. Poor sleep after stopping has good treatments, and most don't need sleeping pills (screen 6.3, 2-week message) [AASM 2017].
42. Stopping all at once is hard on the body and the baby for pregnant women who drink a lot (screen 0.4b, pregnancy line) [NICE CG115].
43. Pregnant women who are not dependent are safe to stop drinking at once, and are advised not to drink at all (screen 0.4b, `pregnant_stop_now`) [NHS].
44. Pregnant women who are dependent need medical help to stop (screen 0.4b, `pregnant_dependent`) [NICE CG115].
45. No amount of alcohol is risk-free for health. At AUDIT-C 3 or more, alcohol raises the risk of high blood pressure, liver disease and at least 7 cancers (screens 0.2r, 0.6e) [WHO 2023].
46. About half of men and about 2 in 3 women in the world did not drink alcohol in the past year (screen 0.2r) [WHO 2024].
47. Regular drinkers who stopped for one month saw blood pressure go down and lost a little weight (screens 0.2r, 0.6e, 3.2 card 3) [Mehta 2018].
48. US drinking norms percentile table and the 14 g US drink (screen 0.6r, flag off) [ARG 2020] [NIAAA] `[advisor]`.
49. Alcohol raises blood pressure and harms the liver, often with no signs for years. 140/90 and 180/120 lines (screens 0.6e, Day 28 body numbers) [NHS] `[advisor]`.
50. Alcohol with sleeping, calming or opioid medicines slows breathing (screen 0.4b Body B) [NIAAA].
51. Worry and drinking feed each other. Alcohol calms worry for a short while, then the worry comes back, often stronger (mood card) [NIAAA].
52. Mood and worry ease for many people in the first 3 to 4 weeks without alcohol, and NICE advises a re-check then (mood card, Day 28 check) [NICE CG115] `[advisor]`.
53. Low mood and worry ease within about 4 weeks for most people. Sleep often stays broken for 2 to 4 weeks (6.3e) [Brown and Schuckit 1988] [NIAAA] [Brower 2001] `[advisor]`.
54. Medicines help people stay stopped: naltrexone, acamprosate, nalmefene, disulfiram (6.3f) [NICE CG115] [Jonas 2014] `[advisor]`.
55. Big drinking sessions raise the risk of a fit in epilepsy (0.4c) `[advisor]`.
56. Breastfeeding: wait 2 to 3 hours for each drink before a feed (Baby flags, 0.7) [NHS] `[advisor]`.
57. "I don't" refusals help people stick to their goal (5.2) [Patrick and Hagtvedt 2012].
58. Social pressure is one of the most common reasons people start drinking again (5.3, 7.1a) [Marlatt and Gordon 1985].
59. 10 or more drinks in one go raises the risk of accidents, blackouts and alcohol poisoning (D.5b) [CDC].
60. In one study, people who took a month off alcohol were drinking less six months later (7.4a) [de Visser 2016] `[advisor]` (gate on the second sentence).
61. About 1 in 3 people who stopped drinking or using drugs had drinking dreams (M7) [Kelly and Greene 2018] `[advisor]`.
62. Helping others in recovery is linked with staying stopped longer (M10) [Pagano 2004] `[advisor]`.
63. Two weeks: liver test numbers often start to get better (timeline 2-week card) [NHS] `[advisor]`.


## Play release-only service availability (owner review before launch)

Coach support

Live coach chat and call booking are not available in this version. No message is sent and no call is scheduled. If you need urgent help, contact local emergency services.

Urgent help
