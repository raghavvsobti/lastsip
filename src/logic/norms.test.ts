import { normsPercentile, showsNormsCard, usDrinksPerWeek } from './norms';

describe('0.6r norms table', () => {
  it('converts 10 g drinks to US 14 g drinks', () => {
    expect(usDrinksPerWeek(14)).toBe(10);
    expect(usDrinksPerWeek(0)).toBe(0);
  });

  it('takes the last row whose top value is below the number', () => {
    expect(normsPercentile(0)).toBe(28);
    expect(normsPercentile(1.4)).toBe(28); // exactly 1 US drink: no row is below it
    expect(normsPercentile(1.5)).toBe(58); // 1.07 US drinks: row 1 is below
    expect(normsPercentile(14)).toBe(86); // exactly 10 US drinks: row 9 (86) is the last below
    expect(normsPercentile(14.4)).toBe(87); // just over 10: row 10
    expect(normsPercentile(21)).toBe(90); // 15 US drinks: row 14 (90)
    expect(normsPercentile(22)).toBe(91); // 15.7 US drinks: row 15 (91)
    expect(normsPercentile(200)).toBe(99);
  });

  it('never goes down as drinks go up', () => {
    let last = 0;
    for (let d = 0; d < 150; d += 0.5) {
      const p = normsPercentile(d);
      expect(p).toBeGreaterThanOrEqual(last);
      last = p;
    }
  });

  it('shows only when the flag is on, AUDIT-C is 3+, not already stopped and the percentile is 67+', () => {
    const base = { flagOn: true, auditScore: 5, drinksPerWeek: 20 };
    expect(showsNormsCard(base)).toBe(true);
    expect(showsNormsCard({ ...base, flagOn: false })).toBe(false);
    expect(showsNormsCard({ ...base, auditScore: 2 })).toBe(false);
    expect(showsNormsCard({ ...base, alreadyStopped: true })).toBe(false);
    expect(showsNormsCard({ ...base, drinksPerWeek: 2 })).toBe(false); // 1.43 US drinks: percentile 58
    expect(showsNormsCard({ ...base, drinksPerWeek: 4 })).toBe(true); // 2.86 US drinks: 67, the lowest shown
  });

  it('gives UAE users no comparison until the advisor names a source', () => {
    const base = { flagOn: true, auditScore: 8, drinksPerWeek: 40 };
    expect(showsNormsCard({ ...base, country: 'AE' })).toBe(false);
    expect(showsNormsCard({ ...base, country: 'AE', uaeSource: 'UAE survey' })).toBe(true);
    expect(showsNormsCard({ ...base, country: 'GB' })).toBe(true);
  });
});
