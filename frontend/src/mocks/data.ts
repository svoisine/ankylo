/**
 * src/mocks/data.ts
 *
 * Mock data for Ankylo frontend development.
 *
 * Every shape here matches a real API response from the current backend.
 * When the backend is ready, this file goes away (or stays as test fixtures)
 * and real fetch calls replace mock imports.
 *
 * NOTES ON REALISM:
 * - All UUIDs are real UUIDs from the current Supabase database.
 * - Player stats are rounded approximations of real 2024-2025 NFL data.
 * - `jersey_number` is null everywhere — the backend never populates it.
 * - `StatsRangeResponse` numeric fields come back as floats even for counts
 *   (e.g. 597 passing attempts arrives as 597.0). Mocks reflect that.
 * - Draft info, college info, and other `[VERIFY: null in DB]` fields are
 *   null everywhere because the real backend returns them null.
 */

// ═══════════════════════════════════════════════════════════════════════════
// TYPE DEFINITIONS (would live in src/types/api.ts in the real project)
// ═══════════════════════════════════════════════════════════════════════════


import type {
  Sport,
  PlayerIndexItem,
  PlayerProfile,
  SeasonStatline,
  PlayerPageResponse,
  StatsRangeResponse,
  ComparePlayersResponse,
  FeaturedPlayersResponse,
  FeaturedPlayer,
  DataFreshnessResponse,
} from '../types/api';



// ═══════════════════════════════════════════════════════════════════════════
// CONSTANTS — real UUIDs from the live Supabase database
// ═══════════════════════════════════════════════════════════════════════════

export const SPORT_IDS = {
  NFL: 'cd07a9d0-9341-509c-b82b-54a2babc5678',
  NBA: 'c2447697-cdfa-5206-a7f9-409bdbd33be4',
  MLB: 'b4a5eea3-f47f-5181-888a-2f8e5e6d5038',
  NHL: '0a084ebd-98a3-57aa-9b93-394877d2d935',
} as const;

export const TEAM_IDS = {
  KC:  '3393163c-814b-5c5e-a43e-4ee68fd1dad5',  // Kansas City Chiefs
  MIN: '34c512ca-daf1-54b9-83bc-93bb4fdeb7b4',  // Minnesota Vikings
  CAR: '45189d50-bda8-5bf0-887d-6238e7245b18',  // Carolina Panthers
  BUF: 'a91c92c7-910a-5985-a4d5-923de63fa91a',  // Buffalo Bills (placeholder lookup)
  PHI: '62a6d161-c456-5a43-b36e-854426c396d9',  // Philadelphia Eagles (placeholder)
  BAL: '581f6964-500a-5863-8967-f58f335a5408',  // Baltimore Ravens (placeholder)
} as const;

export const SEASON_IDS = {
  '2025_REGULAR': 'a975270d-2f37-59fc-a375-b8a7e202d405',
  '2025_PLAYOFFS': '5f310118-17e0-5695-808e-62189d2f9c84',
  '2024_REGULAR': '15829716-4640-5ea7-b460-f2309606ffe7',
  '2024_PLAYOFFS': 'c5ebfa56-7a02-530b-a896-279855919b83',
} as const;


// ═══════════════════════════════════════════════════════════════════════════
// FEATURED PLAYERS — Landing page cards
// ═══════════════════════════════════════════════════════════════════════════

/**
 * 8 featured players: 2 per position (QB, RB, WR, TE).
 * Ordered by position to render naturally in a 4x2 grid.
 */
export const FEATURED_PLAYERS: FeaturedPlayer[] = [
  // ─── QUARTERBACKS ───
  {
    id: 'a052f415-4ca5-553c-9dcf-11bf61580277',
    first_name: 'Patrick',
    last_name: 'Mahomes',
    full_name: 'Patrick Mahomes',
    position: 'QB',
    team_id: TEAM_IDS.KC,
    team_abbreviation: 'KC',
    headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/iireqbn32cpg9fn4sfy7',
    status: 'active',
    jersey_number: null,
    current_season_stat: { label: 'Pass yards', value: 3587 },
    previous_season_stat: { label: 'Pass yards', value: 3928 },
  },
  {
    id: 'mock-qb-2-uuid-00000000-000000000002',
    first_name: 'Josh',
    last_name: 'Allen',
    full_name: 'Josh Allen',
    position: 'QB',
    team_id: TEAM_IDS.BUF,
    team_abbreviation: 'BUF',
    headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/allen_mock',
    status: 'active',
    jersey_number: null,
    current_season_stat: { label: 'Pass yards', value: 3421 },
    previous_season_stat: { label: 'Pass yards', value: 4306 },
  },

  // ─── RUNNING BACKS ───
  {
    id: '470647cf-3465-5c60-81e1-745da15ce979',
    first_name: 'Christian',
    last_name: 'McCaffrey',
    full_name: 'Christian McCaffrey',
    position: 'RB',
    team_id: TEAM_IDS.CAR,
    team_abbreviation: 'CAR',
    headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/resjdwihunsqckohcorj',
    status: 'active',
    jersey_number: null,
    current_season_stat: { label: 'Rush yards', value: 687 },
    previous_season_stat: { label: 'Rush yards', value: 1459 },
  },
  {
    id: 'mock-rb-2-uuid-00000000-000000000004',
    first_name: 'Saquon',
    last_name: 'Barkley',
    full_name: 'Saquon Barkley',
    position: 'RB',
    team_id: TEAM_IDS.PHI,
    team_abbreviation: 'PHI',
    headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/barkley_mock',
    status: 'active',
    jersey_number: null,
    current_season_stat: { label: 'Rush yards', value: 1724 },
    previous_season_stat: { label: 'Rush yards', value: 2005 },
  },

  // ─── WIDE RECEIVERS ───
  {
    id: '841e3b09-906d-5c7d-8dea-baeed7062eed',
    first_name: 'Justin',
    last_name: 'Jefferson',
    full_name: 'Justin Jefferson',
    position: 'WR',
    team_id: TEAM_IDS.MIN,
    team_abbreviation: 'MIN',
    headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/f0ccavu3ppzcs51e1cuv',
    status: 'active',
    jersey_number: null,
    current_season_stat: { label: 'Rec yards', value: 1283 },
    previous_season_stat: { label: 'Rec yards', value: 1533 },
  },
  {
    id: 'mock-wr-2-uuid-00000000-000000000006',
    first_name: "Ja'Marr",
    last_name: 'Chase',
    full_name: "Ja'Marr Chase",
    position: 'WR',
    team_id: TEAM_IDS.KC, // placeholder — real team differs
    team_abbreviation: 'CIN',
    headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/chase_mock',
    status: 'active',
    jersey_number: null,
    current_season_stat: { label: 'Rec yards', value: 1612 },
    previous_season_stat: { label: 'Rec yards', value: 1708 },
  },

  // ─── TIGHT ENDS ───
  {
    id: '4811679b-dbae-5c55-bcbe-64c5cc972d42',
    first_name: 'Travis',
    last_name: 'Kelce',
    full_name: 'Travis Kelce',
    position: 'TE',
    team_id: TEAM_IDS.KC,
    team_abbreviation: 'KC',
    headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ebc5j60djpinc9elvlc5',
    status: 'active',
    jersey_number: null,
    current_season_stat: { label: 'Rec yards', value: 679 },
    previous_season_stat: { label: 'Rec yards', value: 823 },
  },
  {
    id: 'mock-te-2-uuid-00000000-000000000008',
    first_name: 'George',
    last_name: 'Kittle',
    full_name: 'George Kittle',
    position: 'TE',
    team_id: TEAM_IDS.PHI, // placeholder — real team is SF
    team_abbreviation: 'SF',
    headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/kittle_mock',
    status: 'active',
    jersey_number: null,
    current_season_stat: { label: 'Rec yards', value: 1106 },
    previous_season_stat: { label: 'Rec yards', value: 1020 },
  },
];

/** Extra players for search mock — not displayed on landing, but searchable */
export const EXTRA_SEARCHABLE_PLAYERS: PlayerIndexItem[] = [
  { id: 'mock-player-9', first_name: 'Lamar', last_name: 'Jackson', full_name: 'Lamar Jackson', position: 'QB', team_id: null, team_abbreviation: 'BAL', headshot_url: null, status: 'active' },
  { id: 'mock-player-10', first_name: 'Joe', last_name: 'Burrow', full_name: 'Joe Burrow', position: 'QB', team_id: null, team_abbreviation: 'CIN', headshot_url: null, status: 'active' },
  { id: 'mock-player-11', first_name: 'Jalen', last_name: 'Hurts', full_name: 'Jalen Hurts', position: 'QB', team_id: null, team_abbreviation: 'PHI', headshot_url: null, status: 'active' },
  { id: 'mock-player-12', first_name: 'CeeDee', last_name: 'Lamb', full_name: 'CeeDee Lamb', position: 'WR', team_id: null, team_abbreviation: 'DAL', headshot_url: null, status: 'active' },
  { id: 'mock-player-13', first_name: 'A.J.', last_name: 'Brown', full_name: 'A.J. Brown', position: 'WR', team_id: null, team_abbreviation: 'PHI', headshot_url: null, status: 'active' },
  { id: 'mock-player-14', first_name: 'Derrick', last_name: 'Henry', full_name: 'Derrick Henry', position: 'RB', team_id: null, team_abbreviation: 'BAL', headshot_url: null, status: 'active' },
  { id: 'mock-player-15', first_name: 'Bijan', last_name: 'Robinson', full_name: 'Bijan Robinson', position: 'RB', team_id: null, team_abbreviation: 'ATL', headshot_url: null, status: 'active' },
  { id: 'mock-player-16', first_name: 'Sam', last_name: 'LaPorta', full_name: 'Sam LaPorta', position: 'TE', team_id: null, team_abbreviation: 'DET', headshot_url: null, status: 'active' },
];

export const MOCK_FEATURED_RESPONSE: FeaturedPlayersResponse = {
  sport: 'nfl',
  count: FEATURED_PLAYERS.length,
  players: FEATURED_PLAYERS,
};


// ═══════════════════════════════════════════════════════════════════════════
// DATA FRESHNESS — Footer + Hero pill
// ═══════════════════════════════════════════════════════════════════════════

export const MOCK_DATA_FRESHNESS: DataFreshnessResponse = {
  last_updated: '2026-11-28T06:30:00Z',
  current_week: 12,
  current_season: 2026,
};


// ═══════════════════════════════════════════════════════════════════════════
// FULL PLAYER PROFILES — used by Player page, Compare page, etc.
// ═══════════════════════════════════════════════════════════════════════════

export const MOCK_PROFILE_MAHOMES: PlayerProfile = {
  id: 'a052f415-4ca5-553c-9dcf-11bf61580277',
  first_name: 'Patrick',
  last_name: 'Mahomes',
  full_name: 'Patrick Mahomes',
  position: 'QB',
  jersey_number: null,
  status: 'active',
  headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/iireqbn32cpg9fn4sfy7',
  team_id: TEAM_IDS.KC,
  team_name: 'Kansas City Chiefs',
  team_abbreviation: 'KC',
  sport_id: SPORT_IDS.NFL,
  draft_year: null,
  draft_round: null,
  draft_pick: null,
  draft_capital_tier: null,
  college_name: null,
  college_conference_tier: null,
  college_final_targets_per_game: null,
  college_final_yards_per_rec: null,
  nfl_games_played: 111,
  external_id: '00-0033873',
};

export const MOCK_PROFILE_JEFFERSON: PlayerProfile = {
  id: '841e3b09-906d-5c7d-8dea-baeed7062eed',
  first_name: 'Justin',
  last_name: 'Jefferson',
  full_name: 'Justin Jefferson',
  position: 'WR',
  jersey_number: null,
  status: 'active',
  headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/f0ccavu3ppzcs51e1cuv',
  team_id: TEAM_IDS.MIN,
  team_name: 'Minnesota Vikings',
  team_abbreviation: 'MIN',
  sport_id: SPORT_IDS.NFL,
  draft_year: null,
  draft_round: null,
  draft_pick: null,
  draft_capital_tier: null,
  college_name: null,
  college_conference_tier: null,
  college_final_targets_per_game: null,
  college_final_yards_per_rec: null,
  nfl_games_played: 96,
  external_id: '00-0036322',
};


// ═══════════════════════════════════════════════════════════════════════════
// SEASON STATLINES — used inside PlayerPageResponse
// ═══════════════════════════════════════════════════════════════════════════

export const MOCK_MAHOMES_2025_STATLINE: SeasonStatline = {
  season_id: SEASON_IDS['2025_REGULAR'],
  year: 2025,
  season_type: 'regular',
  include_playoffs: false,
  games_played: 14,
  total_pass_yards: 3587,
  avg_pass_yards: 256.21,
  total_rush_yards: 422,
  avg_rush_yards: 30.14,
  total_rec_yards: -10,
  avg_rec_yards: -0.71,
  total_touchdowns: 27,
  avg_touchdowns: 1.93,
  total_targets: 1,
  avg_targets: 0.07,
  total_receptions: 1,
  avg_receptions: 0.07,
  total_rush_attempts: 64,
  avg_rush_attempts: 4.57,
  avg_fantasy_points_ppr: 20.41,
  avg_fantasy_points_std: 20.33,
  avg_snap_pct: null,
  // Known nulls in current backend
  total_pass_touchdowns: null,
  total_rush_touchdowns: null,
  total_rec_touchdowns: null,
  avg_passer_rating: null,
  avg_passing_epa: null,
  avg_rushing_epa: null,
  avg_receiving_epa: null,
  avg_wopr: null,
  avg_racr: null,
  avg_pacr: null,
  avg_passing_cpoe: null,
  total_passing_first_downs: null,
  total_rushing_first_downs: null,
  total_receiving_first_downs: null,
};

export const MOCK_MAHOMES_2024_STATLINE: SeasonStatline = {
  ...MOCK_MAHOMES_2025_STATLINE,
  season_id: SEASON_IDS['2024_REGULAR'],
  year: 2024,
  games_played: 16,
  total_pass_yards: 3928,
  avg_pass_yards: 245.5,
  total_rush_yards: 307,
  avg_rush_yards: 19.19,
  total_rec_yards: 2,
  avg_rec_yards: 0.13,
  total_touchdowns: 28,
  avg_touchdowns: 1.75,
  total_targets: 1,
  avg_targets: 0.06,
  total_receptions: 1,
  avg_receptions: 0.06,
  total_rush_attempts: 58,
  avg_rush_attempts: 3.63,
  avg_fantasy_points_ppr: 17.69,
  avg_fantasy_points_std: 17.63,
};

export const MOCK_MAHOMES_PAGE_RESPONSE: PlayerPageResponse = {
  profile: MOCK_PROFILE_MAHOMES,
  current_season: MOCK_MAHOMES_2025_STATLINE,
  season_history: [
    MOCK_MAHOMES_2025_STATLINE,
    MOCK_MAHOMES_2024_STATLINE,
  ],
};


// ═══════════════════════════════════════════════════════════════════════════
// STATS RANGE RESPONSE — used by Player stat tiles and Compare
// ═══════════════════════════════════════════════════════════════════════════

/** Mahomes 2024 full season, served from aggregates (totals mode) */
export const MOCK_MAHOMES_2024_STATS_TOTALS: StatsRangeResponse = {
  player_id: 'a052f415-4ca5-553c-9dcf-11bf61580277',
  season_start: 2024,
  season_end: 2024,
  week_start: null,
  week_end: null,
  include_playoffs: false,
  display_mode: 'totals',
  games_played: 16,
  source: 'aggregates',
  total_snap_pct: null,      // Null on aggregates path (known gap)
  avg_snap_pct: null,          // Null on aggregates path (known gap)
  snap_count_warning: false,
  snap_count_warning_reason: null,
  // All numeric fields come back as floats even if they're counts
  pass_yards: 3928.0,
  pass_touchdowns: 26.0,
  pass_attempts: 581.0,
  pass_completions: 392.0,
  interceptions: 11.0,
  passer_rating: 93.5,
  sacks_suffered: 36.0,
  rush_yards: 307.0,
  rush_touchdowns: 2.0,
  rush_attempts: 58.0,
  rec_yards: 2.0,
  rec_touchdowns: 0.0,
  receptions: 1.0,
  targets: 1.0,
  fantasy_points_ppr: 283.02,
  fantasy_points_std: 282.02,
};

/** Jefferson 2024 full season averages */
export const MOCK_JEFFERSON_2024_STATS_AVG: StatsRangeResponse = {
  player_id: '841e3b09-906d-5c7d-8dea-baeed7062eed',
  season_start: 2024,
  season_end: 2024,
  week_start: null,
  week_end: null,
  include_playoffs: false,
  display_mode: 'averages',
  games_played: 17,
  source: 'aggregates',
  total_snap_pct: null,
  avg_snap_pct: null,
  snap_count_warning: false,
  snap_count_warning_reason: null,
  pass_yards: 1.29,
  pass_touchdowns: 0.0,
  pass_attempts: 0.06,
  pass_completions: 0.06,
  interceptions: 0.0,
  passer_rating: 118.8,
  sacks_suffered: 0.0,
  rush_yards: 0.18,
  rush_touchdowns: 0.0,
  rush_attempts: 0.06,
  rec_yards: 90.18,
  rec_touchdowns: 0.59,
  receptions: 6.06,
  targets: 9.06,
  fantasy_points_ppr: 18.68,
  fantasy_points_std: 12.62,
};


// ═══════════════════════════════════════════════════════════════════════════
// COMPARE RESPONSE — Jefferson 2024 vs Kelce 2020-2022, averages
// ═══════════════════════════════════════════════════════════════════════════

export const MOCK_COMPARE_JEFFERSON_VS_KELCE: ComparePlayersResponse = {
  player1: {
    profile: MOCK_PROFILE_JEFFERSON,
    stats: MOCK_JEFFERSON_2024_STATS_AVG,
    snap_warning: false,
    snap_warning_message: null,
    time_range_label: '2024 Full Season',
  },
  player2: {
    profile: {
      id: '4811679b-dbae-5c55-bcbe-64c5cc972d42',
      first_name: 'Travis',
      last_name: 'Kelce',
      full_name: 'Travis Kelce',
      position: 'TE',
      jersey_number: null,
      status: 'active',
      headshot_url: 'https://static.www.nfl.com/image/upload/f_auto,q_auto/league/ebc5j60djpinc9elvlc5',
      team_id: TEAM_IDS.KC,
      team_name: 'Kansas City Chiefs',
      team_abbreviation: 'KC',
      sport_id: SPORT_IDS.NFL,
      draft_year: null,
      draft_round: null,
      draft_pick: null,
      draft_capital_tier: null,
      college_name: null,
      college_conference_tier: null,
      college_final_targets_per_game: null,
      college_final_yards_per_rec: null,
      nfl_games_played: 112,
      external_id: '00-0030506',
    },
    stats: {
      player_id: '4811679b-dbae-5c55-bcbe-64c5cc972d42',
      season_start: 2020,
      season_end: 2022,
      week_start: null,
      week_end: null,
      include_playoffs: false,
      display_mode: 'averages',
      games_played: 48,
      source: 'game_logs',
      total_snap_pct: 2739,
      avg_snap_pct: 0.8229166666666666,
      snap_count_warning: false,
      snap_count_warning_reason: null,
      pass_yards: 0.08,
      pass_touchdowns: 0.0,
      pass_attempts: 0.04,
      pass_completions: 0.02,
      interceptions: 0.0,
      passer_rating: 61.45,
      sacks_suffered: 0.0,
      rush_yards: 0.17,
      rush_touchdowns: 0.02,
      rush_attempts: 0.08,
      rec_yards: 80.81,
      rec_touchdowns: 0.67,
      receptions: 6.4,
      targets: 8.98,
      fantasy_points_ppr: 18.58,
      fantasy_points_std: 12.18,
    },
    snap_warning: false,
    snap_warning_message: null,
    time_range_label: '2020–2022 Full Seasons',
  },
  meta: {
    sport: 'NFL',
    display_mode: 'averages',
    include_playoffs: false,
    cross_era_note:
      'This comparison spans the 2021 NFL schedule expansion from 16 to 17 games per season. Total stats are not directly comparable across this boundary. Per-game averages are the fair comparison.',
  },
};


// ═══════════════════════════════════════════════════════════════════════════
// MOCK API CLIENT — swap this for real fetch calls later
// ═══════════════════════════════════════════════════════════════════════════

/**
 * Simulated network delay for realistic loading states.
 * Set to 0 during development, 200-500ms when testing loading UI.
 */
const MOCK_LATENCY_MS = 300;

function delay<T>(value: T, ms: number = MOCK_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const mockApi = {
  getFeaturedPlayers: (sport: Sport = 'nfl'): Promise<FeaturedPlayersResponse> =>
    delay(MOCK_FEATURED_RESPONSE),

  getDataFreshness: (): Promise<DataFreshnessResponse> =>
    delay(MOCK_DATA_FRESHNESS),

  getPlayer: (playerId: string): Promise<PlayerPageResponse> => {
    // In real code this switches on the ID; for now returns Mahomes for any ID
    return delay(MOCK_MAHOMES_PAGE_RESPONSE);
  },

  getPlayerStats: (
    playerId: string,
    opts: {
      season_start: number;
      season_end: number;
      display_mode?: 'totals' | 'averages';
    }
  ): Promise<StatsRangeResponse> => {
    return delay(MOCK_MAHOMES_2024_STATS_TOTALS);
  },

  comparePlayers: (
    p1Id: string,
    p2Id: string
  ): Promise<ComparePlayersResponse> => {
    return delay(MOCK_COMPARE_JEFFERSON_VS_KELCE);
  },

  searchPlayers: (query: string, sport: Sport = 'nfl'): Promise<PlayerIndexItem[]> => {
    const lower = query.toLowerCase();
    const pool: PlayerIndexItem[] = [
      ...FEATURED_PLAYERS,
      ...EXTRA_SEARCHABLE_PLAYERS,
    ];
    const matches = pool.filter(
      (p) => p.full_name.toLowerCase().includes(lower)
    );
    return delay(matches.slice(0, 10));
  },
};
