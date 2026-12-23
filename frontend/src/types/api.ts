export type Position = 'QB' | 'RB' | 'WR' | 'TE' | 'K' | 'DEF' | string;
export type Sport = 'nfl' | 'nba' | 'mlb' | 'nhl';


// returned by GET /players/index and GET /players/search
export interface PlayerIndexItem {
    id: string;
    first_name: string;
    last_name: string;
    full_name: string;
    position: Position;
    team_id: string | null;
    team_abbreviation: string | null;
    headshot_url: string | null;
    status: string;
}


// Nested inside PlayerPageResponse
export interface PlayerProfile {
    id: string;
    first_name: string;
    last_name: string;
    full_name: string;
    position: Position;
    jersey_number: string | null;
    status: string;
    headshot_url: string | null;
    team_id: string | null;
    team_name: string | null;
    team_abbreviation: string | null;
    sport_id: string;
    draft_year: number | null;
    draft_round: number | null;
    draft_pick: number | null;
    draft_capital_tier: string | null;
    college_name: string | null;
    college_conference_tier: string | null;
    college_final_targets_per_game: number | null;
    college_final_yards_per_rec: number | null;
    nfl_games_played: number;
    external_id: string;
}

// one row of per-season aggregate stats
export interface SeasonStatline {
    season_id: string;
    year: number;
    season_type: 'regular' | 'playoffs';
    include_playoffs: boolean;
    games_played: number;
    total_pass_yards: number;
    avg_pass_yards: number;
    total_rush_yards: number;
    avg_rush_yards: number;
    total_rec_yards: number;
    avg_rec_yards: number;
    total_touchdowns: number;
    avg_touchdowns: number;
    total_targets: number;
    avg_targets: number;
    total_receptions: number;
    avg_receptions: number;
    total_rush_attempts: number;
    avg_rush_attempts: number;
    avg_fantasy_points_ppr: number;
    avg_fantasy_points_std: number;
    avg_snap_pct: number | null;
    total_pass_touchdowns: number | null;
    total_rush_touchdowns: number | null;
    total_rec_touchdowns: number | null;
    avg_passer_rating: number | null;
    avg_passing_epa: number | null;
    avg_rushing_epa: number | null;
    avg_receiving_epa: number | null;
    avg_wopr: number | null;
    avg_racr: number | null;
    avg_pacr: number | null;
    avg_passing_cpoe: number | null;
    total_passing_first_downs: number | null;
    total_rushing_first_downs: number | null;
    total_receiving_first_downs: number | null;
}

// returned by GET /players/{id}
export interface PlayerPageResponse {
    profile: PlayerProfile;
    current_season: SeasonStatline | null;
    season_history: SeasonStatline[];
}

// returned by GET /players/{id}/stats
export interface StatsRangeResponse {
    player_id: string;
    season_start: number;
    season_end: number;
    week_start: number | null;
    week_end: number | null;
    include_playoffs: boolean;
    display_mode: 'totals' | 'averages';
    games_played: number;
    source: 'aggregates' | 'game_logs';
    total_snap_pct: number | null;
    avg_snap_pct: number | null;
    snap_count_warning: boolean;
    snap_count_warning_reason: string | null;
    pass_yards: number;
    pass_touchdowns: number;
    pass_attempts: number;
    pass_completions: number;
    interceptions: number;
    passer_rating: number | null;
    sacks_suffered: number;
    rush_yards: number;
    rush_touchdowns: number;
    rush_attempts: number;
    rec_yards: number;
    rec_touchdowns: number;
    receptions: number;
    targets: number;
    fantasy_points_ppr: number;
    fantasy_points_std: number;
}

// returned by GET /compare/players
export interface ComparePlayersResponse {
    player1: ComparePlayerSide;
    player2: ComparePlayerSide;
    meta: {
        sport: string;
        display_mode: 'totals' | 'averages';
        include_playoffs: boolean;
        cross_era_note: string | null;
    };
}

export interface ComparePlayerSide {
    profile: PlayerProfile;
    stats: StatsRangeResponse;
    snap_warning: boolean;
    snap_warning_message: string | null;
    time_range_label: string;
}

// returned by GET /players/featured
export interface FeaturedPlayersResponse {
    sport: Sport;
    count: number;
    players: FeaturedPlayer[];
}

export interface FeaturedPlayer extends PlayerIndexItem {
    current_season_stat: { label: string; value: number };
    previous_season_stat: { label: string; value: number };
    jersey_number: string | null;
}

export interface DataFreshnessResponse {
    last_updated_at: string;
    current_week: number;
    current_season: number;
}