/**
 * toggle between light and dark theme. state lives in the DOM (.dark on
 * <html>) and localStorage. We read on mount and after click to stay in sync
 */

import { useEffect, useState } from 'react';
import { applyTheme, getCurrentTheme, type Theme } from '../../utils/theme';

export default function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>('light');

    useEffect(() => {
        setTheme(getCurrentTheme());
    }, []);

    const toggle = () => {
        const next: Theme = theme === 'light' ? 'dark' : 'light';
        applyTheme(next);
        setTheme(next);
    };

    const isDark = theme === 'dark';
    const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

    return (
        <button
            type="button"
            onClick={toggle}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-soft-black hover:bg-cream-raised transition focus:outline-none focus:ring-2 focus:ring-maroon focus:ring-offset-2 focus:ring-offset-cream"
            aria-label={label}
            title={label}
        >
            {isDark ? (
                <SunIcon aria-hidden="true" />
            ) : (
                <MoonIcon aria-hidden="true" />
            )    
            }
        </button>
    );
}

function MoonIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
    );
}

function SunIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
    )
}