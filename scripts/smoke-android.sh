#!/usr/bin/env bash
# Emulator smoke test. Installs the APK (built with EXPO_PUBLIC_SMOKE_SEED=1, so it
# starts as a user who finished Day 0), opens it, then opens every screen by deep
# link. Fails on a crash, on the "Something went wrong" screen, or on a JS error.
# Saves a screenshot per screen and the logcat to smoke/.
set -u
set -f  # routes contain "?"; never glob them
APK="$1"
PKG=app.lastsip.mobile
mkdir -p smoke/screens
adb install -r "$APK" || exit 1
adb logcat -c
fail=0

check() {
  local name="$1" file
  file="smoke/screens/$(echo "$name" | tr '/[]?=' '_____').png"
  adb exec-out screencap -p > "$file"
  adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1
  adb pull /sdcard/ui.xml smoke/ui.xml >/dev/null 2>&1
  if [ -z "$(adb shell pidof $PKG | tr -d '\r')" ]; then
    echo "::error::CRASH on $name"; fail=1
    adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1; sleep 8
  elif grep -q "Something went wrong" smoke/ui.xml; then
    msg=$(grep -o 'text="[^"]*"' smoke/ui.xml | sed -n '2p')
    echo "::error::ERROR SCREEN on $name: $msg"; fail=1
  else
    echo "ok  $name"
  fi
}

adb shell monkey -p $PKG -c android.intent.category.LAUNCHER 1 >/dev/null 2>&1
sleep 25
check "launch"
# Before Day 7 the tab bar shows Home, Community and Profile only (exact label match).
for t in Progress Tools; do
  if grep -q "text=\"$t\"" smoke/ui.xml; then echo "::error::Tab $t is visible before Day 7"; fail=1; fi
done

ROUTES="/ auth /progress /community /tools /profile badges breathing clinics coach coach/book coach/rate contact crisis dev doctor doctor-help doctor-summary help-someone emergency evening-plan goal groups/join groups/rules mentor milestone no-line numbers reasons record script sleep slip sos story timeline unwell check-in"
for d in 0 1 2 3 4 5 6 7; do ROUTES="$ROUTES day/$d lesson/$d"; done
# Version 3 safety routes with their query variants.
ROUTES="$ROUTES good-buddy af-drinks monthly day28-check day28-check?kind=84 milestone?day=14 milestone?day=180 milestone?day=-100 first-weekend guide-invite monthly/m4 monthly/m5 monthly/m6 monthly/m7 monthly/m8 monthly/m9 monthly/m10 monthly/m11 monthly/m12 ongoing/firsts ongoing/values-check ongoing/relapse-plan ongoing/firsts?item=first-weekend doctor?date=1 crisis?from=setup crisis?from=slip check-in?body=1 clinics?from=doctor sam sam?from=day30 slip?step=what slip?step=plan"
# Daily and ongoing exercises (content/exercises_v2.md).
ROUTES="$ROUTES diary wait-timer one-hour shopping-list doctor-card my-lines first-weeks medicine"
# Version 3 personal screens (engineer B and D): My Day 7, My health numbers, My promise.
ROUTES="$ROUTES my-day7 health-numbers my-promise"
for x in 0.5d 1.3b 2.2b 3.3b 4.3b 5.3b 6.3b 7.7b; do ROUTES="$ROUTES exercise/$x"; done
for x in urge-surf sleep-reset sleep-log sleep-result thought-check good-things good-thing event-planner event-after decision-chain problem-solver problem-review look-back; do ROUTES="$ROUTES ongoing/$x"; done
for r in $ROUTES; do
  path="${r#/}"
  adb shell "am start -W -a android.intent.action.VIEW -d 'lastsip://$path' $PKG" >/dev/null 2>&1
  sleep 5
  check "$r"
  # Leave modals and lessons so the next link starts clean.
  adb shell input keyevent KEYCODE_BACK; sleep 1
done

# After Day 7 the course is gone for good: day/1, lesson/1, day/6 and lesson/7 redirect to Home (no redo active).
# Before Day 7, /progress and /tools are hidden: the deep links above redirect to Home (that is the
# expected result, not an error). Now finish the course with the smoke-only dev link and open them for real.
adb shell "am start -W -a android.intent.action.VIEW -d 'lastsip://dev?free=7' $PKG" >/dev/null 2>&1
sleep 6
sleep 2
check "after-day7-home"  # usually a milestone modal over Home; the tab bar is checked on /tools below
for r in /progress /tools day/1 lesson/1 day/6 lesson/7 badges timeline milestone?day=7 milestone?day=60; do
  path="${r#/}"
  adb shell "am start -W -a android.intent.action.VIEW -d 'lastsip://$path' $PKG" >/dev/null 2>&1
  sleep 5
  check "after7-$r"
  if [ "$r" = "/tools" ]; then
    for t in Progress Tools; do
      if ! grep -q "text=\"$t\"" smoke/ui.xml; then echo "::error::Tab $t is missing after Day 7"; fail=1; fi
    done
  fi
  adb shell input keyevent KEYCODE_BACK; sleep 1
done

# Random taps, swipes and typing inside the app (fixed seeds, so a failure can be replayed).
for seed in 11 22 33; do
  adb shell am start -W -a android.intent.action.VIEW -d "lastsip://" $PKG >/dev/null 2>&1; sleep 3
  adb shell monkey -p $PKG -s $seed --throttle 250 --pct-syskeys 0 --pct-appswitch 0 --pct-anyevent 0 --ignore-security-exceptions 600 > "smoke/monkey-$seed.txt" 2>&1
  sleep 3
  if grep -q "CRASH\|// Monkey aborted" "smoke/monkey-$seed.txt"; then echo "::error::Monkey seed $seed: crash"; grep -A15 "CRASH" "smoke/monkey-$seed.txt" | head -30; fail=1; fi
  check "monkey-$seed"
done

adb logcat -d > smoke/logcat-full.txt
grep -E "ReactNativeJS|AndroidRuntime|FATAL|JavascriptException" smoke/logcat-full.txt > smoke/logcat-app.txt || true
if grep -qE "AndroidRuntime: FATAL|JavascriptException| E ReactNativeJS" smoke/logcat-app.txt; then
  echo "::error::JS errors or crashes in logcat:"; grep -E "FATAL|JavascriptException| E ReactNativeJS" smoke/logcat-app.txt | head -40; fail=1
fi
exit $fail
