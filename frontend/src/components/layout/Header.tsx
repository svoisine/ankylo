/**
 * src/components/layout/Header.tsx
 * 
 * top-of-page header ; composes all the pieces built in step 9:
 *      - logo  (brand mark, links to /)
 *      - SportSelector (NFL/NBA/... dropdown)
 *      - SearchBar (debounded player serach w/ recents)
 *      - NavLinks (desktop nav, hidden on mobile)
 *      - UserMenu (Sign in stub, hidden on mobile)
 *      - ThemeToggle (light/dark)
 *      - HamburgerMenu (mobile drawer, hidden on desktop)
 * 
 * layout: single flex row. Logo + SportSelector on the left. Search
 * takes the middle (grows to fill). NavLinks + UserMenu + ThemeToggle
 * on the right (desktop); HamburgerMenu + ThemeToggle on mobile
 * 
 * Sticky to the top of the viewport with a thin border so it reads as
 * a separate layer from page content as the user scrolls
*/

import { useLocation, useNavigate, useParams } from 'react-router-dom';
import type { Sport } from '../../types/api';
import Logo from '../header/Logo';
import SportSelector from '../header/SportSelector';
import SearchBar from '../header/SearchBar';
import NavLinks from '../header/NavLinks';
import UserMenu from '../header/UserMenu';
import ThemeToggle from '../header/ThemeToggle';
import HamburgerMenu from '../header/HamburgerMenu';

export default function Header() {
  const params = useParams<{ sport?: Sport }>();
  const sport: Sport = params.sport ?? 'nfl';
  const navigate = useNavigate();
  const location = useLocation();

  // When the user picks a different sport, rewrite the URL's sport
  // segment and keep the rest of the path. E.g., on /nfl/compare/players
  // selecting NBA would go to /nba/compare/players.
  //
  // On non-sport routes (/ or /profile) there's no segment to rewrite,
  // so we land them on that sport's landing section — for now, just the
  // root. Revisit once the per-sport landing exists.
  const handleSportChange = (newSport: Sport) => {
    const path = location.pathname;
    const match = path.match(/^\/(nfl|nba|mlb|nhl)(\/.*)?$/);
    if (match) {
      const rest = match[2] ?? '';
      navigate(`/${newSport}${rest}`);
    } else {
      navigate(`/${newSport}`);
    }
  };

  return (
    <header className="sticky top-0 z-20 bg-cream/90 backdrop-blur border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:gap-6 md:px-6">
        <div className="flex items-center gap-3 md:gap-4 shrink-0">
          <Logo />
          <div className="hidden sm:block">
            <SportSelector value={sport} onChange={handleSportChange} />
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <SearchBar sport={sport} />
        </div>

        <div className="flex items-center gap-2 md:gap-3 shrink-0">
          <NavLinks sport={sport} />
          <UserMenu />
          <ThemeToggle />
          <HamburgerMenu sport={sport} />
        </div>
      </div>
    </header>
  );
}