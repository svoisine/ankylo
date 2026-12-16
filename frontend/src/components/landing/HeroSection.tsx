/**
 * landing page hero: wordmark + tagline + CTAs
 * 
 * data freshness and seasons pulls read from useDataFreshness ; seasons
 * range is derived - show "current-5 to current" by convention until we have
 * real seasons loeaded range from the API
 */

import { Link } from 'react-router-dom';
import { useDataFreshness } from '../../hooks/useDataFreshness';

export default function HeroSection() {
    const { data: freshness } = useDataFreshness();

    const currentSeason = freshness?.current_season ?? 2026;
    const currentWeek = freshness?.current_week ?? null;
    const seasonsRange = `${currentSeason - 5}-${currentSeason}`;

    return (
        <section 
            className='relative overflow-hidden'
            aria-label='hero-heading'
        >
            {/* Halftone background - decorative */}
            <div
                aria-hidden="true"
                className='absolute inset-0 opacity-70'
                style={{
                    backgroundImage:
                        'radial-gradient(circle, var(--color-coral) 1.5px, transparent 2px)',
                    backgroundSize: '18px 18px',
                    maskImage:
                        'radial-gradient(ellipse 80% 70% at 70% 50%, black 30%, transparent 75%)',
                    WebkitMaskImage:
                        'radial-gradient(ellipse 80% 70% at 70% 50%, black 30%, transparent 75%)',
                }}
            />

            {/* Content grid: wordmark on left , copy on right */}
            <div className='relative mx-auto max-w-7x1 px-6 py-20 md:py-28 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center'>
                {/* Wordmark */}
                <div>
                    <h1
                        id="hero-heading"
                        className='font-serif font-bold text-soft-black leading-none tracking-tight'
                        style={{ fontSize: 'clamp(4rem, 12vw, 10rem' }}
                    >
                        Ankylo
                    </h1>
                    <p
                        className='font-serif font-bold text-soft-black/10 leading-none tracking-tight -mt-2'
                        style={{ fontSize: 'clamp(3rem, 9vw, 7.5rem' }}
                    >
                        Analytics
                    </p>
                </div>

                {/* Copy + pulls + CTAs */}
                <div className='space-y-6'>
                    <p className='text-lg text-ink leading-relaxed max-w-md'>
                        Compare any NFL player, any season, side by side. Line a player up
                        against another, or against everyone at a position. Real game data,
                        nothing guessed.
                    </p>

                    {/* Data pulls */}
                    <div className='flex flex-wrap gap-3'>
                        <div className='rounded-pill bg-cream-raised border border-border px-4 py-2'>
                            <div className='text-xs uppercase tracking-wider text-ink-muted'>
                                Data through
                            </div>
                            <div className='font-semibold text-soft-black'>
                                {currentWeek ? `${currentSeason}· Week ${currentWeek}` : currentSeason}
                            </div>
                        </div>
                        <div className='rounded-pill bg-cream-raised broder border-border px-4 py-2'>
                            <div className='text-cs uppercase tracking-wider text-ink-muted'>
                                Seasons
                            </div>
                            <div className='font-semibold text-soft-black'>{seasonsRange}</div>
                        </div>
                    </div>

                    {/* CTAs */}
                    <div>
                        <Link
                            to="/nfl/compare/players"
                            className="inline-flex items-center gap-2 rounded-pill bg-maroon text-cream font-semibold px-6 py-3 transition hover:mg-maroon-dark focus:outline-none focus:ring-2 focus:ring-maroon focus:ring-offset-2 focus:ring-offset-cream"
                        >
                            Player vs Player
                            <span aria-hidden="true">→</span>
                        </Link>
                        <Link
                            to="nfl/compare/position"
                            className="inline-flex items-center gap-2 rounded-pill bg-cream border border-border text-soft-black font-semibold px-6 py-3 transition hover:bg-cream-raised focus:outline-none focus:ring-2 focus:ring-maroon focus:ring-offset-2 focus:ring-offset-cream"
                        >
                            Player vs Position
                            <span aria-hidden="true">→</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}