/**
 * fetches the "when was the data last updated" metadata for the footer
 * and the hero pill. Single qlobal query - the key has no parameters
 * because freshness is the same regardless of which page you're on.
 * 
 * one of the queries that would benefit form a longer staleTime
 * eventually (freshness chagnes only when the ETL runs - weekly during
 * season, monthly off-season). Default 5-min stale is fine for now;
 * tune later if we see unnecessary refetches
 */

import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';

export function useDataFreshness() {
    return useQuery({
        queryKey: ['data-freshness'],
        queryFn: () => api.getDataFreshness(),
    });
}