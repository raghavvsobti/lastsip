/** State changes for the screens after Day 7 (workstream E). Each one is a small, named update. */
import { getState, setState } from './index';
import type { AppState } from './state';

const uid = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export const eActions = {
  /** Day 28 / Day 84 check: the answers join `recheck[]`; Day 0 answers are never overwritten. */
  saveCheck(r: { kind: 28 | 84; phq2: number; gad2: number; auditC: number; suicide?: string }) {
    const at = Date.now();
    setState((s) => ({
      recheck: [...s.recheck, { phq2: r.phq2, gad2: r.gad2, auditC: r.auditC, at, source: r.kind === 28 ? 'day28' : 'day84', ...(r.suicide ? { suicide: r.suicide } : {}) }].slice(-20),
      checkDone: { ...s.checkDone, [r.kind === 28 ? 'd28' : 'd84']: at },
    }));
  },
  markCheckDoctor() {
    setState({ checkDoctorShown: true });
  },
  /** Day 28 "Your body numbers": the new numbers sit beside the first ones. */
  saveHealth2(h: { bp2?: string; ggt2?: number; date2?: string }) {
    setState((s) => ({ health: { ...s.health, bp2: h.bp2, ggt2: h.ggt2, date2: h.date2 } }));
  },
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
  markAfSeen() {
    setState({ afDrinksSeen: true });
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
  /** M12: the plan text, and an `events[]` row on the day the run reaches 365 free days (type `anniversary`). */
  setAnniversaryPlan(text: string, daysToAnniversary?: number) {
    setState((s) => {
      const plan = text.trim().slice(0, 200);
      if (daysToAnniversary === undefined || s.events.some((e) => e.type === 'anniversary')) return { anniversaryPlan: plan };
      const d = new Date(Date.now() + Math.max(0, daysToAnniversary) * 86_400_000);
      const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      return { anniversaryPlan: plan, events: [...s.events, { id: uid(), type: 'anniversary', date, risk: null, plan: null, outcome: null as null, helped: '', saved: true }].slice(-60) };
    });
  },
  getState,
};
