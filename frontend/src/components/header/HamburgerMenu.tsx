/**
 * mobile only hamburger button + slide-in drawer
 * 
 * drawer and backdrop are rendered via a React portal into doucment.body
 * so they escape the header's stacking context. Without this, the header
 * (position: sticky, z-20) scopes the backdrop's z-index so itself, and
 * the backdrop never covers the page content.
 * 
 * the drawer has its own X button in its top bar, because at narrow widths
 * the drawer covers the header and hte hamburger button is no longer reachable
 * 
 * drawer behavior:
 *      - full-hieght panel sliding in from the right
 *      - backdrop dims the page; clicking it closes the drawer
 *      - escape closes the drawer
 *      - clicking any link closes the drawer
 *      - body scroll lock while open
 *      - auto-closes when viewport widens past md
 * 
 * accessibility:
 *      - aria-expanded on the toggle button reflects state
 *      - aria-controls pnts at hte drawer's id
 *      - aria-label changes between "Open menu" and "Close menu"
 *      - drawer is role="dialog" aria-model="true"
 */

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { NavLink } from 'react-router-dom';
import type { Sport } from '../../types/api';
import { FocusTrap } from 'focus-trap-react';

interface HamburgerMenuProps {
  sport: Sport;
}

const LINKS = [
  { label: 'Players',     path: (s: Sport) => `/${s}/players` },
  { label: 'Vs Player',   path: (s: Sport) => `/${s}/compare/players` },
  { label: 'Vs Position', path: (s: Sport) => `/${s}/compare/position` },
  { label: 'Profile',     path: () => `/profile` }, // user-scoped, not sport-scoped
];

const DRAWER_ID = 'mobile-menu-drawer';

export default function HamburgerMenu({ sport }: HamburgerMenuProps) {
    const [open, setOpen] = useState(false);

    // Close on Escape
    useEffect(() => {
        if (!open) return;
        const handler = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setOpen(false);
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [open]);

    // Lock body scroll while drawer is open.
    useEffect(() => {
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
        document.body.style.overflow = prev;
        };
    }, [open]);

    // Auto-close when viewport widens past the md breakpoint.
    useEffect(() => {
        const mql = window.matchMedia('(min-width: 768px)');
        const handler = (e: MediaQueryListEvent) => {
        if (e.matches) setOpen(false);
        };
        mql.addEventListener('change', handler);
        return () => mql.removeEventListener('change', handler);
    }, []);

// The overlay (backdrop + drawer) rendered through a portal so it
  // escapes the header's stacking context and layers over the page.
    const overlay = open ? (
        <FocusTrap
            focusTrapOptions={{
                clickOutsideDeactivates: true,
                returnFocusOnDeactivate: false,
            }}
        >
            <div
                onClick={() => setOpen(false)}
                style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
                className="fixed inset-0 z-40 md:hidden"
                aria-hidden="true"
            />

            <aside
                id={DRAWER_ID}
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                className="fixed top-0 right-0 bottom-0 w-72 bg-cream shadow-xl z-50 flex flex-col md:hidden"
            >
                {/* Drawer header: title + close X */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-border">
                    <span className="font-serif text-lg text-soft-black">Menu</span>
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Close menu"
                        className="flex h-8 w-8 items-center justify-center rounded-pill text-ink-muted hover:bg-cream-raised hover:text-soft-black transition-colors"
                    >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="18" y1="6"  x2="6"  y2="18" />
                        <line x1="6"  y1="6"  x2="18" y2="18" />
                    </svg>
                    </button>
                </div>

                <nav aria-label="Mobile primary" className="flex flex-col py-2">
                    {LINKS.map((link) => (
                    <NavLink
                        key={link.label}
                        to={link.path(sport)}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                        `px-5 py-3 text-base font-medium transition-colors ${
                            isActive
                            ? 'bg-cream-raised text-maroon'
                            : 'text-soft-black hover:bg-cream-raised'
                        }`
                    }
                >
                        {link.label}
                    </NavLink>
                    ))}
                </nav>

                <div className="mt-auto p-5 border-t border-border">
                    <button
                        type="button"
                        className="w-full rounded-pill border border-border bg-cream px-4 py-2 text-sm font-medium text-soft-black hover:bg-cream-raised transition-colors"
                    >
                        Sign in
                    </button>
                </div>
            </aside>
        </FocusTrap>
    ) : null;


    return (
        <>
            {/* The hamburger button stays in-place in the header's DOM subtree */}
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                aria-controls={DRAWER_ID}
                className="md:hidden flex h-9 w-9 items-center justify-center rounded-pill border border-border bg-cream text-soft-black hover:bg-cream-raised transition-colors"
            >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="3" y1="6"  x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
            </button>

            {/* Portal the overlay to document.body — bypasses the header's
                stacking context so the backdrop reliably covers the page. */}
            {createPortal(overlay, document.body)}
        </>
    );

}