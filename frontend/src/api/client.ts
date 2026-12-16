/**
 * single boundary between frontend and what's providing the data
 * 
 * all data fetching hook imports from here; not from mocks or from fetch
 * one file that knows whetch we're using mocks or calling the real backend
 * 
 * swap behavior with USE_MOCKS flag:
 *  - true -> every function returns mock data
 *  - false -> every function hits the real backend via fetch
 * 
 * when Rust backend is done:
 *  - Flip USE_MOCKS to false
 *  - Set VITE_API_BASE_URL in .env to point at the backend
 *  - Delete the mock branch of of each function
 *  - delete src/mocks/
 * 
 * keep function signatures stable; internal implementation changes freely
 */

import type {
    FeaturedPlayersResponse,
    DataFreshnessResponse,
    PlayerPageResponse,
    StatsRangeResponse,
    ComparePlayersResponse,
    PlayerIndexItem,
    Sport,
} from '../types/api';

import { mockApi } from '../mocks/data';

const USE_MOCKS = true;

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000';

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
    const url = `${API_BASE_URL}${path}`;
    const res = await fetch(url, {
        ...init,
        headers: {
            'Content-Type': 'application/json',
            ...(init?.headers ?? {})
        },
    });

    if (!res.ok) {
        let message = res.statusText;
        try {
            const body = await res.json();
            if (body?.detail) message = body.detail;
        } catch {
            // response wasn't JSON; keep status test as the message
        }
        throw new Error(`API ${res.status}: ${message}`);
    }

    return res.json() as Promise<T>;
}

// public API 

export const api = {

    // landing page featured players
    getFeaturePlayers: (sport: Sport = 'nfl'): Promise<FeaturedPlayersResponse> => {
        if (USE_MOCKS) return mockApi.getFeaturedPlayers(sport);
        return apiFetch(`/api/v1/players/featured?sport=${sport}&limit=8`);
    },

    // last ETL run timestamp for the footer and hero pill
    getDataFreshness: (): Promise<DataFreshnessResponse> => {
        if (USE_MOCKS) return mockApi.getDataFreshness();
        return apiFetch('/api/v1/data-freshness');
    },

    // full player page: profile + current season + history
    getPlayer: (playerId: string): Promise<PlayerPageResponse> => {
        if (USE_MOCKS) return mockApi.getPlayer(playerId);
        return apiFetch(`/api/v1/players/${playerId}`);
    },

    // stats for a player over any time range
    getPlayerStats: (
        playerId: string,
        opts: {
            season_start: number;
            season_end: number;
            week_start?: number;
            week_end?: number;
            include_playoffs?: boolean;
            display_mode?: 'totals' | 'averages';
        }
    ): Promise<StatsRangeResponse> => {
        if (USE_MOCKS) return mockApi.getPlayerStats(playerId, opts);
        const params = new URLSearchParams();
        params.set('season_start', String(opts.season_start));
        params.set('season_end', String(opts.season_end));
        if (opts.week_start != null) params.set('week_start', String(opts.week_start));
        if (opts.week_end != null) params.set('week_end', String(opts.week_end));
        if (opts.include_playoffs != null)
            params.set('include_playoffs', String(opts.include_playoffs));
        if (opts.display_mode) params.set('display_mode', opts.display_mode);
        return apiFetch(`/api/v1/players/${playerId}/stats?${params}`);
    },

    // compare two players over independent time ranges
    comparePlayers: (p1Id: string, p2Id: string): Promise<ComparePlayersResponse> => {
        if (USE_MOCKS) return mockApi.comparePlayers(p1Id, p2Id);
        const params = new URLSearchParams({
            player1_id: p1Id,
            player2_id: p2Id,
            sport: 'nfl',
        });
        return apiFetch(`/api/v1/compare/players?${params}`);
    },

    // autocomplete-style player search
    searchPlayers: (query: string, sport: Sport = 'nfl'): Promise<PlayerIndexItem[]> => {
        if (USE_MOCKS) return mockApi.searchPlayers(query, sport);
        const params = new URLSearchParams({ q: query, sport });
        return apiFetch(`/api/v1/players/serach?${params}`);
    },
};