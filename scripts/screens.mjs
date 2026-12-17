#!/usr/bin/env node
/**
 * Renders key screens from the web export at 390x844 for design review.
 *   npx expo export -p web --output-dir dist-web
 *   node scripts/screens.mjs <out-folder> [--dark]
 * Needs Playwright (`npm i -g playwright && npx playwright install chromium`).
 * Native-only parts (video, native tabs) show their web fallback; that is fine for review.
 */
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdirSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch { playwright = require('/opt/npm-tools/node_modules/playwright'); }

const root = resolve('dist-web');
const out = resolve(process.argv[2] ?? 'docs/screens/after');
const dark = process.argv.includes('--dark');
const only = process.argv.find((a) => a.startsWith('--only='))?.slice(7);
mkdirSync(out, { recursive: true });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf', '.json': 'application/json', '.svg': 'image/svg+xml' };
const server = createServer((req, res) => {
  const p = decodeURIComponent(req.url.split('?')[0]);
  let f = join(root, p);
  if (!existsSync(f) || p === '/' || !extname(p)) f = join(root, 'index.html');
  res.writeHead(200, { 'content-type': TYPES[extname(f)] ?? 'application/octet-stream' });
  res.end(readFileSync(f));
}).listen(8765);

const H = 3600e3, D = 24 * H, now = Date.now();
const base = { version: 1, doctor: {}, reasons: [], program: { completedAt: {}, stepReached: {} }, triggers: [], voice: 'female', bankedFreeDays: 0, bestStreakDays: 0, slips: [], checkIns: [], milestonesSeen: [], settings: { privateNotifications: true, reminders: { morning: true, trigger: true, night: true, checkIn: true } }, coach: { messages: [], ratings: [] }, buddy: { status: 'none' }, scriptPlays: 0 };
const numbers = { drinksPerWeek: 21, costPerDrink: 30, drinkingTime: '19:00', wakeTime: '07:00', bedTime: '23:00' };
const done = (n, t0) => Object.fromEntries(Array.from({ length: n + 1 }, (_, i) => [i, t0 + i * 13 * H]));
const S = {
  fresh: {},
  onboarded: { consentAt: now },
  day3: { consentAt: now - 4 * D, reasons: ['my kids', 'my sleep'], numbers, route: 'safe', program: { completedAt: done(2, now - 3 * D), stepReached: {} } },
  waiting: { consentAt: now - 2 * D, reasons: ['my kids'], numbers, route: 'safe', program: { completedAt: { 0: now - 2 * H }, stepReached: {} } },
  day4: { consentAt: now - 5 * D, reasons: ['my kids', 'my sleep'], numbers, route: 'safe', program: { completedAt: done(3, now - 4 * D), stepReached: {} } },
  after: { consentAt: now - 30 * D, reasons: ['my kids', 'my sleep'], numbers, route: 'safe', goal: { text: 'A family trip', price: 6000 }, program: { completedAt: done(7, now - 20 * D), stepReached: {} }, freeSince: now - 12 * D - H, bestStreakDays: 12, milestonesSeen: [1, 3, 7] },
};
const shots = [
  ['01-age', '/age', 'fresh'],
  ['02-consent', '/consent', 'fresh'],
  ['03-home-day0', '/', 'onboarded'],
  ['04-day0-welcome', '/lesson/0', 'onboarded'],
  ['05-home-waiting', '/', 'waiting'],
  ['06-home-day3', '/', 'day3'],
  ['07-lesson-list-day3', '/day/3', 'day3'],
  ['08-day3-video', '/lesson/3', 'day3'],
  ['09-day4-calculator', '/lesson/4', 'day4'],
  ['10-sos', '/sos', 'after'],
  ['11-emergency', '/emergency', 'after'],
  ['12-home-after', '/', 'after'],
  ['13-progress', '/progress', 'after'],
  ['14-timeline', '/timeline', 'after'],
  ['15-badges', '/badges', 'after'],
  ['16-tools', '/tools', 'after'],
  ['17-profile', '/profile', 'after'],
  ['18-check-in', '/check-in', 'after'],
  ['19-community', '/community', 'after'],
  ['20-numbers', '/numbers', 'day3'],
  ['21-breathing', '/breathing', 'after'],
];

const browser = await playwright.chromium.launch({ executablePath: existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: dark ? 'dark' : 'light', reducedMotion: 'reduce' });
for (const [name, route, state] of shots) {
  if (only && !name.includes(only)) continue;
  const page = await ctx.newPage();
  page.on('pageerror', (e) => console.error(name, 'pageerror', e.message));
  await page.goto('http://localhost:8765/');
  await page.evaluate((s) => { localStorage.clear(); if (s) localStorage.setItem('lastsip.state.v1', JSON.stringify(s)); }, Object.keys(S[state]).length ? { ...base, ...S[state] } : null);
  await page.goto(`http://localhost:8765${route}`);
  await page.waitForTimeout(1800);
  const file = join(out, `${name}${dark ? '-dark' : ''}.png`);
  await page.screenshot({ path: file });
  await page.close();
  console.log('shot', file);
}
await browser.close();
server.close();
