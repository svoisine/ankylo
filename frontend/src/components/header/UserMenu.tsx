/**
 * placeholder for Auth0-wired user menu
 * 
 * UPGRADE PATH (Auth0):
 *  - import { useAuth0 } from '@auth0/auth0-react'
 *  - if (!isAuthenticated) -> show "Sign in" button -> loginWithRedirect()
 *  - if (isAuthenticated) -> show avatar button -> dropdown with:
 *      - Profile link (/profile) - user-scoped, no sport in URL)
 *      - Settings link
 *      - Log out -> logout({ returnTo: window.location.origin })
 * 
 * for now: static "Sign in" button that does nothing. lets the Header
 * composition look complete without blocking on Auth0 wiring.
 */

export default function UserMenu() {
    return (
        <button
            type="button"
            className="hidden md:inline-flex items-center rounded-pill border border-border bg-cream px-4 py-1.5 text-sm font-medium text-soft-black hover:bg-cream-raised transition-colors"
            // no onClick until auth0 is wired
        >
            Sign in
        </button>
    );
}