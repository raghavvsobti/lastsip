# UX and visual audit (v1 build, before the overhaul)

Method: every screen rendered from the web export at 390 x 844 (`scripts/screens.mjs`, shots in `docs/screens/before/`), read against the code, and scored against `expo-native-ui`, `expo-ui`, `expo-animation`, `expo-design-system`, impeccable (craft floor, native audit) and unslop. The owner's verdict on the first APK was "looks like a dummy app, AI made; the inputs, the feel, the UX are bad". The audit agrees.

## Direction for the fix

- **Product**: a one-lesson-a-day, 7-day program that helps adults stop drinking, then keeps them steady with scripts, SOS and check-ins.
- **Character**: steady, warm, unhurried.
- **World**: early light through a kitchen window. Sand, tea, a calm sea at dawn. The canvas already draws this world.
- **Moments**: the Today card (the day's canvas illustration with the 7-day ring), day-complete and celebration (a soft dawn glow and the medal), the healing timeline.
- **Signature**: the sunrise inside the drop (the logo mark), used as the day medal and the progress ring. Nowhere else.

## Scores (impeccable native audit)

| # | Dimension | Before | Key finding |
|---|---|---|---|
| 1 | Accessibility | 2 | Labels exist, but many targets are under 48 dp (date boxes, strip days, rows' action words) and long walls of 16 pt text with weak hierarchy |
| 2 | Performance | 3 | Fine, but every store read re-rendered whole screens |
| 3 | Appearance & theming | 2 | Tokens exist, but dark mode is a near-inversion; flat cards everywhere; one shadow everywhere |
| 4 | Platform conformance | 2 | Web-shaped controls: three bare text boxes for a date, radio lists as text boxes, no pressed feedback beyond opacity, no haptics |
| 5 | Adaptivity | 3 | Keyboard avoidance only at screen level; buttons scroll away on long steps |
| **Total** | | **12/20** | **Acceptable, significant work needed** |

## Findings

### P0 / P1

- **[P1] Primary action scrolls away.** On every long lesson step (Welcome, 0.4b, calculator, numbers) the main button sits at the end of the scroll, often off screen. Fix: one-question-per-screen layout with the primary button pinned in the thumb zone (`StepLayout`).
- **[P1] Date of birth is three bare boxes.** Tiny, no picker, no validation tone. Fix: native date picker in a large tile (spinner on iOS, calendar on Android), web fallback.
- **[P1] Answers look like disabled text fields.** `Choice` is a white box with a 2 pt border and no pressed or selected motion. Fix: option cards with a leading radio/check mark, tinted selected state, spring press, haptic selection.
- **[P1] Multi-select is a long stack of full-width boxes** (triggers, slip causes, evening plan). Fix: wrapping chips.
- **[P1] Numbers are typed into plain boxes.** Drinks per week has no stepper, money has no currency, times look like text. Fix: steppers for counts, currency-prefixed money field, time tiles that open the native picker.
- **[P1] No feel.** No step transitions, no press scale, no haptics, no celebration. Fix: Reanimated step transitions, spring press feedback, haptics on answers and day complete, a dawn glow on day complete and badges, all off under Reduce Motion.
- **[P1] Home has no pulse.** After Day 7 it is four similar cards; during the program the days-free counter, money and progress ring are missing. Fix: hero Today card with the day's illustration and ring; after Day 7 a large days-free figure with money and drinks beside it; reasons strip; SOS always visible.

### P2

- **[P2] Flat, same-size cards everywhere** (Profile, Tools, Progress). Generic list look. Fix: grouped sections with hairlines (settings-style groups), one raised hero per screen, larger radius only where it carries meaning.
- **[P2] Type hierarchy is flat.** Titles 30 pt medium, everything else 16-17 pt. Fix: display 34/600 for screen titles, 22 headings, 17 body, small labels 14/500; reading screens get 19 pt with 1.5 line height.
- **[P2] Canvas illustrations unused.** The app draws one generic sunrise on every day. Fix: bring the canvas SVGs (welcome, body, night sky, coins, window, waves, the last sip, celebration rings) into Home, lesson headers, Day 7 and celebrations.
- **[P2] Inputs lack focus and validation states.** Fix: 2 pt teal focus ring, label above, helper below, validation as a calm amber note.
- **[P2] Badges all look identical.** Fix: earned medals in apricot, locked ones as soft outlines with the countdown.
- **[P2] SOS is sparse and cold.** Fix: calm wave backdrop, script line as large readable text, clear pause control.
- **[P2] Dark mode looks inverted.** Fix: deep ink surfaces with tonal steps, warm sand text, illustrations kept in their own colours.

### P3

- Tab bar on web renders at the top (web fallback only); a web-only bottom tab layout is used for screenshots.
- The video offline overlay stacks text over the poster's own text. Fix: poster on top, message in a calm card under it.

## Systemic issues

- Controls were built as styled boxes, not as components with states (pressed, selected, focused, disabled).
- Every step put its own button inline, so layout and reachability varied per screen.
- Decorative richness was spread thin (one sunrise everywhere) instead of one strong moment per screen.

## What already worked

- Approved copy is exact and tested; rule logic is solid.
- Warm sand / deep teal / apricot palette and the Bricolage + Figtree pairing are right; they needed hierarchy, not replacement.
- The emergency screen's red header is clear and calm.

## After the fix

See the bottom of this file for the after scores and `docs/screens/after/`.

## Status after the finishing pass

PR #1 (Skia hero art, native pickers, typography and palette, video fallback, step progress, emergency, SOS, age gate) supplies the visual direction; this pass adds only what was still missing.

Done: pinned primary button, option cards, chips, steppers, currency field, native date and time pickers, step transitions, press scale, haptics, celebration (Reduce Motion aware), regrouped Profile, Home hero with ring, dark palette, big Yes/No and True/False answer tiles (`Segmented`), return-key chaining in the reasons, contact and goal forms, smoothed signature pad with a baseline.

Open: sliders (the approved copy has no 0 to 10 question), a gesture-handler signature pad (PanResponder is kept), illustrations for text-only lesson steps and secondary screens (mentor, story, rules, clinics). Screenshots: `docs/screens/after/` from `scripts/screens.mjs` and `scripts/screens-lessons.mjs`.
