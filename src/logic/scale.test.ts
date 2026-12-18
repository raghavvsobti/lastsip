import { scaleMovement, scaleTilt, showsMedicineHelps } from './scale';

describe('scale movement (6.0)', () => {
  it.each([
    ['gives', 'takes', 'takes'],
    ['gives', 'even', 'takes'],
    ['unsure', 'takes', 'takes'],
    ['even', 'takes', 'takes'],
    ['takes', 'takes', 'same'],
    ['even', 'unsure', 'same'],
    ['unsure', 'even', 'same'],
    ['gives', 'gives', 'same'],
    ['takes', 'even', 'gives'],
    ['takes', 'gives', 'gives'],
    ['even', 'gives', 'gives'],
    ['unsure', 'gives', 'gives'],
  ] as const)('Day 2 %s, Day 6 %s -> %s', (d2, d6, out) => {
    expect(scaleMovement(d2, d6)).toBe(out);
  });

  it('treats a missing Day 2 answer as the same', () => {
    expect(scaleMovement(undefined, 'takes')).toBe('same');
  });
});

describe('6.3f audience', () => {
  it('shows for AUDIT-C 5 or more, a dependence route, or D.5', () => {
    expect(showsMedicineHelps({ auditScore: 4, route: 'safe' })).toBe(false);
    expect(showsMedicineHelps({ auditScore: 5, route: 'safe' })).toBe(true);
    expect(showsMedicineHelps({ route: 'withdrawal' })).toBe(true);
    expect(showsMedicineHelps({ route: 'medicine' })).toBe(true);
    expect(showsMedicineHelps({ route: 'check', d5Shown: true })).toBe(true);
    expect(showsMedicineHelps({})).toBe(false);
  });
});

describe('2.2d scale picture', () => {
  it('tips toward the heavier side, within three steps', () => {
    expect(scaleTilt([])).toBe(-1);
    expect(scaleTilt([1])).toBeLessThan(0);
    expect(scaleTilt([3, 3, 3])).toBe(3);
    expect(scaleTilt([3, 3, 3, 3, 3, 3, 3])).toBe(3);
    expect(scaleTilt([3, 2])).toBeGreaterThan(0);
    expect(scaleTilt([2])).toBeLessThanOrEqual(0);
  });
});
