/**
 * Links for source tags. The medical advisor must replace these with the exact
 * page for each fact before launch ("Facts to check before launch", 35 items).
 */
export const SOURCE_URLS: Record<string, string> = {
  WHO: 'https://www.who.int/news-room/fact-sheets/detail/alcohol',
  'WHO AUDIT': 'https://www.who.int/publications/i/item/WHO-MSD-MSB-01.6a',
  'WHO 2023': 'https://www.who.int/europe/news/item/04-01-2023-no-level-of-alcohol-consumption-is-safe-for-our-health',
  'WHO 2024': 'https://www.who.int/publications/i/item/9789240096745',
  NHS: 'https://www.nhs.uk/live-well/alcohol-advice/',
  NIAAA: 'https://www.niaaa.nih.gov/alcohols-effects-health',
  IARC: 'https://monographs.iarc.who.int/agents-classified-by-the-iarc/',
  'IARC 2024': 'https://publications.iarc.who.int/',
};

export const sourceLabel = (tag: string) => tag.replace(/ \d{4}$/, '').replace(' AUDIT', '');
