/**
 * landing page player card; reuseable across:
 *      - landing page "start with a player" grid (vairant: full)
 *      - profile page saved player list (variant: compact - future)
 *      - search dropdown results (variant: search - future)
 * 
 * for now only "full" variant is implemented, other variants will share
 * the position/avatar/action primitives but render different layouts.
 */

import { Link } from 'react-router-dom';
import type { FeaturedPlayer } from '../../types/api';
import PositionBadge from './PositionBadge';
import PlayerAvatar from './PlayerAvatar';

interface PlayerCardProps {
  player: FeaturedPlayer;
  sport?: string;
}

export default function PlayerCard({ player, sport = 'nfl' }: PlayerCardProps) {
    
    const jerseyDisplay = player.jersey_number ?? '—';

    return (
        <article>
            {/* top: dark card body w/ position badge, avatar, name, jersey,  */}
            <div
                className="relative px-5 pt-4 pb-5 min-h-[180px] flex flex-col"
                style={{
                    background:
                        'linear-gradient(135deg, #2a1a1a 0%, #1a1a1a 50%, #251515 100%)',
                }}
            >
                {/* top row: position badge left, jersey number right */}
                <div className="flex items-start justify-between relative z-10">
                    <PositionBadge position={player.position}/>
                    <span className="font-serif font-bold text-cream text-2xl leading-none">
                        {jerseyDisplay}
                    </span>
                </div>

                {/* middle: avatar + name (anchored bottom left of dark region) */}
                <div className="flex-1 flex items-end gap-3 mt-4 relative z-10">
                    <div className="w-16 h-16 shrink-0">
                        <PlayerAvatar 
                            headshotUrl={player.headshot_url}
                            playerName={player.full_name}
                        />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="font-serif font-bold text-cream text-lg leading-tight truncate">
                            {player.full_name}
                        </div>
                        <div className="text-xs text-cream/60 mt-0.5">
                            {player.team_abbreviation ?? 'FA'}
                        </div>
                    </div>
                </div>
            </div>

            {/* bottom: light section with stats + action links */}
            <div className="px-5 py-4 space-y-2">
                <StatRow 
                    label={String(new Date().getFullYear)}
                    stat={player.current_season_stat}
                />
                <StatRow
                    label={String(new Date().getFullYear() -1)}
                    stat={player.previous_season_stat}
                />

                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <Link 
                        to={`/${sport}/compare/players?p1=${player.id}`}
                        className="text-xs font-semibold uppercase tracking-wider text-soft-black hover:text-maroon transition"
                    >
                        Compare →
                    </Link>
                    <Link
                        to={`/${sport}/player/${player.id}`}
                        className="text-xs font-semibold uppercase tracking-wider text-soft-black hover:text-maroon transition"
                    >
                        Profile →
                    </Link>
                </div>
            </div>
        </article>
    );
}

// Sub component: single stat row

interface StatRowProps {
  label: string;
  stat: { label: string; value: number };
}

function StatRow({ label, stat }: StatRowProps) {
  return (
    <div className="flex items-center text-sm">
      <span className="font-semibold text-soft-black w-12">{label}</span>
      <span className="text-ink-muted">&rsaquo;</span>
      <span className="text-ink ml-2">
        {stat.value.toLocaleString()} {statUnitShort(stat.label)}
      </span>
    </div>
  );
}

/** Helper: shorten long stat labels for compact display on the card */
function statUnitShort(label: string): string {
  const MAP: Record<string, string> = {
    'Pass yards': 'pass yds',
    'Rush yards': 'rush yds',
    'Rec yards': 'rec yds',
  };
  return MAP[label] ?? label.toLowerCase();
}

// stat row references `stat.stat_unit(stat.label)` which is
// wrong ; fix by replacing inner `<span>` with correct call