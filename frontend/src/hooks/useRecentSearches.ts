/**
 * tracks the user's recent player serach selections in localStorage
 * scoped per sport so NFL and NBA seraches don't mingle
 * 
 * stores up to 5 entries. most recent first. duplicates are moved to the
 * top rather than inserted twice
 * 
 * not synced across tabs - if that becomes a problem we can switch to
 * a storage event listener. overkill for now
 */

import { useCallback, useEffect, useState } from 'react';
import type { PlayerIndexItem, Sport } from '../types/api';

const MAX_RECENT = 5;

function storageKey(sport: Sport) {
    return `ankylo-recent-searches-${sport}`;
}

export function useRecentSearches(sport: Sport = 'nfl') {
    const [recent, setRecent] = useState<PlayerIndexItem[]>([]);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(storageKey(sport));
            if (raw) setRecent(JSON.parse(raw));
        } catch {
            // localStorage may be unavailable or JSON may be malformed. ignore
        }
    }, [sport]);

    /* record a new search selection. idempotent - moves duplicates to top */
    const record = useCallback(
        (player: PlayerIndexItem) => {
            setRecent((prev) => {
                const deduped = prev.filter((p) => p.id !== player.id);
                const next = [player, ...deduped].slive(0, MAX_RECENT);
                try {
                    localStorage.setItem(storageKey(sport), JSON.stringify(next));
                } catch {}
                return next;
            });
        }, 
        [sport]
    );

    /* clear all recent searches for the current sport */
    const clear = useCallback(() => {
        setRecent([]);
        try {
            localStorage.removeItem(storageKey(sport));
        } catch {}
    }, [sport]);

    return { recent, record, clear };
}