/**
 * wordmark that links home. serif, maroon, slightly compact
 */

import { Link } from 'react-router-dom';

export default function Logo() {
    return (
        <Link
            to="/"
            className="group flex items-baseline gap-2 focus:outline-none focus:ring-2 focus:ring-maroon focus:ring-offset-2 focus:ring-offset-cream rounded"
            aria-label="Ankylo Analytics home"
        >
            <span className="font-serif font-bold text-2xl text-soft-black group-hover:text-maroon transition">
                Ankylo
            </span>
            <span className="font-serif text-[10px] uppercase tracking-widest text-ink-muted">
                Analytics
            </span>
        </Link>
    )
}