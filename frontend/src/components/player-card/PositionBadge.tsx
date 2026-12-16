/**
 * small pill showing a player's postiion
 * reusable - used on player cards, search res, player page, etc
 * 
 */

import type { Position } from '../../types/api';

const POSITION_NAMES: Record<string, string> = {
    QB: 'QUARTERBACK',
    RB: 'RUNNING BACK',
    WR: 'WIDE RECEIVER',
    TE: 'TIGHT END',
    K: 'KICKER',
    DEF: 'DEFENSE',
};

interface PositionBadeProps {
    position: Position;
    short?: boolean;
}

export default function PositionBadge({ position, short = false }: PositionBadeProps) {
    const label = short ? position : (POSITION_NAMES[position] ?? position);

    return (
        <span className="inline-block rounded-pill bg-maroon/90 text-cream text-xs font-semibold uppercase tracking-wider px-3 py-1">
            {label}
        </span>
    )
}