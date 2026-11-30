/**
 * Your laning (pure): last hits, denies and gold at 10:00 from your stored parsed games, against
 * the best lane opponent, by lane role and over time. Everything is read from the replays; below
 * the minimums nothing is shown.
 */

/** Farm at 10:00 in one game, as stored with match extras (declared here: heroes don't import matches). */
export interface Lane10 {
  lastHits: number;
  denies: number | null;
  gold: number | null;
  opponentLastHits: number | null;
}

export interface LaneFarmGame {
  heroId: number;
  result: "win" | "loss";
  startedAt: Date;
  /** 1 safe lane, 2 mid, 3 off lane, 4 jungle; null when unknown. */
  laneRole: number | null;
  efficiencyPct: number | null;
  laneResult: "won" | "even" | "lost" | null;
  lane10: Lane10;
}

/** Medians need this many games. */
export const MIN_LANE_GAMES = 5;
/** "Lately" is your newest games, compared with the ones before. */
export const RECENT_LANE_GAMES = 10;
/** Games drawn in the per-game chart. */
export const CHART_LANE_GAMES = 20;
/** Latest parsed games read (the same window as Your wards and Your deaths). */
export const LANE_GAMES_LIMIT = 50;

export type LaneRoleKey = "safe" | "mid" | "off";
const ROLE_KEYS: Record<number, LaneRoleKey> = { 1: "safe", 2: "mid", 3: "off" };

export interface LaneFarm {
  games: number;
  /** Medians at 10:00; null below MIN_LANE_GAMES (or without the data). */
  lastHits: number | null;
  denies: number | null;
  gold: number | null;
  efficiencyPct: number | null;
  /**
   * Against the lane opponent with the most last hits at 10:00, in games with one: the share of
   * games you had more, and the median gap (yours minus theirs). null below MIN_LANE_GAMES.
   */
  vsOpponent: { games: number; aheadShare: number; gap: number } | null;
  /** Lane results (by gold at 10:00 against the lane). */
  lanes: { won: number; even: number; lost: number };
  /** Per lane role (jungle and unknown left out); medians null below MIN_LANE_GAMES. */
  byRole: Array<{ role: LaneRoleKey; games: number; lastHits: number | null; gold: number | null }>;
  /** Median last hits in your newest games against the ones before; null without enough of both. */
  trend: { recent: number; earlier: number; recentGames: number; earlierGames: number } | null;
  /** Your newest games, oldest first, for the chart. */
  chart: Array<{
    startedAt: Date;
    heroId: number;
    lastHits: number;
    opponentLastHits: number | null;
  }>;
}

export function median(xs: readonly number[]): number | null {
  if (xs.length === 0) return null;
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
}

const enough = (xs: readonly number[]) => (xs.length >= MIN_LANE_GAMES ? median(xs) : null);
const values = <T>(xs: readonly T[], f: (x: T) => number | null) =>
  xs.flatMap((x) => {
    const v = f(x);
    return v === null ? [] : [v];
  });

/** `games` newest first, as stored. */
export function laneFarm(games: readonly LaneFarmGame[]): LaneFarm {
  const newest = [...games].sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime());
  const lh = (g: LaneFarmGame) => g.lane10.lastHits;

  const faced = newest.filter((g) => g.lane10.opponentLastHits !== null);
  const vsOpponent =
    faced.length >= MIN_LANE_GAMES
      ? {
          games: faced.length,
          aheadShare:
            faced.filter((g) => g.lane10.lastHits > g.lane10.opponentLastHits!).length /
            faced.length,
          gap: median(faced.map((g) => g.lane10.lastHits - g.lane10.opponentLastHits!))!,
        }
      : null;

  const byRole = ([1, 2, 3] as const).flatMap((role) => {
    const gs = newest.filter((g) => g.laneRole === role);
    return gs.length === 0
      ? []
      : [
          {
            role: ROLE_KEYS[role]!,
            games: gs.length,
            lastHits: enough(gs.map(lh)),
            gold: enough(values(gs, (g) => g.lane10.gold)),
          },
        ];
  });

  const recent = newest.slice(0, RECENT_LANE_GAMES);
  const earlier = newest.slice(RECENT_LANE_GAMES);
  const trend =
    recent.length === RECENT_LANE_GAMES && earlier.length >= MIN_LANE_GAMES
      ? {
          recent: median(recent.map(lh))!,
          earlier: median(earlier.map(lh))!,
          recentGames: recent.length,
          earlierGames: earlier.length,
        }
      : null;

  return {
    games: newest.length,
    lastHits: enough(newest.map(lh)),
    denies: enough(values(newest, (g) => g.lane10.denies)),
    gold: enough(values(newest, (g) => g.lane10.gold)),
    efficiencyPct: enough(values(newest, (g) => g.efficiencyPct)),
    vsOpponent,
    lanes: {
      won: newest.filter((g) => g.laneResult === "won").length,
      even: newest.filter((g) => g.laneResult === "even").length,
      lost: newest.filter((g) => g.laneResult === "lost").length,
    },
    byRole,
    trend,
    chart: newest
      .slice(0, CHART_LANE_GAMES)
      .reverse()
      .map((g) => ({
        startedAt: g.startedAt,
        heroId: g.heroId,
        lastHits: g.lane10.lastHits,
        opponentLastHits: g.lane10.opponentLastHits,
      })),
  };
}
