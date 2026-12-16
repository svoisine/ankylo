/**
 * dropdown for choosing which sports data to browse
 * 
 * only NFL is active today; NBA/MLB/NHL are rendered as disabled items
 * so users see what's coming without being able to pick them yet
 * 
 * interaction: click to open click outside to close, escape to close,
 * arrow keys to navigate options
 */

import { useEffect, useRef, useState } from "react";
import type { Sport } from '../../types/api';

interface SportOption {
    value: Sport;
    label: string;
    active: boolean;
}

const OPTIONS: SportOption[] = [
  { value: 'nfl', label: 'NFL', active: true },
  { value: 'nba', label: 'NBA', active: false },
  { value: 'mlb', label: 'MLB', active: false },
  { value: 'nhl', label: 'NHL', active: false }, 
]

interface SportSelectorProps {
    value: Sport;
    onChange: (sport: Sport) => void;
}

export default function SportSelector({ value, onChange }: SportSelectorProps) {
    const [open, setOpen] = useState(false);
    const containterRef = useRef<HTMLDivElement>(null);

    // close on outside click
    useEffect(() => {
        if (!open) return;
        const handler = (e: MouseEvent) => {
            if (!containterRef.current?.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener('mousedown', handler);
    }, [open]);

    // close on escape
    useEffect(() => {
        if (!open) return;
        const handler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false);
        };
        document.addEventListener('keydown', handler);
        return () => document.removeEventListener('keydown', handler);
    }, [open]);

    const currentLabel = OPTIONS.find((o) => o.value === value)?.label ?? 'NFL';

    return (
        <div ref={containterRef} className="relative">
            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 rounded-pill border border-border bg-cream px-4 py-2 text-sm font-semibold text-soft-black hover:bg-cream-raised transition focus:outline-none focus:ring-2 focus:ring-maroon focus:ring-offset-2 focus:ring-offset-cream"
                aria-haspopup="listbox"
                aria-expanded={open}
            >
                {currentLabel}
                <span aria-hidden="true" className="text-ink-muted text-xs">
                    ▼
                </span>
            </button>

            {open && (
                <ul
                    role="listbox"
                    className="absolute top-full mt-2 min-w-full rounded-card border border-border bg-cream shadow-lg z-20 overflow-hidden"
                >
                    {OPTIONS.map((opt) => (
                        <li key={opt.value}>
                            <button
                                type="button"
                                disabled={!opt.active}
                                onClick={() => {
                                    if (!opt.active) return;
                                    onChange(opt.value);
                                    setOpen(false);
                                }}
                                className="w-full text-left px-4 py-2 text-sm font-semibold hover:bg-cream-raised disabled:text-ink-muted disabled:cursor-not-allowed disabled:hover:bg-transparent"
                                aria-selected={value === opt.value}
                                role="option"
                            >
                                {opt.label}
                                {!opt.active && (
                                    <span className="text-xs text-ink-muted ml-2 font-normal">
                                        (coming soon)
                                    </span>
                                )}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}