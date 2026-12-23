/**
 * 
 * src/pages/NotFoundPage.tsx
 * 
 * Catch-all page shown when the user navigates to a URL that no route
 * matches. Wired into App.tsx via `<Route path="*" element={<NotFoundPage />}/>`.
 * 
 * Goal: get user back on track, not entertain them.
 * Big heading, short explanatino, two clear paths back: home, or search
 * 
 * SEO: the route is rendered inside Layout, which means the header and
 * footer are still shown. That's deliberate - hte user can self-rescue
 * with the header's search bar if they came here looking for a specific
 * player
 * 
 * Status code note: this is a SPA, so the 404 page returns HTTP 200 to
 * crawlers (it's just a client-side route). If search-enginer indexing
 * ever matters for this app, we'd need SSR or a prerender step to send
 * a real 404 status. Not a concern right now; flagging as an UPGRADE PATH
 */

import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <section className="mx-auto max-w-2xl px-4 py-24 text-center md:py-32">
            <p className="text-sm font-semibold uppercase tracking-widest text-ink-muted mb-4">
                404
            </p>
            <h1 className="font-serif text-4xl font-bold text-soft-black mb-4 md:text-5xl">
                Page not found
            </h1>
            <p className="text-base text-ink-muted mb-10 max-w-md mx-auto">
                The page you're looking for doesn't exist, or it may have moved.
                Try searching for a player, or head back home.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4">
                <Link
                    to="/"
                    className="inline-flex items-center justify-center rounded-pill bg-maroon px-6 py-3 text-sm font-semibold text-cream hover:bg-maroon-dark transition-colors"
                >
                    Back to home
                </Link>
                <Link
                    to="/nfl/players"
                    className="inline-flex items-center justify-center rounded-pill border border-border bg-cream px-6 py-3 text-sm font-semibold text-soft-black hover:bg-cream-raised transition-colors"
                >
                    Browse players
                </Link>
            </div>
        </section>
    );
}