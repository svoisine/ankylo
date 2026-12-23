/**
 * 
 * desktop nav links shown in header center; hidden on mobile - the
 * HamburgerMenu takes over there
 * 
 * users react-router's NavLink so each link knows when it's the active
 * route. we style the active one with a maroon underline
 * 
 * sport is a prop because every link path is sport-scoped (Pattern B)
 * when sport changes, the whole nav rewrites its hrefs
 */

import { NavLink } from "react-router-dom";
import type { Sport } from '../../types/api';

interface NavLinksProps {
    sport: Sport;
}

interface LinkDef {
    label: string;
    to: (sport: Sport) => string;
}

const LINKS: LinkDef[] = [
    { label: 'Players', to: (s) => `/${s}/players}` },
    { label: 'Vs Player', to: (s) => `/${s}/compare/players` },
    { label: 'Vs Position', to: (s) => `/${s}/compare/position` },
];

export default function NavLinks({ sport }: NavLinksProps) {
    return (
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            {LINKS.map((link) => (
                <NavLink
                    key={link.label}
                    to={link.to(sport)}
                    className={({ isActive }) => 
                        `text-sm font-medium transition-colors ${
                            isActive
                                ? 'text-maroon border-b-2 border-maroon pb-1'
                                : 'text-soft-black hover:text-maroon'
                        }`
                    }
                >
                    {link.label}
                </NavLink>
            ))}
        </nav>
    );
}