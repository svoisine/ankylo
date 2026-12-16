/**
 * 
 * debounce player serach backed by TanStack Query
 * 
 * - debounce the raw query by 200ms before sending to the API
 * - only fires when query length >= 2 (saves empty/single-char calls)
 * - caches by debounced query, so re-typing the same thing is instant
 * - returns a disabled query state otherwise (data: undefined, isLoading: false)
 */

import { useQuery } from "@tanstack/react-query";
import { api } from '../api/client';
import type { Sport } from '../types/api';
import { useDebounceValue } from "./useDebounceValue";

export function usePlayerSearch(query: string, sport: Sport = 'nfl') {
    const debounced = useDebounceValue(query, 200);
    const enabled = debounced.trim().length >= 2;

    return useQuery({
        queryKey: ['players', 'search', sport, debounced],
        queryFn: () => api.searchPlayers(debounced, sport),
        enabled,
        staleTime: 60 * 1000, // cache result for 1 minutes
    })
}