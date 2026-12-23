/**
 * wordmark that links home. serif, maroon, slightly compact
 */

import { useLocation, useNavigate } from 'react-router-dom';

export default function Logo() {
    const navigate = useNavigate();
    const location = useLocation();

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        if (location.pathname === '/') {
            // already home - reload to give the "reset" feel
            window.location.reload();
        } else {
            navigate('/');
        }
    };

    return (
        <a
            href="/"
            onClick={handleClick}
            className="flex items-baseline gap-2 text-soft-black hover:opacity-90 transition-opacity"
        >
            <span className="font-serif text-2xl font-bold tracking-tight">
                Ankylo
            </span>
            <span className="text-xs text-ink-muted uppercase tracking-widest">
                Analytics
            </span>
        </a>
    )
}