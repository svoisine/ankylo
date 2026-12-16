/**
 * fetches landing-page featured through TanStack Query
 * 
 * Why wrap API client into a hook:
 *  - caches the response for the configured staleTime (5min from main.tsx)
 *  - deduplicates concurrent calls (if two components mount and both call
 *     this hook, only ONE network request fires)
 *  - provies loading/error/success sates without manual useState bookkeeping
 *  - when the real backend is ready, no component code changes - the API
 *     client flips its USE_MOCKS flag and this hook keeps working
 * 
 *  the queryKey is TanStack Query's cache identifier. Two hook calls with
 *  the same queryKey is share a chache entry. Changing the key (e.g. different
 *  sport) means a fresh entry.
 */

import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import type { Sport } from '../types/api';


export function useFeaturedPlayers(sport: Sport = 'nfl') {
    return useQuery({
        queryKey: ['players', 'featured', sport],
        queryFn: () => api.getFeaturePlayers(sport),
    });
}