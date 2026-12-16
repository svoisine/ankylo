/**
 * landing sectin: "Start with a player" with a grid of featured player cards
 * 
 * grid behavior:
 *      mobile (default): 1 col
 *      tablet (md: 768+) 2 col
 *     desktop (lg: 1024+) 4 col
 * 
 * creates a 4x2 on desktop, 2x4 on tablet, 1x8 on mobile - all natural
 * reflows of the same 8 cards without special-casing
 * 
 * loading state: skeleton cards (same grid shape) so layout doesn't
 * jump when real data arrives
 * 
 * error stat: inline retry card that spans the full width
 */

import { useFeaturedPlayers } from '../../hooks/useFeaturedPlayers';
import PlayerCard from '../player-card/PlayerCard';

export default function FeaturedPlayersSection() {
    const { data, isLoading, isError, refetch } = useFeaturedPlayers('nfl');


    return (
        <section
            aria-label="featured-heading"
            className="mx-auto max-w-7xl px-6 py-16"
        >
            <div className="flex items-baseline justify-between mb-8">
                <h2
                    id="featured-heading"
                    className="font-serif text-3xl font-bold text-soft-black"
                >
                    Start with a player
                </h2>
                <span className="text-sm text-ink-muted">
                    Or search for anyone up top.
                </span>

                {/* loading state: 8 skeleton cards */}
                {isLoading && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {Array.from({ length: 8 }).map(( _, i) => (
                            <SkeletonCard key={i} />
                        ))}
                    </div>
                )}

                {/* error state */}
                {isError && (
                    <div className="rounded-card border border-border bg-cream-raised p-6 text-center">
                        <p className="text-ink mb-3">
                            Couldn't load featured players.
                        </p>
                        <button
                            onClick={() => refetch()}
                            className="inline-block rounded-pill bg-maroon text-cream font-semibold px-5 py-2 hover:bg-maroon-dark transition"
                        >
                            Try again
                        </button>
                    </div>
                )}

                {/* success state */}
                {data && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {data.players.map((player) => (
                            <PlayerCard key={player.id} player={player} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

function SkeletonCard() {
    return (
    <div className="rounded-card overflow-hidden bg-cream-raised border border-border">
      <div className="h-[180px] bg-gradient-to-br from-soft-black/10 to-soft-black/5 animate-pulse" />
      <div className="px-5 py-4 space-y-2">
        <div className="h-4 bg-soft-black/10 rounded animate-pulse" />
        <div className="h-4 bg-soft-black/10 rounded w-3/4 animate-pulse" />
        <div className="flex justify-between pt-3 border-t border-border/50">
          <div className="h-3 w-16 bg-soft-black/10 rounded animate-pulse" />
          <div className="h-3 w-16 bg-soft-black/10 rounded animate-pulse" />
        </div>
      </div>
    </div>
  );
}