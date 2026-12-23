/**
 * src/components/layout/Footer.tsx
 *
 * site footer: three columns of links plus a bottom bar
 * 
 * columns:
 *      - product: Players / Vs Player / Vs Position / Projections (coming soon)
 *      - company: About / Contact / Blog
 *      - legal: Terms / Privacy / Data sources
 * 
 * Bottom bar:
 *      - data freshness indicator (right now, pulled from useDataFreshness)
 *      - social icons (X, Github, LinkedIn - inline SVGs)
 *      - copyright line
 * 
 * routes referenced here don't all exist yet. thats expected - once
 * the 404 page is in place (step 10b), unresolved routes land there.
 * The footer's job is to lay out the information architecture; actual
 * pages come later
 */

import { Link } from "react-router-dom";
import { useDataFreshness } from "../../hooks/useDataFreshness";

interface FooterLink {
    label: string;
    to: string;
    disabled?: boolean;
}

interface FooterColumn {
    heading: string;
    links: FooterLink[];
}

const COLUMNS: FooterColumn[] = [
    {
        heading: 'Product',
        links: [
            { label: 'Players',       to: '/nfl/players' },
            { label: 'Vs Player',     to: '/nfl/compare/players' },
            { label: 'Vs Position',   to: '/nfl/compare/position' },
            { label: 'Projections',   to: '/about/projections', disabled: true },
        ],
    },
    {
        heading: 'Company',
        links: [
            { label: 'About',   to: '/about' },
            { label: 'Contact', to: '/contact' },
            { label: 'Blog',    to: '/blog' },
        ],
    },
    {
        heading: 'Legal',
        links: [
            { label: 'Terms of Service', to: '/legal/terms' },
            { label: 'Privacy Policy',   to: '/legal/privacy' },
            { label: 'Data sources',     to: '/legal/data-sources' },
        ],
    },
];

export default function Footer() {
    const { data: freshness } = useDataFreshness();

    return (
        <footer className="mt-24 border-t border-border bg-cream">
            <div className="mx-auto max-w-7x1 px-4 py-12 md:mx-6">
                {/* columns */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
                    {COLUMNS.map((col) => (
                        <div key={col.heading}>
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-ink-muted mb-4">
                                {col.heading}
                            </h3>
                            <ul className="flex flex-col gap-2">
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        {link.disabled ? (
                                            <span className="text-sm text-ink-muted cursor-not-allowed">
                                                {link.label}
                                                <span className="ml-2 text-xs">(soon)</span>
                                            </span>
                                        ) : (
                                            <Link
                                                to={link.to}
                                                className="text-sm text-soft-black hover:text-maroon transition-colors"
                                            >
                                                {link.label}
                                            </Link>
                                        )
                                        }
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* bottom bar */}
                <div className="mt-12 pt-6 border-t border-border flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    {/* left: brand + copyright */}
                    <div className="flex flex=col gap-1">
                        <span className="font-serif text-lg font-bold text-soft-black">
                            Ankylo
                        </span>
                        <span className="text-xs text-ink-muted">
                            © {new Date().getFullYear()} Ankylo Analytics. All rights reserved.
                        </span>
                    </div>

                    {/* middle: data freshness */}
                    <div className="text-xs text-ink-muted">
                        {freshness ? (
                            <span>
                                Data updated{' '}
                                <time dateTime={freshness.last_updated_at}>
                                    {new Date(freshness.last_updated_at).toLocaleString(undefined, {
                                        month: 'short',
                                        day: 'numeric',
                                        hour: 'numeric',
                                        minute: '2-digit',
                                    })}
                                </time>
                            </span>
                        ) : (
                            <span>Data status unkown</span>
                        )}
                    </div>

                    {/* right: socials */}
                    <div className="flex items-center gap-3">
                        <a
                            href=""
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Ankylo on X"
                            className="text-ink-muted hover:text-maroon transition-colors"
                        >
                            {/* X / Twitter */}
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                            </svg>
                        </a>
                        <a
                            href="https://github.com/svoisine/ankylo"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Ankylo on GitHub"
                            className="text-ink-muted hover:text-maroon transition-colors"
                        >
                            {/* GitHub */}
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                            </svg>
                        </a>
                        <a
                            href="https://linkedin.com/in/svoisine"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Ankylo on LinkedIn"
                            className="text-ink-muted hover:text-maroon transition-colors"
                        >
                            {/* LinkedIn */}
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}