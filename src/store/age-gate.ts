// Only a transient pass to the consent screen. Never persist the date of birth.
let passed = false;

export function passAgeCheck() {
  passed = true;
}

export function hasPassedAgeCheck() {
  return passed;
}

export function resetAgeCheck() {
  passed = false;
}
