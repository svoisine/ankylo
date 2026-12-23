/**
 * src/App.tsx
 *
 * Route table and page composition. Keep this file thin — it only
 * declares which URL renders which page. Page logic lives in the
 * page components themselves.
 *
 * URL structure:
 *   /                             Landing (sport-agnostic entry point)
 *   /:sport/player/:playerId      Player page
 *   /:sport/compare/players       Player vs player
 *   /:sport/compare/position      Player vs position
 *   /:sport/shared/:token         Shared comparison (public, read-only)
 *   /profile                      User profile (sport-agnostic, auth-required)
 *   /404                          Not found
 *
 * Why sport is in the URL path rather than a query param or Context:
 *   — URLs survive refresh and are shareable
 *   — Future multi-sport support (NBA, MLB) drops in cleanly
 *   — SEO benefit: Google treats /nfl/... and /nba/... as distinct trees
 *
 * The SportContext (added later) reads from useParams() to expose the
 * current sport to deep children without prop drilling.
 */

import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import LandingPage from './pages/LandingPage'
import ComparePlayersPage from './pages/ComparePlayersPage'
import ComparePositionPage from './pages/ComparePositionPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <Routes>
      {/* Every route renders inside Layout (Header + Outlet + Footer) */}
      <Route element={<Layout />}>
        <Route path="/" element={<LandingPage />} />

        {/*
          Sport-scoped routes go under /:sport/* later. Commented out
          until we build the player/compare/shared pages.
        */}

        <Route path=":sport/compare/players" element={<ComparePlayersPage />} />
        <Route path=":sport/compare/position" element={<ComparePositionPage />} />

        {/* <Route path=":sport/player/:playerId" element={<PlayerPage />} /> */}
        {/* <Route path=":sport/compare/players" element={<ComparePlayersPage />} /> */}
        {/* <Route path=":sport/compare/position" element={<ComparePositionPage />} /> */}
        {/* <Route path=":sport/shared/:token" element={<SharedComparisonPage />} /> */}

        {/* User-scoped routes stay at root (not sport-specific) */}
        {/* <Route path="profile" element={<ProfilePage />} /> */}

        {/* Catch-all 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App