/** State changes for the screens after Day 7 (workstream E). Each one is a small, named update. */
import { getState, setState } from './index';
import type { AppState } from './state';

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export const eActions = {
  /** O9 "Save my firsts". A dated first also creates an `events[]` row (day-before push, morning-of card). */
  saveFirsts(rows: { label: string; date: string | null; ifThen: string }[]) {
    const items = rows.map((r) => ({ id: uid(), label: r.label, date: r.date, ifThen: r.ifThen, outcome: '' }));
    setState((s) => ({
      firsts: [...s.firsts.filter((f) => !items.some((i) => i.label === f.label && f.outcome === '')), ...items].slice(-60),
      events: [
        ...s.events,
        ...items.filter((i) => i.date).map((i) => ({ id: uid(), type: i.label, date: i.date!, risk: null, plan: null, outcome: null as null, helped: '', firstId: i.id })),
      ].slice(-60),
    }));
    return items;
  },
  /** O9.3: "Easier than I thought" or "Hard, but I didn't drink" (`outcome` is the answer, with what helped). */
  answerFirst(id: string, outcome: string) {
    setState((s) => ({
      firsts: s.firsts.map((f) => (f.id === id ? { ...f, outcome } : f)),
      events: s.events.map((e) => (e.firstId === id ? { ...e, outcome: 'plan' as const } : e)),
    }));
  },
  saveValues(rows: { value: string; action: string; notDrinkingHelps: number }[]) {
    const at = Date.now();
    setState({ values: rows.map((r) => ({ value: r.value, action: r.action, notDrinkingHelps: r.notDrinkingHelps > 3, at })) });
  },
  saveRelapsePlan(plan: { who: string; twoDays: string; signs: string }) {
    setState({ relapsePlan: { ...plan, at: String(Date.now()) } });
  },
  /** M6. */
  saveIdentityLine(line: string) {
    setState({ identityLine: line.trim().slice(0, 120) });
  },
  /** M8. */
  saveBigDayKit(kit: { who: string; where: string; first: string }) {
    setState({ bigDayKit: { ...kit, at: Date.now() } });
  },
  /** First weekend slider. */
  saveFirstWeekend(score: number) {
    setState({ firstWeekendMorning: score });
  },
  /** "Got it", "Not now" and other taps that close a Home card. */
  closeCard(id: string) {
    setState((s) => ({ homeCardsDone: { ...s.homeCardsDone, [id]: Date.now() } }));
  },
  markShown(map: 'homeCardsShown' | 'monthlyShown', id: string) {
    setState((s) => (s[map]?.[id] ? {} : { [map]: { ...s[map], [id]: Date.now() } } as Partial<AppState>));
  },
  setDatingTips(on: boolean) {
    setState({ datingTips: on });
  },
  setGuideInvite(patch: NonNullable<AppState['guideInvite']>) {
    setState((s) => ({ guideInvite: { ...s.guideInvite, ...patch } }));
  },
  setGuideStatus(status: 'none' | 'training' | 'active' | 'paused') {
    setState((s) => ({ guide: { ...s.guide, status } }));
  },
  setMentorInvite(patch: NonNullable<AppState['mentorInvite']>) {
    setState((s) => ({ mentorInvite: { ...s.mentorInvite, ...patch } }));
  },
  setAnniversaryPlan(text: string) {
    setState({ anniversaryPlan: text.trim().slice(0, 200) });
  },
  getState,
};
