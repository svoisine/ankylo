/**
 * search input with dropdwon of results or recent searches
 * 
 * state owned here:
 *  - query (whats in the input)
 *  - open (dropdown visibility)
 *  - highlightedIndex (keyboard selection in dropdown)
 * 
 * interactions:
 *  - focus input -> open drowndown
 *  - click outside -> close dropdown
 *  - escape -> close dropdown, blur input
 *  -  arrow up/down -> move highlight
 *  - enter -> select highlighted item (navigate + record recent)
 *  - click a result -> select it
 * 
 * on selection: navigates to /:sport/player/:id and records the choice
 * in the recent-searches list
 */

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { PlayerIndexItem, Sport } from '../../types/api';
import { usePlayerSearch } from "../../hooks/usePlayerSearch";
import { useRecentSearches } from "../../hooks/useRecentSearches";
import SearchDropdown from "./SearchDropdown";

interface SearchBarProps {
    sport: Sport;
}

export default function SearchBar({ sport }: SearchBarProps) {
    const [query, setQuery] = useState('');
    const [open, setOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(0);
    const navigate = useNavigate();
    const containerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const { data: results, isLoading } = usePlayerSearch(query, sport);
    const { recent, record }  = useRecentSearches(sport);

    // item the dropdown is currently showing - results if typing
    // recent if not. Needed here so Enter picks the right thing
    const items: PlayerIndexItem[] =
        query.trim().length >= 2 ? results ?? [] : recent;
    
    // reset highlight whenever the itme list changes
    useEffect(() => {
        setHighlightedIndex(0);
    }, [query, items.length]);

    // close on outside click
    useEffect(() => {
        if (!open) return;
        const handler = (e: MouseEvent) => {
            if (!containerRef.current?.contains(e.target as Node)) {
                setOpen(false);
            }
        };

        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, [open]);

    const selectPlayer = (player: PlayerIndexItem) => {
        record(player);
        setOpen(false);
        setQuery('');
        inputRef.current?.blur();
        navigate(`/${sport}/player/${player.id}`);
    };

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Escape') {
            setOpen(false);
            inputRef.current?.blur();
            return;
        }
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (items.length === 0) return;
            setHighlightedIndex((i) => (i + 1) % items.length);
            return;
        }
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (items.length === 0) return;
            setHighlightedIndex((i) => (i - 1 + items.length) % items.length);
            return;
        }
        if (e.key === 'Enter') {
            e.preventDefault();
            const selected = items[highlightedIndex];
            if (selected) selectPlayer(selected);
            return;
        }
    };

    return (
        <div ref={containerRef} className="relative flex-1 max-w-md">
            <div className="relative">
                {/* magnifier icon */}
                <span
                    aria-hidden="true"
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
                >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                </span>
                
                <input 
                    ref={inputRef}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => setOpen(true)}
                    onKeyDown={onKeyDown}
                    placeholder="Search any player"
                    aria-label="Search players"
                    aria-autocomplete="list"
                    aria-expanded={open}
                    aria-busy={isLoading}
                    aria-controls="search-results-listbox"
                    className="w-full rounded-pill border border-border bg-cream pl-10 pr-4 py-2 text-sm text-soft-black placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-maroon focus:border-transparent"
                />
            </div>

            {open && (
                <SearchDropdown 
                    query={query}
                    results={results}
                    recent={recent}
                    isLoading={isLoading}
                    highlightedIndex={highlightedIndex}
                    onSelect={selectPlayer}
                    onHover={setHighlightedIndex} 
                />
            )}
        </div>
    )
}