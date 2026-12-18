import { dev, pending } from './app-strings';

/** Owner style for the account strings: simple words, short sentences, no em dashes, no semicolons. */
const BANNED = ['can', 'may', 'just', 'that', 'very', 'really', 'actually', 'could', 'maybe'];

function strings(v: unknown): string[] {
  if (typeof v === 'string') return [v];
  if (v && typeof v === 'object') return Object.values(v).flatMap(strings);
  return [];
}

describe('account strings', () => {
  const all = [...strings(pending.auth), dev.savedCopies, dev.noSavedCopies, dev.restore, dev.copyFromPhone, dev.copyFromAccount];
  it('has strings', () => expect(all.length).toBeGreaterThan(30));
  it.each(all)('follows the owner style: %s', (text) => {
    expect(text).not.toMatch(/[\u2014\u2013;]/);
    const words = text.toLowerCase().match(/[a-z']+/g) ?? [];
    for (const w of BANNED) expect(words).not.toContain(w);
  });
});
