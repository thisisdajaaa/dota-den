import type { BenchGame } from "./domain/my-benchmarks";
import type { DeathGame } from "./domain/death-habits";
import type { LaneFarmGame } from "./domain/lane-farm";
import type { StoredItems } from "./domain/item-habits";
import type { WardGame } from "./domain/ward-habits";
import type { HighRankPosition } from "./domain/build-check";
import type { LaneGame } from "@/modules/meta/domain/position";
import type { Result } from "@/common/result";
import type { CoachingGame } from "./domain/hero-coaching";
import type { SplitLane } from "./domain/deeper-stats";
import type { HeroGame, ItemMeta, MatchupRow } from "./domain/hero-stats";
import type { LineupGame } from "./domain/own-matchups";
import type { MatchupsFilter } from "./schemas/matchups-filter.schema";

export type SourceError =
  | { type: "rate_limited"; retryAfterMs: number | null }
  | { type: "unavailable"; cause: string }
  | { type: "not_found" }
  | { type: "invalid_payload"; cause: string };

export type SourceResult<T> = Promise<Result<T, SourceError>>;

/** Your imported games (our database), for records and trends. */
export interface OwnHeroGames {
  /** Every imported game, or every game on `heroId`. */
  games(accountId32: number, heroId?: number): Promise<HeroGame[]>;
}

/** Your imported games with both lineups (our database), and how far their backfill is. */
export interface OwnLineups {
  games(
    accountId32: number,
    filter: MatchupsFilter,
    now: Date,
  ): Promise<{ games: LineupGame[]; latestPatch: string | null }>;
  coverage(accountId32: number): Promise<{ total: number; withLineups: number; complete: boolean }>;
}

/** Per-game extras OpenDota keeps for your games on a hero (not stored by us). */
export interface HeroGameExtras {
  matchId: string;
  goldPerMin: number | null;
  xpPerMin: number | null;
  /** Item key → times bought; null when the replay wasn't parsed. */
  purchase: Record<string, number> | null;
  startedAt?: Date | null;
  durationSec?: number | null;
  won?: boolean | null;
  lastHits?: number | null;
  kills?: number | null;
  deaths?: number | null;
  assists?: number | null;
}

/** OpenDota's per-player hero data. */
export interface PlayerHeroSource {
  /**
   * With/against counts for every other hero, over the games where you played `heroId`,
   * plus your total games on it (OpenDota's count).
   */
  matchups(
    accountId32: number,
    heroId: number,
  ): SourceResult<{ games: number; rows: MatchupRow[] }>;
  /** Your most recent games on `heroId` (newest first), with GPM, XPM and purchases. */
  recentGames(accountId32: number, heroId: number, limit: number): SourceResult<HeroGameExtras[]>;
}

/** Public high-rank (brackets 6–8 combined) records per hero. */
export interface HighRankStats {
  heroStats(): SourceResult<Array<{ heroId: number; games: number; wins: number }>>;
}

/** Your recent games with lane info (the Meta page's source). */
export interface LaneHistory {
  recentLanes(accountId32: number): SourceResult<{ windowDays: number; games: LaneGame[] }>;
}

/** High-rank (Legend–Immortal) pub builds per position, shared and cached (STRATZ). */
export interface HighRankBuilds {
  /** null when unavailable (no STRATZ, or it can't answer right now). */
  forHero(heroId: number): Promise<HighRankPosition[] | null>;
}

export interface HeroCatalogEntry {
  id: number;
  roles: readonly string[];
}

export type ItemCatalog = ReadonlyMap<string, ItemMeta>;

/** Stored extras of your parsed games (item timings, lanes), filled a few per day. */
export interface StoredExtras {
  forHero(
    accountId32: number,
    heroId: number,
  ): Promise<{ games: CoachingGame[]; parsedGames: number }>;
  /** Lanes of every stored parsed game (deeper stats); absent when not wired. */
  lanes?(accountId32: number): Promise<SplitLane[]>;
  /** Wards from your latest `limit` stored parsed games with ward logs; absent when not wired. */
  wards?(accountId32: number, limit: number): Promise<WardGame[]>;
  /** Deaths from your latest `limit` stored parsed games with kill logs; absent when not wired. */
  deaths?(accountId32: number, limit: number): Promise<DeathGame[]>;
  /** Farm at 10:00 from your latest `limit` stored parsed games; absent when not wired. */
  laneFarm?(accountId32: number, limit: number): Promise<LaneFarmGame[]>;
  /** Completed items from your latest `limit` stored parsed games; absent when not wired. */
  items?(accountId32: number, limit: number): Promise<StoredItems[]>;
  /** Percentiles from your latest `limit` stored games; absent when not wired. */
  bench?(accountId32: number, limit: number): Promise<BenchGame[]>;
}
