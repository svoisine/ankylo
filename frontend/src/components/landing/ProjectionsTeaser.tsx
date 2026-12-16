/**
 * bottom-of-landing teaser card for the Projection Model
 * 
 * the "Learn more" button goes nowhere yet; option for later:
 *      - a dedicated /about/projections page
 *      - a scroll anchor to a longer explainer section
 *      - a signup form to notify users when projections launch
 * 
 * for now it links to a placeholder route that doesn't exist; clicking
 * is a no-op URL change - harmless but not useful. replace when the
 * destination is designed.
 */

import { Link } from 'react-router-dom';

export default function ProjectionsTeaser() {
    return (
        <section
            aria-labelledby="projections-heading"
            className="mx-auto max-w-7xl px-6 py-16"
        >
            <div
                className="rounded-card px-8 py-10 md:py-14 flex flex-col md:flex-row md:items-center gap-6"
                style={{
                    background:
                        'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 50%, #1a0e14 100% )',
                }}
            >
                <div className="flex-1 space-y-3">
                    <span className="inline-block rounded-pill bg-coral/15 text-coral text-xs font-semibold uppercase tracking-wider px-3 py-1">
                        Coming soon
                    </span>
                    <h2
                        id="projections-heading"
                        className="font-serif text-3x1 md:text-4xl font-bold text-cream leading-tight"
                    >
                        Projections are on the way.
                    </h2>

                    <p
                        className="text-creamy/70 leading-relaxed max-w-2xl"
                    >
                        A most-likely number and a realistic range for every player, graded
                        in public once they launch. Until then, everything here is real
                        game data.
                    </p>
                </div>

                <div className="shrink-0">
                    <Link
                        to="/about/projections"
                        className="inline-flex items-center gap-2 rounded-pill bg-maroon text-cream font-semibold px-6 py-3 transition hover:bg-maroon-dark focus:outline-none focus:ring-2 focus:ring-maroon focus:ring-offset-2 focus:ring-offset-cream"
                    >
                        Learn more
                        <span aria-hidden="true">→</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}