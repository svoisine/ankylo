/**
 * results panel that ppears below the SearchBar input
 * 
 * five states:
 *  1. empty query + no recent searches -> "Start typing to search"
 *  2. empty query + has recent         -> shows recent, clickable
 *  3. loading (fetching results)       -> skeleton rows
 *  4. results found                    -> clickable rows, keyboard-nav'd
 *  5. no match                         -> "No players found"
 * 
 * keyboard: arrow keys move selection (hightLightedIndex). enter commits
 * parent SearchBar owns the input and passes both query and highlighted index down
 */


import type { PlayerIndexItem } from "../../types/api";
import PositionBadge from "../player-card/PositionBadge";

interface SearchDropdwonProps {
    query: string;
    results: PlayerIndexItem[] | undefined;
    recent: PlayerIndexItem[];
    isLoading: boolean;
    highlightedIndex: number;
    onSelect: (player: PlayerIndexItem) => void;
    onHover: (index: number) => void;
}

export default function SearchDropdown({
    query,
    results,
    recent,
    isLoading,
    highlightedIndex,
    onSelect,
    onHover,
}: SearchDropdwonProps) {
    const hasQuery = query.trim().length >= 2;
    const items: PlayerIndexItem[] = hasQuery ? (results ?? []) : recent;

    return (
        <div
            id="search-results-listbox"
            role = "listbox"
            className="absolute top-full left-0 right-0 mt-2 rounded-card border border-border bg-cream shadow-lg z-30 overflow-hidden max-h-96 overflow-y-auto"
        >
            {/*
                Live region for screen reader announcements. Visually hidden.
                Announces the result count when it changes. `aria-live="polite"`
                means the announcement waits for the user to pause (unlike
                "assertive" which interrupts). Appropriate for search results —
                important but not urgent.
            */}
            <div className="sr-only" aria-live="polite" aria-atomic="true">
                {hasQuery && !isLoading && (
                    items.length === 0
                    ? `No players found for ${query.trim()}`
                    : `${items.length} player${items.length === 1 ? '' : 's'} found`
                )}
            </div>

            {/* state 1 : empty query, no recent */}
            {!hasQuery && recent.length === 0 && (
                <div className="px-4 py-4 text-sm text-ink-muted">
                    Start typing a player's name.
                </div>
            )}

            {/* state 2 : empty query, show recents */}
            {!hasQuery && recent.length > 0 && (
                <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Recent
                </div>
            )}

            {/* state 3 : loading */}
            {hasQuery && isLoading && (
                <div className="px-4 py-4 text-sm text-ink-muted">Searching...</div>
            )}

            {/* state 5 : query made, no matches */}
            {hasQuery && !isLoading && items.length === 0 && (
                <div className="px-4 py-4 text-sm text-ink-muted">
                    No palyers found for "{query.trim()}"
                </div>
            )}

            {/* state 2 & 4 : render rows */}
            {items.length > 0 && (
                <ul>
                    {items.map((player, index) => (
                        <li key={player.id}>
                            <button
                                type="button"
                                role="option"
                                aria-selected={index === highlightedIndex}
                                onClick={() => onSelect(player)}
                                onMouseEnter={() => onHover(index)}
                                className={`w-full flex items-center gap-3 px-4 py-2 text-left transition ${
                                    index === highlightedIndex
                                        ? 'bg-cream-raised'
                                        : 'hover:bg-cream-raised/60'
                                }`}
                            >
                                <div className="flex-1 min-w-0">
                                    <div className="font-semibold text-soft-black truncate">
                                        {player.first_name}
                                    </div>
                                    <div className="text-xs text-ink-muted">
                                        {player.team_abbreviation ?? 'FA'}
                                    </div>
                                </div>
                                <PositionBadge position={player.position} short/>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}