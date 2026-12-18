/**
 * Where WhatsApp group join requests are kept. Today they stay in the local store.
 * A future backend or CRM sync reads `unsynced()`, pushes the records and calls `markSynced`.
 * Swap the implementation behind this interface. Screens do not change.
 */
import { cleanRequests, unsynced, type JoinRequest } from '@/logic/community-signup';
import { getState, setState } from '@/store';

export interface CommunityRequestRepository {
  save(request: JoinRequest): void;
  list(): JoinRequest[];
  unsynced(): JoinRequest[];
  markSynced(ids: readonly string[], at?: number): void;
}

export const communityRequests: CommunityRequestRepository = {
  save: (request) => setState((s) => ({ communityRequests: [...cleanRequests(s.communityRequests), request] })),
  list: () => cleanRequests(getState().communityRequests),
  unsynced: () => unsynced(cleanRequests(getState().communityRequests)),
  markSynced: (ids, at = Date.now()) =>
    setState((s) => ({ communityRequests: cleanRequests(s.communityRequests).map((r) => (ids.includes(r.id) ? { ...r, syncedAt: at } : r)) })),
};
