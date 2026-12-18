import { communityLive, filterStories, forMe, readerStage, STAGES, type Story } from './community';

const story = (i: number, stage: Story['stage']): Story => ({ id: `s${i}`, name: 'A', stage, text: 't', helped: 0 });
const mk = (per: number) => STAGES.flatMap((st, k) => Array.from({ length: per }, (_, i) => story(k * 10 + i, st)));

describe('community', () => {
  it('goes live only with 16 stories and 3 in each stage', () => {
    expect(communityLive([])).toBe(false);
    expect(communityLive(mk(3))).toBe(false); // 15 stories
    expect(communityLive(mk(4))).toBe(true);
    expect(communityLive([...mk(3), ...Array.from({ length: 5 }, (_, i) => story(100 + i, 'week1'))].slice(0, 16).filter((s) => s.stage !== 'never'))).toBe(false);
  });
  it('For me puts the stage one ahead of the reader first', () => {
    const list = forMe(mk(1), 'week1');
    expect(list[0].stage).toBe('month1');
    expect(list[1].stage).toBe('week1');
  });
  it('an empty filter shows the stages around it', () => {
    const r = filterStories([story(1, 'week1'), story(2, 'month6')], 'month1', 'week1');
    expect(r.empty).toBe(true);
    expect(r.list.map((s) => s.stage).sort()).toEqual(['month6', 'week1']);
    expect(filterStories(mk(1), 'year', 'week1').empty).toBe(false);
  });
  it('maps free days to a reader stage', () => {
    expect(readerStage(5, false)).toBe('week1');
    expect(readerStage(100, false)).toBe('month1');
    expect(readerStage(200, false)).toBe('month6');
    expect(readerStage(400, false)).toBe('year');
    expect(readerStage(0, true)).toBe('never');
  });
});
