#!/usr/bin/env bash
# Installs the APK, opens it, waits, then saves logcat and a screenshot to smoke/.
# Fails if the app crashed or the first screen never appeared.
set -u
APK="$1"
PKG=$(aapt2 dump badging "$APK" 2>/dev/null | sed -n "s/package: name='\([^']*\)'.*/\1/p" || true)

[ -z "$PKG" ] && PKG=app.lastsip.mobile
mkdir -p smoke
adb install -r "$APK" || exit 1
adb logcat -c
adb shell monkey -p "$PKG" -c android.intent.category.LAUNCHER 1
sleep 45
adb exec-out screencap -p > smoke/screen-45s.png
adb shell uiautomator dump /sdcard/ui.xml >/dev/null 2>&1 && adb pull /sdcard/ui.xml smoke/ui.xml >/dev/null 2>&1
adb logcat -d > smoke/logcat-full.txt
grep -E "ReactNativeJS|AndroidRuntime|FATAL|JavascriptException|Hermes|ReactNative|expo|Skia|E/" smoke/logcat-full.txt | tail -400 > smoke/logcat-app.txt
echo "--- app log tail ---"; tail -120 smoke/logcat-app.txt
PID=$(adb shell pidof "$PKG" | tr -d '\r')
echo "package=$PKG pid=$PID"
if [ -z "$PID" ]; then echo "::error::App is not running after 45 s (crashed)."; exit 1; fi
if grep -q "How old are you" smoke/ui.xml 2>/dev/null; then echo "First screen is visible."; exit 0; fi
echo "::error::First screen did not appear after 45 s (stuck on splash?)."; exit 1
