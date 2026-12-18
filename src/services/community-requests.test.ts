import { buildRequest } from '@/logic/community-signup';
import { getState, resetState, setState } from '@/store';

import { communityRequests } from './community-requests';

beforeEach(() => {
  resetState();
  setState({ consentAt: 1 });
});

const make = (id: string) => buildRequest({ id, name: 'Sam', phone: '+971501234567', country: 'AE', group: 'mixed', now: 10 });

it('saves, lists and marks records synced', () => {
  expect(communityRequests.list()).toEqual([]);
  communityRequests.save(make('a'));
  communityRequests.save(make('b'));
  expect(communityRequests.list()).toHaveLength(2);
  expect(communityRequests.unsynced().map((r) => r.id)).toEqual(['a', 'b']);
  communityRequests.markSynced(['a'], 99);
  expect(communityRequests.unsynced().map((r) => r.id)).toEqual(['b']);
  expect(getState().communityRequests?.find((r) => r.id === 'a')?.syncedAt).toBe(99);
});
