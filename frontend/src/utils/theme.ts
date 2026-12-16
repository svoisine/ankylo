/**
 * theme helpers used by ThemeToggle and the pre-mount script in index.html
 * theme choices persist to localStorage under the key `ankylo-theme`
 */

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'ankylo-theme';

/* read current theme off the <html> element. single source of truth */
export function getCurrentTheme(): Theme {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

/* apply a theme by toggling the .dark class on <html> and persisting it */
export function applyTheme(theme: Theme): void {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // localStorage can throw in private mode. don't crash.
    }
}