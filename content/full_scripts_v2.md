# LastSip: full scripts

LastSip is a 7-day quit-alcohol app. This is the final word-for-word copy (version 2) for the team to record and build from. It follows the scope-of-work doc "Quit alcohol in 7 days: scope of work" and fixes every point in the independent review.

## Notes for the team

- **Source tags.** Text in square brackets with a source name, like [WHO 2024], is for the medical advisor. Do not read it aloud. On fact cards, turn it into the source link.
- **Placeholders.** Text in square brackets without a source name is personal data the app fills in. The full list is in the "Craving scripts" section.
- **No spoken placeholders.** Recorded voice lines never contain personal data. Personal data appears in on-screen text only.
- **Voice speed.** About 130 spoken words per minute. "(pause 2s)" means 2 seconds of silence. Pauses are counted in the scene time.
- **Standard drink picture text (all countries):** One drink is a small glass of beer (250 ml). Or a small glass of wine (100 ml). Or one shot of spirits (30 ml). Each has about 10 grams of alcohol [WHO].
- **Sharing.** Above every share button, show: "This card goes to whoever you share it with. Your name and drinking stay private." Share cards carry no app name by default. A tick box under the card reads: "Add the LastSip name to this card." It is unticked every time. The owner has not decided on the footer yet, so this file uses the safer default: off, opt-in each time.
- **Private notifications.** In Profile, "Private notifications" is On by default. When On, the lock screen shows only the private text of each push (see "Push notifications"). The full text shows only when the user opens the alert in LastSip.
- **Sources.** Every health fact needs a source: WHO (including IARC), NHS, NICE, NIH (including NIAAA and NIDA), CDC, a national clinical guideline (ASAM, AASM, SAMHSA), or a peer-reviewed study or standard clinical textbook.
- **Pregnancy flag.** Users who answer "Yes" to safety Question 7 have the pregnancy flag. See "Pregnancy flag" under screen 0.4b for every rule.
- **Medical sign-off.** Every line marked with a source tag needs the medical advisor's check before launch. A list of facts to check is at the end of this file.
- **Day opening rule.** The next day opens 12 hours after the last day is done.

# Day 0

Goal: welcome the user, learn about their drinking, and keep them safe.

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

You want to stop drinking. That takes courage.

Here is how this works. You do one short lesson a day for 7 days. Each lesson takes 20 to 30 minutes.

You do not have to stop today. You do not have to change your drinking before Day 7. No need to drink more, either. Keep it as it is.

Each day, we look at one thing people believe about alcohol. Then we check if it is true.

On Day 7, you have one last drink. After that, you are a non-drinker.

If you're pregnant or trying to get pregnant, we'll ask about it in a moment and help you plan the safest way to stop.

First, a few quick questions to keep you safe.

**Small print:** LastSip does not replace a doctor.

**Button:** Let's start

## 0.2 Your drinking

Screen type: Quiz (one question per screen)

**Intro text:** Three quick questions. Doctors all over the world use them [WHO AUDIT]. There are no wrong answers. Be honest. Only you see this.

**Question 1:** How often do you have a drink with alcohol in it?

- Never
- Once a month or less
- 2 to 4 times a month
- 2 to 3 times a week
- 4 or more times a week

**Reply if "Never":** "It looks like you don't drink right now. That's great. LastSip is for people who want to stop. Tap below if you want to help someone else."

**Button after "Never":** Share LastSip

**Question 2:** On a day when you drink, how many drinks do you have?

Helper text: Tap the picture to see what counts as one drink.

Picture text: One drink is a small glass of beer (250 ml). Or a small glass of wine (100 ml). Or one shot of spirits (30 ml). Each has about 10 grams of alcohol [WHO].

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

**Reply after question 3** (no right or wrong answers here, the reply depends on the AUDIT-C score):

- Score 0 to 2: "Thank you. You drink less than many people who use LastSip. Stopping now keeps it that way. Let's go on."
- Score 3 to 7: "Thank you for being honest. Your drinking is at a level that harms health over time [WHO AUDIT]. The good news: you are here, and you are doing something about it."
- Score 8 to 12: "Thank you for being honest. That is not easy. Your answers show heavy drinking. This is not a judgement. It tells us your body has got used to alcohol. The next questions matter for your safety." (This score sends the user to screen 0.4b.)

Score bands: 0 to 2, 3 to 7, 8 to 12. These use the lower (women's) AUDIT-C cut-off of 3 for everyone, because the app does not ask sex. Medical advisor signs off.

**Button:** Next

## 0.3 Safety check

Screen type: Quiz (yes or no, one question per screen)

**Intro text:** Now 9 yes or no questions. They keep you safe. For some people, stopping alcohol all at once is dangerous. We need to know if you are one of them. Please answer honestly.

**Question 1:** Do you drink every day?

**Question 2:** Do you ever drink in the morning to feel normal or to steady your nerves?

**Question 3:** When you go without a drink, do your hands shake, or do you sweat a lot?

**Question 4:** Is it hard for you to sleep without a drink?

**Question 5:** Have you ever had a fit (seizure) when you stopped drinking? Or seen or heard things that were not there?

**Question 6:** Do you have liver problems, heart problems, or a mental health condition?

**Question 7:** Are you pregnant, or trying to get pregnant?

**Question 8:** Do you take medicine for sleep, anxiety or strong pain?

**Question 9:** Do you use any other drugs, like cannabis, cocaine, speed, heroin, or painkillers or sleeping pills not prescribed to you?

**Answer options (every question):** Yes / No

**Reply after "Yes":** "Thank you for telling us. This helps us keep you safe."

**Reply after "No":** "Thanks. Next question."

**Button after question 9:** Next

## 0.3b Your mood

Screen type: Quiz (one question per screen)

**Intro text:** Two quick questions about your mood. Think about the last 2 weeks.

**Question 1:** In the last 2 weeks, how often have you had little interest or joy in doing things?

**Question 2:** In the last 2 weeks, how often have you felt down, sad or hopeless?

**Answer options (both questions):** Not at all / On some days / On more than half the days / Nearly every day

**Link under every question:** Thoughts of hurting yourself? Get support now (opens the crisis card, see Emergency screen)

**Button after question 2:** See my result

Dev note: these are the two PHQ-2 questions [Kroenke 2003]. Score each answer 0, 1, 2 or 3 in the order shown. A total of 3 or more shows the mood card below. A lower total goes straight to 0.4a or 0.4b. The mood score does not change the 0.4a or 0.4b routing.

### Mood card (total of 3 or more)

Screen type: Read card

**Title:** Let's look after your mood too

**Body:**

Thank you for answering. Your answers show your mood has been low for a while.

That is common when drinking is part of life. It is not your fault, and it is not a weakness.

Please talk to a doctor about your mood. Low mood has good treatments. You don't have to wait until you stop drinking to get help.

Keep going with LastSip as well. The two go well together.

**Red box at the bottom:** Thoughts of hurting yourself? Please talk to someone today.

**Button in the red box:** Get support now (opens the crisis card)

**Buttons:** Find a clinic near me / Continue

## 0.4a Safe to continue

Shown when all 9 safety answers are "No" AND the AUDIT-C score is 7 or less AND the Question 2 answer (screen 0.2) is not "10 or more".

Screen type: Read card

**Title:** Good news

**Body:**

Your answers show you are able to follow this program at home.

Do one lesson a day. After Day 7, watch for danger signs for one week. We show you what they are.

If you ever feel unwell, tap the red SOS button on the Home screen. Then tap "I feel unwell".

**Button:** Continue

## 0.4b See a doctor first

Shown when any safety answer is "Yes", OR the AUDIT-C score is 8 or more, OR the Question 2 answer (screen 0.2) is "10 or more".

Screen type: Read card with 3 buttons

**Title:** Please see a doctor first

**Top line for `pregnant_stop_now`:** You're pregnant, so the safest choice is to stop drinking now. Your answers don't show your body has got used to alcohol, so it is safe for you to stop today. Please tell your doctor or midwife this week that you have been drinking.

**Top line for `pregnant_dependent`:** You're pregnant, so the goal is to stop drinking soon, with help. Stopping all at once is also hard on your body and your baby if you drink a lot. Please see a doctor or midwife in the next day or two. They help you stop safely.

**Extra line at the top when Question 8 is "Yes":** If you take medicine for sleep, anxiety or strong pain, ask your doctor how alcohol and stopping affect it.

**Extra line at the top when Question 9 is "Yes":** Using other drugs as well as alcohol makes stopping riskier. Tell your doctor about every drug you use, so they plan a safe way to stop.

**Body, when the route came from safety Questions 1 to 5, an AUDIT-C score of 8 or more, or "10 or more" drinks a day:**

Your body has got used to alcohol. That is not your fault. It happens when someone drinks often.

For you, stopping all at once is dangerous. It causes shaking and fits (seizures). In rare cases, it kills [NHS].

A doctor helps you stop safely. They give you medicine and check on you. This is called a detox. It is common, and doctors do it every day.

**Body for `pregnant_stop_now` (replaces the body below):** It is safe for you to stop today. Your doctor or midwife checks on you and your baby and gives you support. That is not your fault. It happens to many people.

**Body, for all other routes (safety Questions 6 to 9 only):**

Your answers show you need a doctor's help to plan stopping. That is not your fault. Some health problems, pregnancy, and some medicines or drugs change how stopping affects your body. A doctor checks what is safe for you.

**Then, for every route:**

Here is your plan:

1. Do Days 1 to 6 now. Do not stop suddenly before you see a doctor.
   - For `pregnant_stop_now` (replaces the second sentence): "Stop drinking now. Keep doing one lesson a day. The lessons help you stay stopped."
   - For `pregnant_dependent` (replaces the second sentence): "Don't stop suddenly on your own. Please see a doctor or midwife in the next day or two. They help you stop safely and soon."
2. See a doctor before Day 7. Tell them you plan to stop drinking.
3. Plan your Day 7 with your doctor. Follow their plan, not ours, if the two are different. If your doctor gives you medicine to help you stop, do not have the Day 7 drink. Do Day 7 without it.

Day 7 stays closed until you tell us you have seen a doctor and have a plan.

**Buttons:**

- Find a clinic near me
- I have seen a doctor
- Remind me later

**After "Find a clinic near me":** Opens the clinic and helpline list for the user's country (see "Profile tab"). Top line: "Here are places near you that help people stop drinking safely. Many helplines are free to call."

**After "I have seen a doctor":** Confirm screen.

- Text: "Great. Did your doctor give you a plan for stopping?"
- Buttons: "Yes, I have a plan" / "No, not yet"
- After "Yes, I have a plan": "Good. Follow your doctor's plan. Day 7 opens for you when you reach it."
- After "No, not yet": "Please ask your doctor for a plan before Day 7. Day 7 stays closed until you have one. Tap 'I have a plan' when you do."
- Buttons after "No, not yet": I have a plan / Find a clinic near me

**After "Remind me later":** "No problem. We'll remind you in 3 days. Days 1 to 6 stay open for you." (Push text: see "Doctor reminder" under Push notifications.) For `pregnant_dependent`, it says "No problem. We'll remind you tomorrow. Days 1 to 6 stay open for you."

### Pregnancy flag (safety Question 7 = "Yes")

The flag has two parts. `pregnant_stop_now` = pregnant AND none of the dependence routes. `pregnant_dependent` = pregnant AND any dependence route. Dependence routes are safety Questions 1 to 5, an AUDIT-C score of 8 or more, "10 or more" drinks a day, or D.5.

1. The 0.4b top line is the matching pregnancy top line above.
2. Every "keep drinking as normal", "keep drinking as you do now", "carry on as you normally would", "have your drink", "no need to stop yet" and "do not stop suddenly" line is replaced by the pregnancy line. For `pregnant_stop_now`: "You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife." For `pregnant_dependent`: "You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two." This covers screen 1.1 scene 2, screen 1.3 card 2 and the exercise lines in exercises.md.
3. Screen 1.1 scene 2 plays the variant voice-over: "Welcome to Day 1. Today, your only job is to watch, and to be honest with yourself."
4. Day 7 always uses the no-drink version of 7.1 and 7.3. "Do it with a drink" never shows for either flag.
5. Day 7 lock. For `pregnant_dependent`, Day 7 stays closed until "I have seen a doctor" and "Yes, I have a plan". For `pregnant_stop_now`, Day 7 opens after "I have seen a doctor". The "Yes, I have a plan" step is not needed, because she has already stopped.
6. The Day 6 task-card item "One drink only bought for Day 7" is hidden, and the 6.5 message uses the no-drink line: "Tomorrow, you do Day 7 with your reasons, not a glass. Don't buy a drink."

## 0.5 Your why

Screen type: Write-in

**Title:** Your why

**Question:** Why do you want to stop drinking? Write 1 to 3 reasons.

**Helper text:** Use your own words. Short is fine. Examples: my kids, my health, my money, my sleep, my job.

**Text boxes:** Reason 1 / Reason 2 (optional) / Reason 3 (optional)

**Below the boxes:** We show you these reasons again on Day 7, and when cravings hit. Write them the way you would say them to a friend.

**Button:** Save my reasons

**Reply after saving:** "Saved. These are your reasons. Keep them close."

## 0.6 Your numbers

Screen type: Form

**Title:** Your numbers

**Intro text:** Five numbers help us count your money and send help at the right time. Your best guess is fine.

**Field 1 label:** How many drinks do you have in a normal week?

Helper: Count each glass, bottle or shot as one.

**Field 2 label:** How much does one drink cost you?

Helper: Use your local money. If it changes, put the usual price.

**Field 3 label:** What time do you usually start drinking?

Helper: We send you a short message one hour before this time, from Day 8 onwards.

**Field 4 label:** What time do you usually wake up?

Helper: We send your morning script at this time, from Day 8.

**Field 5 label:** What time do you usually go to bed?

Helper: We send your night script 30 minutes before this time.

**Button:** Save

**Reply after saving:** "All set. One last step."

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

**Message:** Setup done. Day 1 opens in 12 hours. Until then, there is nothing to change. Go easy on yourself.

**Button:** Close

# Day 1

Goal: the user sees their own drinking pattern. No judging.

## 1.1 Video: The trap

Screen type: Video exercise

**Title:** The trap
**Time label:** 3 min
**Button:** Done

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A small cartoon mouse walks toward a piece of cheese. The cheese sits on a wooden trap, but the trap is drawn in soft colours so it looks friendly. | (none) | Nobody sets out to get hooked. Nobody wakes up and says, "Today I will start a habit that costs me my sleep and my money." That is not how traps work. A trap never looks like a trap. It looks like a treat. | 21 |
| 2 | Title card. Warm background. | Day 1: The trap | Welcome to Day 1. Today, you keep drinking as normal. There is nothing to give up yet. Your only job is to watch, and to be honest with yourself. | 14 |
| 3 | Young adults at a party, laughing, holding drinks. One person makes a small face at the taste, then smiles at friends. | Where it starts | Think back to your first drinks. Most people did not love the taste. They drank because friends did. Because it felt grown up. Because it was part of the fun. Alcohol came wrapped in good moments. | 18 |
| 4 | Same person, older, comes home from work, drops a bag, opens a beer. A clock on the wall moves forward. Months flip on a calendar. | After work = a drink | Then life got busier. A drink after work felt like a reward. It took the edge off. So you had one. Then another. Over months and years, your brain learned a rule. Tired, stressed or bored? Drink. | 18 |
| 5 | Simple drawing of a brain with a see-saw inside. A drink pushes one side up. The see-saw slowly tips back the other way. | Your brain fights back | Here is what goes on inside. Alcohol changes the chemical messengers in your brain [NIAAA]. Your brain pushes back to stay balanced. So when the alcohol wears off, you feel a dip. A little restless. A little empty. Not quite right. | 20 |
| 6 | The person sits on the edge of the bed at 3 am, tired, rubbing their eyes. A thought bubble shows a glass. | Drinking to feel normal | And what fixes that empty feeling fastest? Another drink. So the drink seems to help. But it only fixes the dip that the last drink made. That is the trap. Over time, you stop drinking to feel good. You drink to feel normal. | 21 |
| 7 | The mouse sits beside the cheese. A speech bubble over the trap reads "You love this." The mouse looks unsure. | The trap tells a story | The trap also tells you a story. It says you drink because you like it. Because you choose it. Because life would be dull without it. You believe the story because the trap wrote it. Over the next 6 days, we check each part of that story, one at a time. | 25 |
| 8 | A crowd of different people: young, old, office workers, parents, a nurse, a builder. Calm colours. No one looks sad or bad. | You are not alone | None of this means you are weak. Alcohol is a drug that people get hooked on [WHO 2024]. Millions of smart, strong people are caught in this same trap. Getting caught says nothing bad about you. It says the trap works. | 19 |
| 9 | A door in a dark wall opens. Light pours through. The person stands up and looks at it. | There is a way out | Here is the good news. Every trap has a way out. You do not need huge willpower to walk through a door. You need to see the door clearly. That is what this week is for. Do one lesson a day. On Day 7, you walk out. | 23 |
| 10 | The door stays open. The words "Next: My triggers" fade in. | Next: My triggers | Next, let's look at when the trap catches you. Tap Done to keep going. | 7 |

Total: about 186 seconds (3 min 6 s).

Pregnancy flag: scene 2 uses the variant voice-over "Welcome to Day 1. Today, your only job is to watch, and to be honest with yourself." The on-screen text adds the pregnancy line for the user's flag (`pregnant_stop_now` or `pregnant_dependent`, see "Pregnancy flag").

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

**Card 2 body for users with the pregnancy flag:**

First line for `pregnant_stop_now`: You're pregnant, so please don't drink. If you find it hard, tell your doctor or midwife.

First line for `pregnant_dependent`: You're pregnant, so follow your doctor's or midwife's plan for stopping. If you haven't seen them yet, please go in the next day or two.

Before you reach for a drink, stop for a few seconds. Notice the craving. Ask yourself: "What is this feeling?"

Is it stress? Tiredness? Boredom? Hunger?

Give it a name. That is all.

**Button:** Got it

## 1.4 Day 1 complete

Screen type: Day complete

**Badge:** Day 1: I see the trap

**Message:** Day 1 done. You saw the trap for what it is. That is where every way out starts. Day 2 opens in 12 hours. Tomorrow: five things people believe about alcohol. Are they true?

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 1 of something good.

# Day 2

Goal: break the beliefs that keep people drinking.

## 2.1 Quiz: True or false?

Screen type: Quiz (one myth per screen)

**Intro text:** Here are 5 things people often believe about alcohol. For each one, tap True or False. There is no score. This is about the facts, not about being right.

**Answer options (every question):** True / False

### Myth 1: "Alcohol helps me relax."

**Answer:** False

**Reply if user taps False:** "Right. Alcohol calms you for a short while. But as it wears off, your brain swings the other way. Many people feel more anxious the next day [NHS]."

**Reply if user taps True:** "Most people think so, and it does feel true in the moment. But the calm is short. As alcohol wears off, your brain swings the other way. Many people feel more anxious the next day [NHS]."

### Myth 2: "Alcohol helps me sleep."

**Answer:** False

**Reply if user taps False:** "Right. Alcohol helps you drop off faster. But it breaks up your sleep later in the night and cuts the deep, dreaming sleep your brain needs [NIAAA]. So you wake up tired."

**Reply if user taps True:** "It feels that way, because you fall asleep faster. But alcohol breaks up your sleep later in the night and cuts the deep, dreaming sleep your brain needs [NIAAA]. That is why you wake up tired."

### Myth 3: "Alcohol makes me fun."

**Answer:** False

**Reply if user taps False:** "Right. You were fun before you ever had a drink. Alcohol lowers your guard. It does not give you new jokes or a new personality."

**Reply if user taps True:** "Lots of people feel this way. But the fun part is you. Alcohol only lowers your guard. Your humour, your stories and your warmth were there all along, and they stay when the alcohol goes."

### Myth 4: "A drink a day is good for my heart."

**Answer:** False

**Reply if user taps False:** "Right. Some old studies said this, but they had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023]."

**Reply if user taps True:** "You are not alone. This idea was in the news for years. But the old studies had flaws. The World Health Organization now says no amount of alcohol is safe for health [WHO 2023]."

### Myth 5: "I'm in control. I'll stop whenever I want."

**Answer line on screen:** No right answer here. You test this one on Day 7.

**Reply (same for True and False):** "Let's find out. On Day 7, you stop. This time, you'll know the truth about the trap."

**Closing card after the quiz:** "Well done. Each of these beliefs kept the trap shut. Now you know the facts. Next, a short video."

**Button:** Watch the video

## 2.2 Video: What alcohol gives you

Screen type: Video exercise

**Title:** What alcohol gives you
**Time label:** 3 min
**Button:** Done

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | An old brass balance scale on a plain background. The left pan says "Gives". The right pan says "Takes". Both pans are empty and level. | Gives / Takes | Welcome to Day 2. Today, let's be fair to alcohol. We won't pretend it gives you nothing. We'll put everything on a scale. What it gives on one side. What it takes on the other. Then we look at which side is heavier. | 21 |
| 2 | A small white feather floats down onto the "Gives" pan. The label "A short buzz" appears beside it. | A short buzz | So, what does alcohol give you? First, a buzz. A warm, loose feeling. It lasts a short while, and then it fades. | 11 |
| 3 | A second feather lands on "Gives". Label: "A few minutes of calm". A small storm cloud above a head goes grey, then comes back darker. | A few minutes of calm | Second, a few minutes of calm. The worries go quiet. But they don't go away. They wait. And as you saw in the quiz, they often come back louder the next day [NHS]. | 16 |
| 4 | A third feather lands on "Gives". Label: "A pause". Small pictures show a person ending the workday, then friends at a table. Then the drinks in their hands turn into tea, sparkling water and juice. Everyone still smiles. | A pause | Third, a pause. A signal that work is over. A habit you share with friends. These moments matter. But look closely. The pause, the friends, the end of the day. None of them need alcohol. A cup of tea, a walk or a sparkling water does the same job. | 24 |
| 5 | Coins and notes fall onto the "Takes" pan with a heavy clunk. The scale tips. | Your money | Now the other side. First, money. Drink by drink, it adds up to a lot. On Day 4, you'll see your own number. Most people are surprised. | 13 |
| 6 | A pillow and a crescent moon fall onto "Takes". The scale tips further. | Your sleep | Next, sleep. Alcohol makes you drowsy, but it breaks up your sleep later in the night [NIAAA]. You wake up tired, even after 8 hours in bed. | 13 |
| 7 | A simple red heart and a liver shape fall onto "Takes". | Your health | Then, your health. Alcohol raises your blood pressure [NHS]. It harms your liver. It causes at least 7 types of cancer [WHO 2023]. Tomorrow, we look at this more closely, along with the good news about healing. | 18 |
| 8 | A sun and a clock fall onto "Takes". Behind the scale, a window shows a grey, foggy morning. | Your time and your mornings | Then, your time and your mornings. The hours spent drinking. The slow, foggy mornings after. The plans you cancelled because you felt rough. | 12 |
| 9 | A framed family photo is set gently onto "Takes". The scale is now almost on the floor. | The people you love | And last, the people you love. Not always in big ways. Sometimes it's a promise you forgot. A bedtime story you skipped. A talk you were too tired for. | 14 |
| 10 | The scale crashes down on the "Takes" side. The three feathers float up into the air and drift away. | A bad deal | Now look at the scale. Three feathers on one side. A pile of heavy things on the other. Alcohol is not a friend. It's a bad deal. And you have been paying for it for a long time. | 19 |
| 11 | The person from Day 1 stands beside the scale, calm, looking at it. They nod and step back. | What am I getting? What am I paying? | You don't have to do anything with this yet. But next time you pour a drink, picture this scale. Ask yourself: what am I getting, and what am I paying? Tap Done when you are ready. | 18 |

Total: about 179 seconds (2 min 59 s).

## 2.3 Day 2 complete

Screen type: Day complete

**Badge:** Day 2: I know the truth

**Message:** Day 2 done. Five beliefs checked. One bad deal seen clearly. You now know more about alcohol than most people. Day 3 opens in 12 hours. Tomorrow: what happens inside your body, and how it heals.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 2. Learning fast.

# Day 3

Goal: show the real damage, then show the body heals. Facts, not horror.

## 3.1 Video: Inside your body

Screen type: Video exercise (animated)

**Title:** Inside your body
**Time label:** 5 min
**Button:** Done

Art direction: clean, friendly, medical-style drawings. No blood, no gore, no shock images. Damaged organs are drawn as dull grey or swollen. Healing is shown as warm colour and soft glow returning.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A soft blue outline of a human body turns slowly. | Day 3: Inside your body | Welcome to Day 3. Today, we look inside your body. We'll be honest about what alcohol does. But this is not a horror film. For every part of the body, we'll also show you what heals when you stop. All you do today is watch. | 22 |
| 2 | A glass tips. A golden line flows from the mouth to the stomach, then into the blood, then spreads out to every organ like a map of rivers. | Alcohol reaches every organ | When you drink, alcohol goes from your stomach into your blood. Your blood carries it to every part of your body within minutes [NIAAA]. That's why a drink touches every organ, not only your liver. | 17 |
| 3 | Close-up of the brain. Tiny sparks jump between brain cells. The sparks slow down. Then the brain is shown a little smaller, with a dull colour. | Your brain | Let's start with the brain. Alcohol slows down the messages between brain cells. That's why speech slurs and balance goes. Over years, heavy drinking shrinks parts of the brain. It hurts memory, focus and mood [NIAAA]. | 18 |
| 4 | The brain glows warm. The sparks speed up again. The brain grows a little fuller. | Your brain heals | Now the good part. When people stop drinking, the brain starts to recover. Parts of the brain that shrank start to grow back, and memory and focus get better over months [NIAAA]. Your brain wants to heal. Give it the chance. | 20 |
| 5 | The liver, drawn in healthy red-brown. Small yellow fat drops appear. The liver swells. Then thin grey lines of scar tissue appear. | Your liver | Next, your liver. Your liver cleans your blood and breaks down alcohol. When you drink often, fat builds up in the liver. This is the first stage of alcohol-related liver disease. Keep drinking, and the liver swells. After many years, it scars. Bad scarring is called cirrhosis [NHS]. | 23 |
| 6 | The yellow fat drops shrink and fade. The liver colour turns healthy again. A small shield appears over the grey lines to show "no more damage". | Your liver heals | Here's the hopeful part. The liver is good at repairing itself. Fatty liver often goes back to normal within weeks of stopping [NHS]. Even when there is scarring, stopping drinking prevents more damage and helps people live longer [NHS]. | 19 |
| 7 | A heart beating. A blood pressure gauge rises into the red. The heartbeat line on a monitor becomes uneven. | Your heart | Now, your heart. Alcohol raises blood pressure [NHS]. Over time, high blood pressure strains your heart and blood vessels. Heavy drinking also makes the heart beat out of rhythm [NHS]. This puts you at risk of a stroke [NHS]. | 19 |
| 8 | The gauge drops back to green. The heartbeat line becomes steady and even. | Your heart heals | When you cut down or stop, blood pressure often falls [NHS]. Your heart gets a rest it has not had in years. | 11 |
| 9 | The body outline with 7 small spots lighting up in amber: mouth, throat, voice box, food pipe, liver, bowel, breast. A label "Known to cause cancer" appears next to a tobacco leaf and a glass. | At least 7 types of cancer | Here is a fact many people don't know. Alcohol causes cancer. Cancer experts at the World Health Organization put it in their highest risk group, the same group as tobacco [IARC]. Alcohol causes at least 7 types of cancer. These include cancers of the mouth, throat, voice box, food pipe, liver, bowel and breast [WHO 2023]. | 26 |
| 10 | A simple graph line rises with more glasses. Then the glasses disappear and the line slowly bends down over a calendar of years. | Less alcohol, lower risk | The more you drink, the higher the risk [WHO 2023]. So drinking less, or none at all, means a lower risk. For some cancers, like mouth and food pipe cancer, the risk falls over the years after people stop [IARC 2024]. | 19 |
| 11 | A globe turns. Small dots light up across every country. | 2.6 million deaths a year | Put it all together, and the numbers are big. Around the world, alcohol kills about 2.6 million people every year. That is nearly 1 in every 20 deaths [WHO 2024]. | 14 |
| 12 | The globe fades. The person from Day 1 sits quietly, breathing slowly. A soft circle grows and shrinks. | Breathe | That is a lot to take in. Take a slow breath. (pause 3s) You are not here to feel scared. You are here to get the facts. And the facts have a second half. | 19 |
| 13 | The body outline fills with warm light, part by part: sleep (moon), liver, mood (a smiling face), energy (a battery filling), mind (a lightbulb), heart. A timeline runs along the bottom: days, weeks, months, years. | Your body heals | When you stop, your body starts to heal. Within days, your sleep starts to settle. Within weeks, your liver begins to clear fat [NHS]. Within months, your mood lifts, your energy grows, and your mind gets sharper. Over years, your risk of liver disease, heart disease and some cancers keeps going down [WHO 2023]. | 25 |
| 14 | The person stands up, tall and calm, glowing softly. | In 4 days, you give your body a break | Your body has been working hard for you this whole time. Cleaning up. Repairing. Waiting. In 4 days, you give it the break it needs. Next, you'll see a timeline of what heals and when. Take a breath. Then tap Done. | 20 |

Total: about 272 seconds (4 min 32 s). Add a music intro and outro to reach about 5 minutes.

## 3.2 Fact cards: Your body after the last drink

Screen type: Fact card (5 cards, swipe)

**Intro line (top of first card):** Here is what gets better after your last drink. Everyone heals at their own pace.

| Card | Big text | One line | Source tag |
|---|---|---|---|
| 1 | First weeks | Your sleep starts to settle, and you are less dried out. | [NIAAA] [NHS] |
| 2 | First month | Fat in your liver starts to clear, and your blood pressure starts to fall. | [NHS] |
| 3 | First months | More energy, a brighter mood and a sharper memory. | [NIAAA] |
| 4 | Years | Lower risk of liver disease, heart disease and some cancers. | [WHO 2023] [IARC 2024] |
| 5 | Even light drinking | In Europe, about half of the cancers caused by alcohol come from light or moderate drinking. | [WHO 2023] |

**Button on last card:** Next

## 3.3 Write-in: What worries me most

Screen type: Write-in

**Title:** What worries me most

**Question:** Which health risk worries you the most? Why?

**Helper text:** There is no wrong answer. It might be your liver, your heart, your sleep, your mood, or something else.

**Text box placeholder:** Write it here...

**Button:** Save

**Reply after saving:** "Thank you. Here is the good news about that worry. Your body starts to fix it the day you stop. You are 4 days away."

## 3.4 Day 3 complete

Screen type: Day complete

**Badge:** Day 3: I choose my body

**Message:** Day 3 done. You looked at the hard facts and the hopeful ones. Your body is ready to heal. Day 4 opens in 12 hours. Tomorrow: your own numbers. Most people are surprised.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 3. Choosing my health.

# Day 4

Goal: show the user what alcohol costs them in real numbers.

## 4.1 Calculator: What alcohol costs you

Screen type: Calculator (uses the numbers from Day 0, screen 0.6)

**Title:** What alcohol costs you

**Intro text:** These numbers come from what you told us on Day 0. They are not here to make you feel bad. They show you what is about to come back to you.

**Line 1 (big number):** [money per year]
**Label:** spent on alcohol each year

**Line 2 (big number):** [money in 10 years]
**Label:** spent on alcohol in 10 years

**Small question under line 2:** How many mornings a month do you wake up feeling rough after drinking?
**Answer options:** 0 / 1 to 3 / 4 to 8 / 9 to 15 / More than 15

**Line 3 (big number):** [hours per year]
**Label:** hours a year spent drinking or hungover. That is about [days per year] full days.

**Example shown under the numbers (first-time help):** Example: 3 drinks a day at [example price] each adds up to [example total] a year.

**Reply under the numbers:** Take a moment with these numbers. From Day 7, this money stays in your pocket. LastSip counts every bit you save.

**Button:** Next

Dev notes:

- Money per year = drinks per week × cost per drink × 52.14.
- Example price = the local price of one beer in the user's country. Example total = example price × 3 × 365.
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
**Button:** Done

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Early morning. An alarm clock rings on a bedside table. A hand comes out from under the blanket, hits snooze, and pulls the blanket over a head. | (none) | Welcome to Day 4. Let's talk about mornings. (pause 1s) How many mornings has alcohol taken from you? Not the big, dramatic ones. The ordinary ones. The ones you slept through, or dragged yourself through. | 17 |
| 2 | The person in a grey kitchen, squinting at the light, holding a coffee, rubbing their head. | (none) | You know the feeling. Heavy head. Dry mouth. Short temper. The light hurts when you open the curtains. You tell yourself you'll feel better by lunch. Many people call this normal. It isn't. It's what alcohol leaves behind. | 19 |
| 3 | Three quick scenes, each seen through a foggy window: a child's football game with the parent half asleep on the side, an unused gym bag by the door, a sunrise over the sea with nobody there to see it. | Those mornings were the trap's | Think of what those mornings held. A game you watched half asleep. A run you skipped. A sunrise you never saw. Those mornings were not your fault. They were the trap's. | 15 |
| 4 | Calendar pages flip. Some days are grey. The grey days pile up into a tall stack. | (none) | Add them up over a year, and it's weeks. Over 10 years, it's months of your life spent feeling below your best. | 11 |
| 5 | The stack of grey pages slowly turns to colour, page by page. | They're not gone | Here is the good news. Those mornings are not gone for good. They're waiting for you. | 8 |
| 6 | The same person wakes before the alarm, stretches, opens the curtains. Sunlight. They smile. | Soon, every morning is yours | Picture waking up with a clear head. No guessing what you said last night. No checking your bank app with a sinking feeling. Getting up because you want to, not because you have to. | 17 |
| 7 | The person cheers at the child's game. Then jogs in the morning. Then watches a sunrise with a cup of tea. | (none) | Soon, every morning is yours again. The game. The run. The sunrise. And the people you love get the best of you, not what's left over. | 13 |
| 8 | The person looks out the window, calm. A soft circle pulses. | Think of one morning you want back | Before you go, think of one morning you want back. Hold it in your mind. (pause 3s) That morning is 3 days away. Hold that morning. Then tap Done. | 16 |

Total: about 116 seconds (1 min 56 s). Add a 5-second music tail to reach 2 minutes.

## 4.4 Day 4 complete

Screen type: Day complete

**Badge:** Day 4: My money, my time

**Message:** Day 4 done. You know what alcohol costs you, in money and in mornings. Soon, both come back to you. Day 5 opens in 12 hours. Tomorrow: what to say when someone offers you a drink.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 4. Taking back my time.

# Day 5

Goal: get ready for friends, parties and pressure.

## 5.1 Read card: Why people push you to drink

Screen type: Read card (2 cards, swipe)

**Card 1 title:** Why do people push?

**Card 1 body:**

Most people won't care that you don't drink. Many won't even notice.

But now and then, someone pushes. "Go on, have one." "You're no fun."

Here's the thing. When you say no, some people start to think about their own drinking. That makes them uneasy. So they push you to join them.

It's about them, not you.

**Card 2 title:** You don't owe anyone a reason

**Card 2 body:**

You don't need to explain. You don't need to argue. You don't need to make anyone else stop.

A short, friendly no is enough. The more calm you are, the faster people move on.

**Button:** Show me how

## 5.2 Practice: Ways to say no

Screen type: Swipe cards

**Intro text:** Here are 4 easy ways to say no. Swipe through them. Pick your favourite. Then say it out loud 3 times. Saying it out loud makes it feel natural when the moment comes.

**Card 1:** "No thanks, I don't drink."

**Card 2:** "I'm driving tonight."

**Card 3:** "I feel better without it."

**Card 4:** "I'll have a juice, thanks."

**Button on each card:** Make this my line

**After the user picks one:** "Great choice. Now say it out loud 3 times. Smile when you say it."

**Button:** I said it 3 times

**Reply after tap:** "Well done. It's saved to your Tools tab, so it's always there when you need it."

Dev note: "I'm driving tonight" is never the default line. The default is "No thanks, I don't drink."

## 5.3 Quiz: What would you do?

Screen type: Quiz (one situation per screen, 3 answer options)

**Intro text:** Three real-life moments. Pick what you would do. There is a best answer for each, but no wrong person.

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

**Closing card after the quiz:** "You're ready. You know what to say, and you know it's about them, not you."

**Button:** Finish Day 5

## 5.4 Day 5 complete

Screen type: Day complete

**Badge:** Day 5: I know how to say no

**Message:** Day 5 done. You have your line, and you've practised it. When someone offers you a drink, you'll be ready. Day 6 opens in 12 hours. Tomorrow: your tools for cravings and sleep.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 5. Ready for anything.

# Day 6

Goal: give the user tools for the hard moments after Day 7.

## 6.1 Video: Ride the wave

Screen type: Video exercise

**Title:** Ride the wave
**Time label:** 3 min
**Button:** Done

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A calm ocean at sunrise. Small waves. | Day 6: Ride the wave | Welcome to Day 6. Tomorrow is your last drink. Today, you get ready for what comes after. Let's talk about cravings, and how to handle them. | 13 |
| 2 | A wave starts to rise far out at sea. The person from earlier days watches from the beach. | Cravings are normal | After you stop, you'll feel cravings sometimes. That's normal. Every non-drinker has felt them, most of all in the first weeks. A craving is not a sign that something is wrong. It's a sign that an old habit is fading. | 19 |
| 3 | The wave rises, peaks, and falls. A simple curved line traces its shape across the screen. | Rise. Peak. Fall. | A craving is like a wave. It rises. It peaks. Then it falls. It always falls, even when it feels like it won't. | 12 |
| 4 | A kitchen timer ticks. As the hand moves, the wave shrinks. | It passes. When data exists, add: "Your urge went from [before] to [after] in 10 minutes." | Here's the key. The craving passes whether you drink or not. A drink ends this one craving. But it also teaches your brain to send the next one, and the next. | 15 |
| 5 | The person runs into the sea and pushes against a wave. It knocks them over. They stand up, wet and tired. | Fighting doesn't work | Most people try to fight a craving. They grit their teeth and tell themselves, "Don't think about a drink." But fighting a wave only knocks you over. | 13 |
| 6 | The person paddles out on a surfboard and rides the wave calmly to the shore. | Ride it | So you don't fight the wave. You ride it. Here's how. First, notice it. Say to yourself, "This is a craving. It's a wave. It will pass." | 13 |
| 7 | Close-up of the person, eyes closed. A soft circle grows as they breathe in, holds, and shrinks as they breathe out. A small counter shows 1 to 5. | Breathe in 5. Hold 5. Out 5. | Second, breathe slowly. In for 5 seconds. Hold for 5. Out for 5. Let's do one now. Breathe in, 2, 3, 4, 5. Hold, 2, 3, 4, 5. And out, 2, 3, 4, 5. | 24 |
| 8 | Three quick shots: the person makes a cup of tea, walks around the block, texts a friend. Then they tap a red SOS button on their phone. | Move | Third, move. Make a cup of tea. Go for a short walk. Call or text your buddy. Tap the SOS button in the app and listen to your script. Give your mind something else to do while the wave passes. | 19 |
| 9 | Three words float above the waves: "Health", "Family", "Mornings". | Remember why | Fourth, remember why. Think of the reasons you wrote on Day 0. Your health. Your family. Your mornings. The craving is loud, but your reasons are stronger. | 13 |
| 10 | A calendar runs along the bottom. Each week, the waves get smaller, until the sea is almost flat. | Each wave gets smaller | Here's what happens over time. Each wave you ride makes the next one smaller. The cravings come less often. They get weaker. And one day, you notice you haven't had one in a while. | 17 |
| 11 | The sea goes still. A plain card appears with a red cross icon and the word "Emergency". Calm, clear design, no alarm sounds. | A craving is not dangerous. These signs are. | One more thing. A craving is a feeling. It is not dangerous. But some signs are. After you stop, watch for these signs. Bad shaking. Seeing or hearing things that aren't there. Feeling confused. A fit. These are not cravings. Call emergency services straight away. Tap SOS, then "I feel unwell", to see how. | 26 |
| 12 | Back to the calm sea at sunrise. | Next: 5-5-5 breathing | Next, you'll practise the breathing, then get ready for sleep. Tap Done, and let's practise. | 8 |

**Scene 1 voice-over for users sent to 0.4b and both pregnancy flags (record this version for them, the redo keeps its own line under the Slip rule):** Welcome to Day 6. Tomorrow is Day 7. Today, you get ready for what comes after. Let's talk about cravings, and how to handle them.

Total: about 192 seconds (3 min 12 s).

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

## 6.5 Day 6 complete

Screen type: Day complete

**Badge:** Day 6: I am ready

**Message:** Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow is your last drink. Buy one drink only. Not a pack.

**Extra line for users sent to screen 0.4b:** Before tomorrow, check your doctor's plan. Follow it, even if it's different from what LastSip says. If your doctor gave you medicine to help you stop, do not have the Day 7 drink. Do Day 7 without it.

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** Day 6. Tomorrow is the big day.

# Day 7

Goal: the user has one last drink (or none, if they are on a doctor's plan), pours the rest away, and becomes a non-drinker.

Lock rule: Day 7 stays closed for users sent to screen 0.4b until they tap "I have seen a doctor" and then "Yes, I have a plan".

Slip rule: when a user redoes Day 7 after a slip, Day 7 always uses the no-drink version of 7.1 and 7.3. There is no planned last drink after a slip. The "Do it with a drink" button and the 7.0 drink questions do not show.

On a redo after a slip, use these lines instead:

- **6.1 scene 1 voice-over:** "Welcome back to Day 6. Tomorrow, you do Day 7 again, without a drink. Today, you get ready for what comes after. Let's talk about cravings, and how to handle them."
- **6.5 message:** "Day 6 done. You know how to ride a wave, calm your body and sleep better. Tomorrow, you do Day 7 again, with your reasons, not a glass. Don't buy a drink."
- **Home Day 7 day line:** "Your fresh start."
- **Day 7 push (full):** "Today is Day 7 again. Your fresh start. Find 30 quiet minutes and open LastSip."
- **Day 7 push (private):** "You have a new message."

## 7.0a Day 7 closed (users sent to 0.4b only)

Screen type: Read card

**Title:** Day 7 is waiting for you

**Body, when the route came from safety Questions 1 to 5, an AUDIT-C score of 8 or more, "10 or more" drinks a day, or D.5:**

You've done Days 1 to 6. Well done.

Before Day 7, please see a doctor. For you, stopping alcohol all at once is dangerous. A doctor helps you stop safely.

Do not stop suddenly before you see them. When your doctor gives you a plan, come back and tap "I have seen a doctor".

**Body for all other routes:** You've done Days 1 to 6. Well done. Before Day 7, please see a doctor. Your answers show you need a doctor's help to plan stopping safely. When your doctor gives you a plan, come back and tap "I have seen a doctor".

**Body for `pregnant_stop_now`:** You've done Days 1 to 6. Well done. Before Day 7, please see a doctor or midwife. Keep not drinking. When they have seen you, come back and tap 'I have seen a doctor'.

**Buttons:** Find a clinic near me / I have seen a doctor

## 7.0 Before you start

Screen type: Quiz (yes or no, one question per screen)

**Title:** Before you start

**Intro text:** Today is Day 7. Three quick safety checks first.

**Extra line at the top for users sent to 0.4b:** Your doctor's plan comes first today. If your doctor said not to drink, do this lesson without a drink.

**Buttons for users sent to 0.4b (before the questions):** Do it with a drink / Do it without a drink

**Users with the pregnancy flag** do not see these buttons or Questions 1 and 3. Day 7 always uses the no-drink version for them.

**Question 1:** In the last 3 days, did you drink a lot more than usual?

- Reply if Yes: "Thanks for being honest. Many people do this before a last drink. If you drank a lot every day this week, please talk to a doctor before you stop. If it was one or two big nights, go on, and watch for the danger signs this week."
- Buttons after Yes: Go on / Find a doctor
- Reply after "Go on": "Okay. Please tell someone you trust that you're stopping today. Keep the Emergency screen close this week." Then the next question shows.
- Reply if No: "Good. Next question."

**Question 2:** Are you taking any medicine from a doctor to help you stop drinking?

- Reply if Yes: "Then do not have a drink today. Alcohol and many stop-drinking medicines are a dangerous mix [NHS]. You'll do today's lesson without a drink. Follow your doctor's plan."
- Effect: the app plays the no-drink version of 7.1 and 7.3.
- Reply if No: "Thanks. One more."

**Question 3:** Will you drive in the next 12 hours?

- Reply if Yes: "Please don't drive after your drink. Do this lesson once you are home for the night."
- Buttons after Yes: I'll do it later / I'm home for the night
- Reply if No: "All set."

**Button:** Next

## 7.1 Get ready

Screen type: Read card

**Title:** Today is the day

**Body:**

You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.

Today, you have one last drink. Then you pour the rest away.

Here is what you need:

- One drink. Only one.
- A quiet place where nobody will interrupt you.
- 30 minutes.
- Your phone on silent, with other apps closed.

No drink with you? Tap "I don't have a drink".

**Buttons:** I'm ready / I don't have a drink (plays the no-drink version)

**No-drink version body** (shown when 7.0 Question 2 was Yes, the user chose "Do it without a drink" or "I don't have a drink", the user is redoing Day 7 after a slip, or the user has the pregnancy flag):

You made it to Day 7. Six days of facts. Six days of seeing the trap clearly.

Today, you do this lesson without a drink. That is the safe choice for you.

You need a quiet place and 30 minutes. Put your phone on silent.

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
**Time label:** 4 min
**Button:** Done

Note: the user follows along with their real drink. Leave the pauses in. Use only a soft background tone under the pauses.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Warm, soft light. A simple table by a window. The person from earlier days sits down. | Day 7: The last sip | Welcome to Day 7. This is the day you have been getting ready for. For the next few minutes, follow my voice. Do each step with your real drink. Take your time. There's no rush. | 17 |
| 2 | Close-up of a drink on the table. Nothing else in the frame. | Look | Put your drink on the table in front of you. Sit down. Look at it. (pause 2s) Look at the colour. The glass or the bottle. The label. (pause 2s) This small thing has taken a big place in your life. Today, you see it as it is. | 25 |
| 3 | A hand opens the drink and lifts it toward the face. | Smell | Now open it. Bring it close and smell it. (pause 2s) Notice the smell on its own. Not the memories. Not the party, or the end of a long day. Only the smell. (pause 2s) | 19 |
| 4 | Small pictures from Day 2 float past: a feather, a scale, a pillow. | The old story | For years, your brain told you this drink meant calm. Fun. A reward. On Day 2, you checked those stories one by one. Now, let's check the drink itself. | 14 |
| 5 | The person takes a slow sip and holds it, eyes closed. Their face is calm and curious. | Hold it | Take one slow sip. Don't swallow yet. Hold it in your mouth. (pause 3s) Notice the taste. Is it sweet? Bitter? Does it burn a little? (pause 3s) There's no right answer. Only what you notice. | 22 |
| 6 | The person swallows. The camera stays on their face. Nothing changes around them. | What changed? | Now swallow. Feel it go down. (pause 3s) Wait a moment. Notice what changes. (pause 5s) For most people, nothing big happens. A warm throat. A taste. No problem solved. Whatever you felt, notice it. The promise was always bigger than the drink. | 27 |
| 7 | The drink sits on the table. Three questions appear one by one. | What has it given me? / What has it taken? / Is it worth it? When data exists, add: "Your test: [actual 1 hour] after one hour. [actual morning] the next morning." | If you want, take one more sip. Or don't. It's your choice. (pause 3s) Now ask yourself three questions. What has this given me? (pause 3s) What has this taken from me? (pause 3s) Is it worth it? (pause 3s) | 28 |
| 8 | The user's reasons appear on screen, one after another, in large text. | [reason 1] / [reason 2] / [reason 3] | Read your reasons on the screen. (pause 5s) These are what you choose today. | 12 |
| 9 | The person stands, walks to the sink and pours the drink away. Slow motion. | Pour it away | Now stand up. Take your drink to the sink. (pause 3s) Pour it away. Slowly. Watch it go. (pause 5s) That's alcohol your body never has to clean up. | 21 |
| 10 | The empty bottle goes into the bin. The lid closes. | Clear it out | Put the empty bottle in the bin. If there's other alcohol at home, pour it away too, today or tomorrow. A clear home makes the next few weeks easier. | 14 |
| 11 | The person sits back down. A soft circle grows and shrinks with a counter from 1 to 5. | Breathe in 5. Hold 5. Out 5. | Come back and sit down. Let's breathe together. Breathe in, 2, 3, 4, 5. Hold, 2, 3, 4, 5. Out, 2, 3, 4, 5. (pause 2s) | 22 |
| 12 | Light fills the room. The person stands at the open window. | You are a non-drinker | That was your last drink. (pause 2s) From this moment, you are a non-drinker. Not someone trying to stop. A person who doesn't drink. You have walked out of the trap. (pause 2s) Next, you make your promise. Tap Done when you're ready. | 23 |

Total: about 244 seconds (4 min 4 s).

### 7.3 No-drink version

Shown when 7.0 Question 2 was Yes, the user chose "Do it without a drink" or "I don't have a drink", the user is redoing Day 7 after a slip, or the user has the pregnancy flag. It replaces scenes 1, 2, 3, 5, 6, 7, 9, 10 and 12. Scenes 4, 8 and 11 stay the same. Time label: 3 min.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | Same as above. | Day 7: The last sip | Welcome to Day 7. Today, you do this without a drink. That's the right choice for you. Follow my voice. Take your time. | 12 |
| 2 | An outline of a drink, drawn in soft grey, appears on the empty table. | Picture it | Close your eyes for a moment. Picture your usual drink on the table in front of you. The colour. The glass or the bottle. The label. (pause 3s) | 16 |
| 3 | The outline fades a little. | The smell | Think of the smell. Sharp and strong. (pause 2s) Notice that it's only a smell, without the memories wrapped around it. | 12 |
| 4 | Small pictures from Day 2 float past: a feather, a scale, a pillow. | The old story | For years, your brain told you this drink meant calm. Fun. A reward. On Day 2, you checked those stories one by one. Now, let's check the drink itself. | 14 |
| 5 | The outline stays still. | The taste | Now think of the first sip. The taste. The small burn in your throat. (pause 3s) Was it ever the taste you wanted? Or the feeling you hoped would come after? | 17 |
| 6 | A wave rises and falls beside the outline. | What came after | And what came after? A short buzz. Then the dip. Then the pull toward the next one. The promise was always bigger than the drink. | 13 |
| 7 | Three questions appear one by one. | What has it given me? / What has it taken? / Is it worth it? | Ask yourself three questions. What has alcohol given me? (pause 3s) What has it taken from me? (pause 3s) Is it worth it? (pause 3s) | 19 |
| 8 | The user's reasons appear on screen, one after another, in large text. | [reason 1] / [reason 2] / [reason 3] | Read your reasons on the screen. (pause 5s) These are what you choose today. | 12 |
| 9 | The grey outline fades away to nothing. | Let it go | Now open your eyes. Picture the drink fading away. (pause 3s) It has no place in your life from today. | 12 |
| 10 | A kitchen cupboard closes. | Clear it out | If there's alcohol at home, pour it away, or ask someone you trust to take it. A clear home makes the next weeks easier. | 12 |
| 11 | The person sits back down. A soft circle grows and shrinks with a counter from 1 to 5. | Breathe in 5. Hold 5. Out 5. | Come back and sit down. Let's breathe together. Breathe in, 2, 3, 4, 5. Hold, 2, 3, 4, 5. Out, 2, 3, 4, 5. (pause 2s) | 22 |
| 12 | Light fills the room. The person stands at the open window. | You are a non-drinker | From this moment, you're a non-drinker. If you have a doctor's plan, follow it every day. (pause 2s) Next, you make your promise. Tap Done when you're ready. | 15 |

Total: about 176 seconds (2 min 56 s).

## 7.4 My promise

Screen type: Write-in and sign

**Title:** My promise

**Intro text:** Read your promise out loud. Then sign it with your finger.

**Promise text (large):**

I am a non-drinker from today.
I do not need alcohol to relax, to sleep or to have fun.
I choose my health, my people and my future.

**Optional text box label:** Add your own line (optional)

**Placeholder:** For example: "I choose clear mornings with my kids."

**Signature box label:** Sign here

**Buttons:** Clear / Sign my promise

**Reply after signing:** "Signed on [date] at [time]. Your counter starts now."

## 7.5 Video: Your script

Screen type: Video exercise (script player). Calm sea at sunrise. Each line appears on screen as it is spoken.

**Title:** Your script
**Time label:** 2 min
**Button:** Done

Dev note: scenes 2 to 8 are Script 1, Version A. If the user recorded their own script on Day 6, play their recording over scenes 2 to 8 instead of the app voice. Scenes 1 and 9 always use the app voice. No personal data is spoken. Personal data appears in the on-screen text only.

| Scene | Visual direction | On-screen text | Voice-over | Sec |
|---|---|---|---|---|
| 1 | A calm sea at sunrise, from Day 6. | Your script | This is your main craving script. From today, it plays when you tap SOS. Listen now, while you feel calm. Then it's ready when you need it. (pause 2s) | 15 |
| 2 | The person from earlier days, standing on the beach, looking at the sea. | I am a non-drinker now. | I am a non-drinker now. (pause 2s) This feeling is a craving. It's the last echo of an old habit. It is not a need. It's a signal, and it's fading. | 16 |
| 3 | A single wave rises, peaks, and falls on the shore. | It rises. It peaks. It falls. | I know how waves work. This one rises, it peaks, and it falls. It falls whether I drink or not. | 10 |
| 4 | The balance scale from Day 2, tipped heavily on "Takes". | A bad deal | Alcohol never gave me much. A short buzz. A few minutes of calm. And it took my sleep, my money and my mornings. | 12 |
| 5 | The user's reasons appear in large text, one by one. | [reason 1] / [reason 2] / [reason 3] | I remember why I stopped. My reasons are on my screen. They are still true, right now. (pause 3s) | 12 |
| 6 | The body outline from Day 3, glowing warmer. | My body is healing | My body is healing every day. My sleep is coming back. My head is getting clearer. | 8 |
| 7 | Three quick shots: a glass of cold water, a door opening to the outside, the breathing circle. Then a person smiling and shaking their head at an offered glass. | My line: [my no line] | If the craving stays strong, then I drink cold water, step outside and breathe 5-5-5. If someone offers me a drink, then I say my line. Short and calm. | 14 |
| 8 | The person on the beach, calm, the sea now flat. | Free since today | Every day free counts. I'm proud of each one. I am free. | 7 |
| 9 | The SOS button on the Home screen, glowing gently. | Tap SOS any time | From now on, each time you hear this, remember today. The day you poured it away. (pause 2s) Tap Done. | 11 |

Total: about 105 seconds (1 min 45 s). Add a 15-second music outro to reach 2 minutes.

## 7.6 Celebration

Screen type: Day complete

**Badge:** Free

**Title:** You did it

**Message:** You are a non-drinker. Your body starts to heal tonight.

**Counter line:** Alcohol-free for [hours] hours

**Privacy line above the share button:** This card goes to whoever you share it with. Your name and drinking stay private.

**Share button:** Share my progress

**Share card text:** I reached a big goal today. Proud of myself.

**Button:** Next

## 7.7 Your first week: stay safe

Screen type: Read card (must be read before the Home screen opens)

**Title:** Your first week: stay safe

**Body:**

Most people feel fine, or a little restless, in the first days.

Some get mild shakes, sweats, a fast heartbeat or bad sleep. This is common [NHS]. If it bothers you, call your doctor.

For the next 7 days, watch for danger signs. Call [local emergency number] straight away if you:

- have a fit (seizure)
- shake badly
- see or hear things that aren't there
- feel confused about where you are
- have chest pain

These signs are most common in the first few days. Watch for them all week [NHS].

**Extra line for users sent to 0.4b:** Keep following your doctor's plan. Take any medicine exactly as they told you. Go to every check-up they booked for you.

**Buttons:** Add an emergency contact / Got it

## 7.8 Tonight

Screen type: Read card

**Title:** Tonight

**Body:**

Eat a proper meal. Drink plenty of water.

Go to bed at your usual time. Your night script plays 30 minutes before bed.

Tomorrow morning, you wake up as a non-drinker.

**Button:** Go to Home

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

| Day | Day title | Day line |
|---|---|---|
| 0 | Getting started | A few questions to keep you safe. |
| 1 | Why do I drink? | See how the trap works. |
| 2 | Myths about alcohol | Five beliefs. Which ones are true? |
| 3 | What alcohol does to your body | See what alcohol does inside you, and what heals. |
| 4 | Money and time | What does alcohol cost you each year? |
| 5 | Saying no | Easy ways to say no to a drink. |
| 6 | Cravings and sleep | Set up your tools for after Day 7. |
| 7 | The last sip | Your last drink, and your first day free. (On a redo after a slip, or with the pregnancy flag: "Your fresh start.") |

### Lesson list

- **Progress line:** [done] of [total] done
- **Step type labels:** Video / Read card / Quiz / Write-in / Fact cards / Day complete
- **Step meta:** [type] · [minutes] min
- **State labels:** Done / Up next / Locked

### Home, after Day 7

- **Header:** Day [day X] free
- **Check-in card:** Daily check-in. 30 seconds.
- **Check-in button:** Start
- **Check-in card after it is done:** Checked in today. See you tomorrow.
- **Coach card:** as in "Coach card on Home" (Life coach)
- **Evening card (shown 2 hours before [usual drinking time]):** Evening is coming. Got an alcohol-free drink you like ready in the fridge? Your script is one tap away.
- **Health card:** Next health win in [N] days.
- **Health card button:** See all
- **SOS button:** SOS

## SOS screen

Screen type: Script player (opens from the red SOS button on Home)

**Header label:** SOS

**Title:** Your craving script

**Player line:** Your voice · [time left] (or "App voice · [time left]")

**Pause button label (for screen readers):** Pause script

**Button, always at the bottom:** I feel unwell (opens the "I feel unwell" question screen, see Emergency screen)

**Line above the player (one only, first match):** Your truer thought: [truer thought] (for 7 days after ongoing exercise 3), else Your top trigger: [trigger 1].

**Order:** the main craving script plays first. The 5-5-5 breathing comes after it, never at the same time.

**When the script ends:**

**Question:** How do you feel now?

**Buttons:** Better / Still strong / Surf it

- After "Better": "Well done. You rode that wave." Button: Close
- After "Still strong": first, when a plan exists, the line "Your plan for [trigger 1]: [trigger plan 1]". Then "Let's breathe together." Then the 5-5-5 breathing tool (screen 6.2) plays.
- After "Surf it": opens the urge-surfing guide (ongoing exercise 1 in exercises.md).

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
- **Leave confirm:** "Leave this buddy chat? We'll find you a new buddy if you want one."
- **Leave confirm buttons:** Leave / Stay

### Groups

- **Row:** Join a group (opens the "Join a group" screen in "WhatsApp groups")
- **In-app group header:** [group name] · [member count] members
- **Link at the top:** Group rules (opens the pinned rules)
- **Mentor tag on messages:** Mentor

## Profile tab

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
| Badges | [earned] of 13 earned | Open |
| Find a clinic near me | Help to stop safely | Open |
| I feel unwell | Shaking, sweating or confused? Tap here. | Open |
| Privacy policy | Read how we keep your data safe. | Open |
| Delete my data | Removes everything you told us. | Open |

**Delete confirm:**

- **Title:** Delete everything?
- **Body:** This removes your answers, reasons, recordings and progress. There is no way to undo this.
- **Buttons:** Delete everything / Keep my data
- **After deleting:** "Done. Your data is deleted."

**Footer:** LastSip does not replace a doctor.

### Clinic and helpline list

Opens from "Find a clinic near me" (screen 0.4b, Day 7 closed screen, Profile, coach replies).

- **Title:** Get help to stop safely
- **Top line:** Here are places near you that help people stop drinking safely. Many helplines are free to call.
- **Row:** [name] · [Clinic or Helpline] · [distance or "Phone"]
- **Row buttons:** Call / Directions
- **Empty state:** "We don't have a list for your area yet. Please call your own doctor, or [local emergency number] in an emergency."

# After Day 7

Screens and messages that support the user every day after the program.

## Daily check-in

Screen type: Quiz (one question per screen, shown once a day from Day 8)

**Title:** Daily check-in

**Intro text:** 30 seconds. Four quick taps.

**Question 1:** How are you today?
**Options:** Great / OK / Hard

**Question 2:** How did you sleep last night?
**Options:** Well / OK / Badly

**Question 3:** Any cravings since yesterday?
**Options:** None / A few / Strong

**Question 4:** Did you drink since your last check-in?
**Options:** No / Yes

**Link on every check-in screen (Days 8 to 14):** Shaking, sweating or confused? Tap here. (Opens the "I feel unwell" screen.)

**Replies (the first match wins):**

- Question 4 = Yes: opens the Slip flow.
- Question 1 = Hard, or Question 3 = Strong: "Thanks for telling us. Let's ride this one together." Then the main craving script plays.
- Question 2 = Badly on 10 of the last 14 nights: the screen 6.3 "2 weeks of poor sleep" message.
- Question 2 = Badly for 3 days in a row: the screen 6.3 "3 bad nights in a row" message, with its first-week extra line.
- Question 3 = A few: "A few cravings is normal. Each one you ride makes the next one smaller. Nice work."
- All other answers: "Day [day X] free. Nice work. See you tomorrow."

**Button:** Done

## Progress tab

**Title:** Your progress

**Block 1 (big number):** [day X]
**Label:** days alcohol-free
**When 0:** Your first day starts now.
**Under it, shown only after a slip:** Total free days: [total free days]

**Block 2 (big number):** about [money saved]
**Label:** saved so far

**Block 3: goal bar**

- With a goal and a price: "[goal]: [percent]% there"
- With a goal and no price: "[goal]. Add a price to see the bar fill." Button: Add a price
- No goal: "Add a goal to see your savings grow toward it." Button: Add a goal
- Goal reached: "You've saved enough for [goal]. Go and enjoy it." Button: Set a new goal

**Block 4 (big number):** about [drinks not taken]
**Label:** drinks not taken
**Helper:** Based on the [drinks per week] drinks a week you told us about on Day 0.

**Block 5: Body healing card**
**Title:** Your body is healing
**Line:** Next win in [N] days: [next win title]
**Button:** See all

Dev formulas: drinks not taken = drinks per week ÷ 7 × days free, rounded down. Money saved = drinks not taken × cost per drink.

## Milestone screens

Screen type: Day complete (milestone). Each opens the first time the app is opened after the milestone.

| Day | Badge | Title | Message | Button |
|---|---|---|---|---|
| 1 | First day free | One full day | One full day as a non-drinker. The first day is a big one. Your night script is ready for tonight. | Thanks |
| 3 | Three days strong | Three days strong | Three days free. Your body is working hard. Keep an eye out for danger signs this week. Your first health wins are on the timeline. | See my body healing |
| 7 | One week | One week free | A whole week. Your sleep is starting to settle. Want to share it? | Share my week |
| 30 | One month | One month free | 30 days. Your body has been healing every one of them. You have a new script, made for this stage. | Hear my new script |
| 90 | Three months | Three months free | 90 days. This is who you are now. Your story helps people who are on Day 1. | Share my story |
| 365 | One year | One year free | A full year. 365 clear mornings. You know the way out. Want to show others? | Become a mentor |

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

**Mentor invite (Day 365):**

- Title: Become a mentor
- Body: Mentors share what worked for them in the Community tab. You don't give medical advice. You listen, and you share your own story. We give you a short training first.
- Buttons: Yes, tell me more / Not now
- Reply after "Yes, tell me more": "Great. Your coach will message you this week with the next steps."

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
| 3 days | Shield | Shakes, sweats and bad nights are often worst in the first 3 days. For most people, they ease after that. Keep watching for danger signs all week. Getting worse? Tap SOS, then "I feel unwell". | [NHS] |
| 1 week | Moon | Your sleep is starting to settle. | [NIAAA] |
| 2 weeks | Drop | You are less dried out. | [NHS] |
| 1 month | Liver | Fat in your liver is starting to clear. | [NHS] |
| 1 month | Heart | Your blood pressure is likely to be lower. | [NHS] |
| 1 month | Stomach | Heartburn and stomach upset are settling. | [NHS] |
| 3 months | Smile | Your mood and energy are steadier. Many people feel less anxious. | [NIAAA] |
| 6 months | Brain | Your memory and focus are getting sharper. | [NIAAA] |
| 9 months | Calendar | About 270 clear mornings. [money saved] saved. | (no health claim) |
| 1 year | Heart | Your risk of liver disease, heart disease and some cancers keeps going down. | [WHO 2023] |
| 5 years | Ribbon | Your risk of mouth and food pipe cancer keeps falling. The longer you stay free, the lower it gets. | [IARC 2024] |

**Extra line on the 1-day card for users sent to 0.4b:** Shaking, sweating or bad sleep in the first days is withdrawal. If it gets worse, tap SOS, then "I feel unwell".

## Tools tab

**Title:** Your tools

| Row | One line | Button |
|---|---|---|
| SOS script | Your main craving script. Tap when a craving hits. | Play |
| 5-5-5 breathing | 75 seconds to calm your body. | Start |
| My no line | [my no line] | Change |
| My evening plan | [my plan] | Set my plan |
| Record my script | Hear your own voice when you need it. | Record |
| Sleep help | 4 habits for better sleep. | Open |
| I had a drink | Tell us. We'll help you start again. | Open |
| I feel unwell | Shaking, sweating or confused? Tap here. | Open |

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

### Slip 1: Thanks for telling us

Screen type: Read card

**Title:** Thanks for telling us

**Body:** A slip is not a failure. Telling us is the first step back. Let's take this one step at a time.

**Button:** Next

### Slip 2: How much?

Screen type: Quiz

**Question:** How much did you drink?

**Options:** One or two drinks / A few drinks in one day / A lot, on more than one day

- Reply if "One or two drinks" or "A few drinks in one day": "Thanks. Let's look at what happened."
- Reply if "A lot, on more than one day": "Thank you for being honest. After several days of heavy drinking, stopping again might be risky [NHS]. Please talk to a doctor before you stop. If you shake badly, see things or feel confused, call [local emergency number]."
- Buttons after "A lot, on more than one day": Find a doctor / See danger signs / Next

### Slip 3: What happened?

Screen type: Write-in (tick boxes plus text box)

**Question:** What happened right before you drank? Tick all that fit.

**Options:**

- I felt stressed
- I felt bored
- I felt sad or low
- I was with people who drank
- Someone offered me one
- It was my usual drinking time
- I was awake and restless
- Other (text box: "Write your own")

**Button:** Save

**Reply:** "Saved. We've added this to your triggers. Now we know where the trap still has a hook."

### Slip 4: Your progress still counts

Screen type: Read card

**Title:** Your progress still counts

**Big line 1:** Days free: 0

**Big line 2:** Total free days so far: [total free days]

**Body:** Those days happened. Your body healed during every one of them. Your health wins stay on your timeline.

**Button:** Next

### Slip 5: What would help now?

Screen type: Read card with buttons

**Title:** What would help now?

**Buttons:**

- Play my slip script (plays Script 5)
- Redo Day 6 and Day 7 (Day 6 opens now. Day 7 opens 12 hours after you finish it, always in the no-drink version.)
- Message my coach
- I'm OK, back to Home

**Reply after "Redo Day 6 and Day 7":** "Good plan. Day 6 is open now. Take it at your own pace. This time, Day 7 has no drink. You do it with your reasons, not a glass."

**Reply after "I'm OK, back to Home":** "Good. Your new counter starts now. You know how to do this."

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

**Day 14:** "Two weeks, [first name]. How have the evenings been? Let's look at your hardest time of day and make a plan for it. Want to book a short call?"

**Day 30:** "One month free, [first name]. That's a real achievement. What has changed for you? Sleep, money, mood? Tell me one thing you've noticed."

**Day 90:** "Three months, [first name]. Let's plan for what's coming: holidays, big events, stressful weeks. What's on your calendar that worries you?"

**After a slip:** "Hi [first name], I saw you logged a drink. Thank you for being honest. A slip is not a failure. It shows us where the trap still has a hook. Want to talk through what happened? No judgement. I'm here."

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

1. "Evening is the hardest time for many of us. Got an alcohol-free drink you like in the fridge? Sparkling water, juice, tea?"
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
- **User recordings:** on Day 6, the user reads Script 1, Version A. The words are the same for every user, so the recording never goes out of date.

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
| [example price], [example total] | Screen 4.1 example | Always filled per launch country |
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

I am a non-drinker now. (pause)

This feeling is a craving. It's the last echo of an old habit. It is not a need. It's a signal, and it's fading. (pause)

I know how waves work. This one rises, it peaks, and it falls. It falls whether I drink or not. (pause)

Alcohol never gave me much. A short buzz. A few minutes of calm. And it took my sleep, my money and my mornings. (pause)

I remember why I stopped. My reasons are on my screen. They are still true, right now. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

My body is healing every day. My sleep is coming back. My head is getting clearer. (pause)

If the craving stays strong, then I drink cold water, step outside and breathe 5-5-5. If someone offers me a drink, then I say my line. Short and calm. (pause)

> Screen: My line: [my no line]

Every day free counts. I'm proud of each one. I am free.

> Screen: [day X] days free

### Version B

Right now, my old habit is calling. I hear it. I don't have to answer it. (pause)

Let me notice where I feel it. In my chest? My throat? My hands? (pause)

It's only a feeling in my body. Feelings come and go. This one will go too. (pause)

Here's the truth. A drink would not fix my day. It would quiet this craving for a while, and bring the next one sooner. (pause)

I remember why I stopped. I read my reasons now. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

I remember the mornings. Waking up with a clear head. That's worth more than any drink. (pause)

If this craving is still here in 5 minutes, then I open the breathing tool and do 5 rounds. If I still feel stuck after that, then I text my buddy, or someone I trust. (pause)

> Screen: [buddy name]

I am a non-drinker. The wave is already getting smaller.

> Screen: [day X] days free

### Version C

Stop. Breathe. (pause)

This is a craving. It is not an emergency. (pause)

Breathe in, 2, 3, 4, 5. Hold, 2, 3, 4, 5. Out, 2, 3, 4, 5. (pause)

The craving says I need a drink. That's an old message from an old habit. I don't believe it anymore. (pause)

Alcohol didn't relax me. It left me more anxious the next day. Alcohol didn't help me sleep. It broke up my nights. (pause)

Today I chose my reasons. I'm still choosing them. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If I'm at home, then I make something warm to drink and sit in a different room. If I'm out, then I order a soft drink and step outside for a few minutes. (pause)

My body is healing. Every hour counts. I am a non-drinker, and this wave is passing.

> Screen: [day X] days free

### Version D (opens at day 30)

I am a non-drinker. I've been one for over a month. (pause)

This craving is real, but it's smaller than the ones in my first week. I've ridden bigger waves than this. (pause)

I know what's happening. My brain is still clearing out an old pattern. Every time I don't answer, the pattern gets weaker. (pause)

A month ago, I didn't know if I'd make it this far. Now I know I'm able to. (pause)

I remember why I stopped. My reasons are on my screen. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

My money stays mine now. My mornings are clear. My sleep is better than it was. (pause)

> Screen: [money saved] saved

If this craving stays strong, then I breathe 5-5-5 and text my buddy. If I'm out, then I order a soft drink and step outside for a few minutes. (pause)

More than a month free. I'm not going back.

> Screen: [day X] days free

### Version E (opens at day 90)

Three months. I am a non-drinker, and this is who I am now. (pause)

Cravings are rare these days. So when one comes, it feels like a surprise. (pause)

That's all this is. A surprise. An old echo. Not a need. (pause)

I remember what my evenings used to be like. And I know what they're like now. Calm. Clear. Mine. (pause)

I stopped for my reasons. They are stronger now than they were on Day 7. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If someone offers me a drink, then I say my line. If I feel low, then I talk to someone I trust. (pause)

> Screen: My line: [my no line]

Three months of clear mornings. I'm proud of that. I am free.

> Screen: [day X] days free

## Script 2: Morning

### Version A

Good morning. Today is another day of my new life. (pause)

> Screen: Day [day X]

I woke up with a clear head. No guessing about last night. No heavy feeling in my body. That's a gift alcohol never gave me. (pause)

Let me take one slow breath and notice how I feel. (pause)

My body is still healing. Some mornings feel great. Some feel ordinary. Both are fine. An ordinary morning without a hangover is a good morning. (pause)

Today, I remember why I'm free. My reasons are on my screen. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

If a craving comes today, then I name it, I breathe, and I ride the wave. If I feel low, then I open LastSip and message my buddy. (pause)

My money stays in my pocket now. My goal is getting closer. (pause)

> Screen: [money saved] saved. Goal: [goal]

Today I choose to stay free. I'm ready for this day.

### Version B

Morning. Another day free. (pause)

> Screen: Day [day X]

Before I start my day, I take a moment for me. Feet on the floor. One slow breath in. (pause) And out. (pause)

Last night, I went to bed sober. This morning, I woke up as myself. That's worth noticing. (pause)

What do I want from today? A walk. Time with someone I love. Good work. A calm evening. (pause)

None of these need alcohol. All of them are better without it. (pause)

Today has a tricky time: my old drinking time. I know it's coming. So I make my plan now. If I feel the pull then, I follow my evening plan. (pause)

> Screen: [usual drinking time]. My plan: [my plan]

My reasons are still here. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

I am a non-drinker. I'm going to have a good day.

### Version C

Good morning. Another day free. (pause)

> Screen: Day [day X]

Three things are true this morning. (pause)

One. I didn't drink yesterday. My body had a whole night to rest and repair. (pause)

Two. My sleep is settling. My mind is getting clearer. (pause)

Three. I chose this. Nobody forced me. I stopped for my reasons, and they are still worth it. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Some days, the old habit is quiet. Some days, it's loud. Either way, it's a habit fading out. (pause)

If I wake up with a craving, then I drink a big glass of water, eat breakfast, and get moving. I look after my body first. (pause)

Today, I choose to stay free. One more good day.

## Script 3: Before trigger time

### Version A

It's nearly my old drinking time. This is when my old habit used to wake up. (pause)

> Screen: [usual drinking time]

I know this feeling. My body learned a pattern. Same time, same place, same drink. The pattern is still running, even though I've stopped. (pause)

That's all this is. An old alarm going off. I don't have to get up for it. (pause)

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

I'll have an alcohol-free drink I like ready in the fridge. Sparkling water, juice, or tea. And I'll eat a proper meal, so I'm not running on empty. (pause)

If someone offers me a drink, then I say my line. If I'm home alone and the craving hits, then I tap SOS and play my script. (pause)

> Screen: My line: [my no line]

The craving will come. It will rise. It will fall. I don't need to fear it. (pause)

Alcohol used to be my way to end the day. Now I end the day another way. Tonight, I follow my evening plan. (pause)

> Screen: My plan: [my plan]

I'm a non-drinker. Tonight is no different.

### Version C

The day is ending. This is when the old habit says, "You've earned a drink." (pause)

Let me be honest about that. I have earned something. Rest. Food. Quiet. Time with people I love. (pause)

A drink is not a reward. It's a bill. I pay it in sleep, money and mornings. (pause)

So tonight, I give myself a real reward. I follow my evening plan. (pause)

> Screen: My plan: [my plan]

If the craving gets strong, then I breathe 5-5-5, five times. If it's still strong after that, then I text my buddy. (pause)

I stopped for my reasons. They haven't changed since this morning. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

Each evening like this one makes the next one easier. I am free, and tonight I stay free.

## Script 4: Night (sleep)

### Version A

I did it again today. One more day free. (pause)

> Screen: Day [day X] done

Let me lie back and let my body get heavy. (pause)

Breathe in slowly. (pause) And out. (pause)

My body is resting the right way now. No alcohol breaking up my sleep. My brain gets the deep rest it missed for so long. (pause)

Some nights, sleep comes slowly. That's normal, and it gets better. If I'm still awake in 20 minutes, then I get up. I sit somewhere dim and calm. I come back when I feel sleepy. (pause)

Tomorrow, I'll wake up with a clear head. (pause)

I'm proud of today. Not because it was perfect. Because I stayed free. (pause)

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

Tonight, my body gets real rest. (pause)

If I wake up restless in the night, then I breathe 5-5-5. I remind myself this is my body healing. It passes. (pause)

My savings grew again today. My goal is closer. (pause)

> Screen: [money saved] saved. Goal: [goal]

Good night. I am free.

## Script 5: After a slip

**Note shown above every version (on screen, not read aloud):** Drank a lot for days in a row? Stopping again might be risky. Check the Emergency screen and talk to a doctor first.

### Version A

I had a drink. (pause)

I'm not going to pretend I didn't. And I'm not going to beat myself up about it either. (pause)

One slip does not undo my progress. All my free days still happened. My body still healed in all that time. (pause)

> Screen: Total free days: [total free days]

A slip is information. It shows me where the trap still has a hook. (pause)

So let me look. What happened right before I drank? Where was I? Who was I with? How did I feel? (pause)

I'll write it down in LastSip. Then I'll make a plan for next time. If that moment comes again, I'll know what to do. (pause)

I'm not starting from zero. I'm starting from experience. (pause)

I stopped for my reasons. They are still true. (pause 3s)

> Screen: [reason 1] / [reason 2] / [reason 3]

I am a non-drinker. I start again now.

### Version B

Okay. It happened. I drank. (pause)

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
| Morning | Push alert at the wake-up time from screen 0.6 |
| Before trigger | 1 hour before the usual drinking time from screen 0.6 |
| Night | 30 minutes before the bedtime from screen 0.6 |
| After a slip | Slip flow, screen "What would help now?" |

# Push notifications

All under 90 characters. The app rotates the lines within each group.

**Private notifications.** In Profile, "Private notifications" is On by default. When it is On, the lock screen shows only the private text in each table below. The full text shows only when the user opens the alert in LastSip. Private texts never mention alcohol, drinking, days free, money or health.

## Daily lesson reminders

| Day | Full text | Private text |
|---|---|---|
| 1 | Day 1 is ready. 20 minutes to see how the trap works. | You have a new message. |
| 2 | Day 2 is ready. 5 beliefs about alcohol. Which ones are true? | You have a new message. |
| 3 | Day 3 is ready. See what alcohol does inside you, and what heals. | You have a new message. |
| 4 | Day 4 is ready. What does alcohol cost you each year? Let's count. | You have a new message. |
| 5 | Day 5 is ready. Learn easy ways to say no to a drink. | You have a new message. |
| 6 | Day 6 is ready. Set up your craving tools for tomorrow. | You have a new message. |
| 7 | Today is Day 7. Your last drink. Find 30 quiet minutes and open LastSip. | You have a new message. |
| 7 (users sent to 0.4b) | Day 7 is open. Follow your doctor's plan first, then open today's lesson. | You have a new message. |
| 7 (redo after a slip) | Today is Day 7 again. Your fresh start. Find 30 quiet minutes and open LastSip. | You have a new message. |
| 7 (evening) | Your first night as a non-drinker. Your sleep script is ready. | You have a new message. |

## Morning

| # | Full text | Private text |
|---|---|---|
| 1 | Good morning. Day [day X] free. A clear head is yours today. | Good morning. You have a new message. |
| 2 | Morning. Your body healed a little more last night. Day [day X]. | Good morning. You have a new message. |
| 3 | Day [day X]. Take one slow breath before your day starts. | Good morning. You have a new message. |
| 4 | You've saved [money saved] so far. Have a good morning. | Good morning. You have a new message. |
| 5 | Good morning. Your morning script is ready when you are. | Good morning. You have a new message. |

## Before trigger time

| # | Full text | Private text |
|---|---|---|
| 1 | [usual drinking time] is close. Your plan is ready. Tap for your script. | You have a new message. |
| 2 | The old habit wakes up soon. You know how to ride the wave. | You have a new message. |
| 3 | Evening is coming. Got an alcohol-free drink you like in the fridge? | You have a new message. |
| 4 | A craving later? It will pass. Your script is one tap away. | You have a new message. |

## Night

| # | Full text | Private text |
|---|---|---|
| 1 | Day [day X] done. One more day free. Tap for your sleep script. | Time to wind down. You have a new message. |
| 2 | Time to wind down. Your body rests better without alcohol. | Time to wind down. You have a new message. |
| 3 | Phone down soon. Here's a calm script to help you sleep. | Time to wind down. You have a new message. |

## Daily check-in

| # | Full text | Private text |
|---|---|---|
| 1 | How was today? Your 30-second check-in is ready. | How was today? You have a new message. |

Sent at the usual drinking time plus 3 hours.

## Milestone alerts

| Milestone | Full text | Private text |
|---|---|---|
| Day 1 | 24 hours free. Your first full day as a non-drinker is done. | You reached a new goal. Tap to see. |
| Day 3 | 3 days free. Well done. Feeling unwell? Check the Emergency screen. | You reached a new goal. Tap to see. |
| Day 7 | One week free. Your sleep is starting to settle. Well done. | You reached a new goal. Tap to see. |
| Day 30 | 30 days free. A whole month. Tap to see what has healed so far. | You reached a new goal. Tap to see. |
| Day 90 | 90 days free. Three months of clear mornings. That's huge. | You reached a new goal. Tap to see. |
| Day 365 | One year free. 365 clear mornings. Tap to see your year. | You reached a new goal. Tap to see. |

## Health wins

| # | Full text | Private text |
|---|---|---|
| 1 | New health win on Day [day X]. Tap to see what your body did. | You reached a new goal. Tap to see. |

## Doctor reminder

| # | Full text | Private text |
|---|---|---|
| 1 | Have you seen a doctor yet? Day 7 opens once you have. Tap to update. | You have a reminder. Tap to see. |

Sent 3 days after the user taps "Remind me later" on screen 0.4b, then every 3 days until they update. For `pregnant_dependent`, it is sent after 1 day, then daily.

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

13 badges: 7 program badges and 6 milestone badges.

**Badges screen (opens from Profile):** Title: Badges. Section headings: Program badges / Milestone badges. Locked badge label: In [N] days.

## Program badges

| Badge | Name | One-line message |
|---|---|---|
| Day 1 | I see the trap | You saw the trap for what it is. |
| Day 2 | I know the truth | Five beliefs checked. The facts are on your side. |
| Day 3 | I choose my body | You looked inside, and you chose to heal. |
| Day 4 | My money, my time | Your money and your mornings are coming back. |
| Day 5 | I know how to say no | You have your line, and you're ready to use it. |
| Day 6 | I am ready | You have the tools for every wave. |
| Day 7 | Free | You are a non-drinker. |

## Milestone badges

| Milestone | Name | One-line message | Opens |
|---|---|---|---|
| Day 1 | First day free | One full day as a non-drinker. | Night script |
| Day 3 | Three days strong | Three days free. Keep an eye out for danger signs this week. Your body is working hard. | Your body is healing timeline |
| Day 7 | One week | A whole week free. Your sleep is starting to settle. | Share card |
| Day 30 | One month | 30 days free. Your body has been healing every one of them. | Script 1, Version D, and the "30 days. A new start." card |
| Day 90 | Three months | 90 days free. This is who you are now. | Script 1, Version E, and the story invite |
| Day 365 | One year | A full year free. Now you show others the way out. | Mentor badge in Community |

# Emergency screen

Screen type: Emergency (red header, white background, large text)

## Entry point: "I feel unwell"

**Where it is:** a button in the SOS screen, the Tools tab and Profile.

**Button label:** I feel unwell

**Screen text:** Are you shaking, sweating a lot, confused, or seeing or hearing things?

**Buttons:**

- Yes: opens the Emergency screen
- No, I have a craving: opens the main craving script
- I'm having thoughts of hurting myself: opens the crisis card

## Crisis card

Screen type: Emergency (calm colours, large text). Opens from the "I feel unwell" screen, the mood card (screen 0.3b), the coach chat word list and the "When to see a doctor" card.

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
- Seeing, hearing or feeling things that are not there.
- Severe shaking of your hands or body.
- Confusion: not knowing where you are, what day it is, or who people are.
- Chest pain, or a racing or pounding heart.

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

**Why this matters (small text at the bottom):** If you drank a lot and stop all at once, your body reacts. These danger signs are most common in the first few days after the last drink [NHS]. They need a doctor straight away. Getting help fast keeps you safe.

## Not an emergency, but unwell

**Heading:** Feeling unwell, but none of the signs above?

**Text:** Mild shakes, sweating, feeling sick, feeling anxious or poor sleep are common after stopping [NHS]. Call your doctor or a helpline today. Tell them you stopped drinking.

**Buttons:** Call a helpline / Find a doctor

**Footer (every emergency screen):** LastSip does not replace a doctor.

# Facts to check before launch

For the medical advisor. Every line below appears with a source tag. Each needs a link to the exact page before launch.

1. Standard drink: about 10 grams of alcohol in a 250 ml beer, a 100 ml glass of wine or a 30 ml shot (Notes, screen 0.2) [WHO].
2. AUDIT-C questions and score bands 0 to 2, 3 to 7, 8 to 12, using the cut-off of 3 for everyone (screen 0.2) [WHO AUDIT].
3. Stopping all at once is dangerous for dependent drinkers: shaking, fits, and in rare cases death (screen 0.4b) [NHS].
4. Alcohol changes the chemical messengers in the brain, and the brain adapts (Day 1 video, scene 5) [NIAAA].
5. Alcohol is a drug that people get hooked on (Day 1 video, scene 8) [WHO 2024].
6. Alcohol calms for a short time, then many people feel more anxious the next day (Day 2 quiz and video) [NHS].
7. Alcohol speeds up falling asleep, then breaks up sleep later in the night and cuts dreaming sleep (Day 2 quiz and video) [NIAAA].
8. No amount of alcohol is safe for health, and the old heart-benefit studies had flaws (Day 2 quiz) [WHO 2023].
9. Alcohol raises blood pressure (Day 2 and Day 3 videos) [NHS].
10. At least 7 types of cancer: mouth, throat, voice box, food pipe, liver, bowel, breast (Day 2 and Day 3 videos) [WHO 2023].
11. Alcohol reaches every organ through the blood within minutes (Day 3 video, scene 2) [NIAAA].
12. Heavy drinking shrinks parts of the brain and hurts memory, focus and mood (Day 3 video, scene 3) [NIAAA].
13. After stopping, parts of the brain that shrank start to grow back, and memory and focus get better over months (Day 3 video, scene 4) [NIAAA].
14. Liver disease stages: fatty liver, swelling, then scarring called cirrhosis (Day 3 video, scene 5) [NHS].
15. Fatty liver often goes back to normal within weeks of stopping (Day 3 video, scene 6) [NHS].
16. With scarring, stopping drinking prevents more damage and helps people live longer (Day 3 video, scene 6) [NHS].
17. Heavy drinking makes the heart beat out of rhythm, and this raises the risk of stroke (Day 3 video, scene 7) [NHS].
18. Blood pressure often falls after cutting down or stopping (Day 3 video, scene 8) [NHS].
19. Alcohol is in the IARC Group 1 (known to cause cancer), the same group as tobacco (Day 3 video, scene 9) [IARC].
20. The more you drink, the higher the cancer risk (Day 3 video, scene 10) [WHO 2023].
21. Risk of mouth and food pipe cancer falls over the years after stopping (Day 3 video, scene 10, and timeline 5-year card) [IARC 2024].
22. About 2.6 million deaths a year worldwide, nearly 1 in every 20 deaths (Day 3 video, scene 11) [WHO 2024].
23. In Europe, about half of alcohol-caused cancers come from light or moderate drinking (Day 3, fact card 5) [WHO 2023].
24. Healing over days, weeks, months and years (Day 3 video, scene 13, and fact cards 1 to 4) [NHS] [NIAAA] [WHO 2023].
25. Day 6 video, scene 3 no longer says how long a craving lasts. No time claim to check.
26. Sleep is deeper and more restful after a few weeks without alcohol (screen 6.3) [NIAAA].
27. Sleep habits: same wake time, no screens 1 hour before bed, no caffeine after 2 pm, get up after 20 minutes awake (screen 6.3) [NHS].
28. Alcohol and many stop-drinking medicines are a dangerous mix (screen 7.0) [NHS].
29. Mild withdrawal signs (shakes, sweats, fast heartbeat, bad sleep) are common in the first days (screen 7.7, Emergency screen) [NHS].
30. Danger signs are most common in the first few days after the last drink (screen 7.7, Emergency screen) [NHS].
31. Withdrawal signs are often worst in the first 3 days, then ease for most people, and danger signs still need watching all week (timeline, 3-day card) [NHS].
32. Body healing timeline: all 12 cards (After Day 7, Body healing timeline) [NHS] [NIAAA] [WHO 2023] [IARC 2024].
33. After several days of heavy drinking, stopping again might be risky (Slip flow, screen 2) [NHS].
34. Fit first aid steps (Emergency screen) [NHS].
35. Lots of people slip on the way to stopping for good (Script 5, Version C) [NIAAA].
36. PHQ-2 questions, scoring and the cut-off of 3 (screen 0.3b) [Kroenke 2003].
37. Low mood has good treatments, and help does not have to wait until drinking stops (screen 0.3b) [NHS].
38. Alcohol makes thoughts of self-harm stronger and acting on them more likely (crisis card) [NICE NG225] [WHO 2014].
39. Using other drugs as well as alcohol makes stopping riskier (screen 0.4b, Question 9 line) [NIDA].
40. Sleep usually gets better within a few weeks of stopping (screen 6.3, 3-night message) [NIAAA].
41. Poor sleep after stopping has good treatments, and most don't need sleeping pills (screen 6.3, 2-week message) [AASM 2017].
42. Stopping all at once is hard on the body and the baby for pregnant women who drink a lot (screen 0.4b, pregnancy line) [NICE CG115].
43. Pregnant women who are not dependent are safe to stop drinking at once, and are advised not to drink at all (screen 0.4b, `pregnant_stop_now`) [NHS].
44. Pregnant women who are dependent need medical help to stop (screen 0.4b, `pregnant_dependent`) [NICE CG115].
