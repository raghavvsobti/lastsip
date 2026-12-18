import { DIAL_CODES, dialFor, isE164, toE164 } from './phone';

describe('isE164', () => {
  it.each(['+971501234567', '+447911123456', '+12025550123', '+919876543210'])('accepts %s', (v) => expect(isE164(v)).toBe(true));
  it.each(['', '971501234567', '+0501234567', '+12345', '+1234567890123456', '+97150 123', '+97150abc4567', '++971501234567'])('rejects %s', (v) => expect(isE164(v)).toBe(false));
});

describe('toE164', () => {
  it('joins the dial code and a national number', () => {
    expect(toE164('971', '50 123 4567')).toBe('+971501234567');
    expect(toE164('+971', '(50) 123-4567')).toBe('+971501234567');
  });
  it('drops the leading trunk zero', () => {
    expect(toE164('971', '0501234567')).toBe('+971501234567');
    expect(toE164('44', '07911 123456')).toBe('+447911123456');
  });
  it('accepts a full number with plus or 00', () => {
    expect(toE164('971', '+44 7911 123456')).toBe('+447911123456');
    expect(toE164('971', '0044 7911 123456')).toBe('+447911123456');
  });
  it('rejects empty, short and long input', () => {
    expect(toE164('971', '')).toBeNull();
    expect(toE164('971', '12')).toBeNull();
    expect(toE164('971', '1234567890123456')).toBeNull();
    expect(toE164('', '501234567')).toBeNull();
    expect(toE164('971', 'abc')).toBeNull();
  });
});

describe('dialFor', () => {
  it('finds a region and falls back to the default', () => {
    expect(dialFor('gb').dial).toBe('44');
    expect(dialFor('ZZ').iso).toBe('AE');
    expect(dialFor(null).iso).toBe('AE');
  });
  it('has unique region codes', () => {
    expect(new Set(DIAL_CODES.map((d) => d.iso)).size).toBe(DIAL_CODES.length);
  });
});
