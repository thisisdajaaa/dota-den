import type { Result } from "@/common/result";
import type {
  ProviderError,
  PlayerProfileSnapshot,
  RankedResultRow,
  HeroInfo,
  DashboardFilter,
  DashboardFact,
  DashboardFacts,
  DashboardView,
  ItemInfo,
  LineupCoverage,
  LineupFacts,
  LineupFilter,
} from "./domain/read-models";

export type {
  ProviderError,
  PlayerProfileSnapshot,
  RankedResultRow,
  HeroInfo,
  DashboardRange,
  DashboardMode,
  DashboardFilter,
  DashboardFact,
  DashboardFacts,
  DashboardSummaryFact,
  DashboardView,
  ItemInfo,
  LineupCoverage,
  LineupFact,
  LineupFacts,
  LineupFilter,
} from "./domain/read-models";
import type { DataOwner } from "@/common/privacy/user-data";
import type { CoachFactSheet, CoachLocale } from "./domain/coach-facts";
import type { CoachPoint } from "./domain/coach-review";
import type { MatchDetail } from "./domain/match-detail";
import type { PlayerBenchmarks } from "./domain/match-performance";
import type { ExtrasDeaths, ExtrasLane10, ExtrasWard, MatchExtras } from "./domain/match-extras";
import type { RunePickup } from "./domain/match-runes";
import type { MatchListFilter } from "./schemas/match-list-filter.schema";
import type { PatchTimelineEntry } from "./domain/patch-assignment";
import type { PlayerMatchFact, Provenance } from "./domain/player-match-fact";

/** Provider-neutral match row after the anti-corruption layer; policies not yet applied. */
export interface ImportedPlayerMatch extends Omit<
  PlayerMatchFact,
  "queue" | "patch" | "ranked" | "provenance"
> {
  partySize: number | null;
  provenance: Provenance;
}

export interface ImportedPage {
  matches: ImportedPlayerMatch[];
  /** Rows dropped because they failed validation. */
  rejectedCount: number;
}

/** Per-call limits for a slow upstream request (timeout, retries, circuit isolation). */
export interface ProviderCallOptions {
  timeoutMs?: number;
  maxRetries?: number;
  /** Failures don't count toward the provider's circuit breaker. */
  isolated?: boolean;
}

export interface MatchProvider {
  fetchPlayerMatches(
    accountId32: number,
    page: { offset: number; limit: number },
    call?: ProviderCallOptions,
  ): Promise<Result<ImportedPage, ProviderError>>;
  fetchPlayerProfile(accountId32: number): Promise<Result<PlayerProfileSnapshot, ProviderError>>;
  /**
   * Ask the upstream to (re)fetch this player's full match history from Steam. Needed after
   * a player turns on "Expose Public Match Data": the upstream doesn't notice on its own.
   */
  requestHistoryRefresh(accountId32: number): Promise<Result<true, ProviderError>>;
}

export interface PatchTimelineSource {
  getTimeline(): Promise<Result<PatchTimelineEntry[], ProviderError>>;
}

export interface MatchFactsPort {
  upsertMany(facts: readonly PlayerMatchFact[]): Promise<{ inserted: number; updated: number }>;
  /** Imported games stored before lineups were kept (to be re-read for them). */
  countWithoutLineups(accountId32: number): Promise<number>;
}

export interface SyncState {
  accountId32: number;
  lastSyncAt: Date | null;
  newestStartedAt: Date | null;
  backfillOffset: number;
  backfillComplete: boolean;
  /** Last time we asked the upstream to refetch this player's history. */
  historyRefreshRequestedAt: Date | null;
  /**
   * The first time we asked (optional: older documents and tests predate it). While nothing is
   * imported we re-ask often, so the latest request alone can't say how long we've waited.
   */
  historyFirstRequestedAt?: Date | null;
  /** When the last full re-walk after a refresh request started. */
  rescannedAt: Date | null;
  /** Lineup backfill: next upstream offset to re-read older games' lineups from. */
  lineupBackfillOffset: number;
  /** Every stored game has been re-read for its lineups (or the history ran out). */
  lineupBackfillComplete: boolean;
}

export type LockOutcome =
  { type: "acquired"; state: SyncState } | { type: "locked" } | { type: "cooldown"; retryAt: Date };

export interface SyncStatesPort {
  /**
   * Atomically take the per-account lock if not held and not cooling down.
   * `backfillCooldownMs` applies instead of `cooldownMs` while history is still importing.
   */
  acquire(
    accountId32: number,
    opts: { now: Date; lockTtlMs: number; cooldownMs: number; backfillCooldownMs: number },
  ): Promise<LockOutcome>;
  release(accountId32: number, next: Omit<SyncState, "accountId32">): Promise<void>;
  /** Release without recording a completed sync (so the user can retry). */
  abandon(accountId32: number): Promise<void>;
  get(accountId32: number): Promise<SyncState | null>;
  /** Accounts to sync in the background, least recently synced first. */
  dueForSync(limit: number): Promise<number[]>;
}

export interface ImportStatus {
  sync: SyncState | null;
  totals: { all: number; solo: number; party: number; unknown: number };
}

export interface MatchListPage {
  items: DashboardFact[];
  nextCursor: string | null;
  /** Matches in the filtered list (every filter applied), across all pages. */
  matching: number;
  /**
   * Record under every filter except `result`: a "wins only" view still reports the real
   * wins and losses for the same heroes/queues/time, instead of a meaningless 100%.
   */
  record: { games: number; wins: number };
  latestPatch: string | null;
}

export interface MatchQueries {
  importStatus(accountId32: number): Promise<ImportStatus>;
  listMatches(
    accountId32: number,
    filter: MatchListFilter,
    now: Date,
    limit: number,
    /** Only these matches (e.g. the ones you tagged); undefined for all. */
    onlyMatchIds?: readonly string[],
  ): Promise<MatchListPage>;
  /** Ranked results in a time range (for the MMR calendar). */
  rankedResults(accountId32: number, range: { from: Date; to: Date }): Promise<RankedResultRow[]>;
  /** Every imported game (all types) that started in a time range, oldest first. */
  factsBetween(accountId32: number, range: { from: Date; to: Date }): Promise<DashboardFact[]>;
  /** When the oldest imported game started; null before the first import. */
  firstStartedAt(accountId32: number): Promise<Date | null>;
  /** Heroes this account has imported matches on, most played first. */
  playedHeroes(accountId32: number): Promise<Array<{ heroId: number; games: number }>>;
  dashboardFacts(accountId32: number, filter: DashboardFilter, now: Date): Promise<DashboardFacts>;
  /**
   * Every imported game (or every game on one hero), newest first: hero pages need the whole
   * history, not the dashboard's newest 5,000.
   */
  heroFacts(accountId32: number, heroId?: number): Promise<DashboardFact[]>;
  /**
   * The dashboard's games: the same rows as dashboardFacts, but only the summary's fields,
   * plus the newest `recent` games in full.
   */
  dashboardView(
    accountId32: number,
    filter: DashboardFilter,
    now: Date,
    recent: number,
  ): Promise<DashboardView>;
  /** Your games with both lineups, for matchups from your own games. */
  lineupFacts(accountId32: number, filter: LineupFilter, now: Date): Promise<LineupFacts>;
  /** How far the lineup backfill has got. */
  lineupCoverage(accountId32: number): Promise<LineupCoverage>;
  /** Matches that started after `after`, oldest first, skipping `excludeMatchIds` (the Discord feed). */
  startedAfter(
    accountId32: number,
    after: Date,
    opts: { excludeMatchIds: readonly string[]; limit: number },
  ): Promise<Array<DashboardFact & { gameMode: number | null }>>;
}

export interface HeroCatalog {
  getHeroes(): Promise<Result<HeroInfo[], ProviderError>>;
}

export interface MatchDetailProvider {
  fetchMatch(matchId: string): Promise<Result<MatchDetail, ProviderError>>;
  /** Ask the upstream to parse the replay (laning, item timings, wards). */
  requestParse(matchId: string): Promise<Result<true, ProviderError>>;
  getItems(): Promise<Result<ItemInfo[], ProviderError>>;
}

/** Everything the matches feature reads from OpenDota (the adapter implements it). */
export interface OpenDotaMatchesSource
  extends MatchProvider, PatchTimelineSource, HeroCatalog, MatchDetailProvider {
  fetchPlayerMatches(
    accountId32: number,
    page: { offset: number; limit: number },
    opts?: { cacheTtlMs?: number; includedAccountId?: number } & ProviderCallOptions,
  ): Promise<Result<ImportedPage, ProviderError>>;
}

/** An imported parsed game whose extras aren't stored yet. */
export interface PendingExtras {
  matchId: string;
  heroId: number;
  side: "radiant" | "dire";
  result: "win" | "loss";
  startedAt: Date;
}

/** One stored parsed game's lane (for deeper stats). */
export type StoredLane = Pick<
  MatchExtras,
  | "matchId"
  | "heroId"
  | "laneRole"
  | "roaming"
  | "laneResult"
  | "lanePartnerHeroIds"
  | "laneOpponentHeroIds"
  | "teamGold"
>;

/** Stored per-match extras (match_extras) and the parsed games still waiting for them. */
/** One stored parsed game's wards (for "Your wards"). */
export interface StoredWardGame {
  matchId: string;
  heroId: number;
  startedAt: Date;
  result: MatchExtras["result"];
  /** null on games stored before the side was kept. */
  side: "radiant" | "dire" | null;
  wards: ExtrasWard[];
  /** null on games stored before runes were kept. */
  runes: RunePickup[] | null;
}

/** One stored parsed game's deaths (for "Your deaths"). */
export interface StoredDeathGame {
  matchId: string;
  heroId: number;
  startedAt: Date;
  result: MatchExtras["result"];
  deaths: ExtrasDeaths;
}

/** One stored parsed game's farm at 10 minutes (for "Your laning"). */
export interface StoredLaneFarmGame {
  matchId: string;
  heroId: number;
  startedAt: Date;
  result: MatchExtras["result"];
  laneRole: number | null;
  efficiencyPct: number | null;
  laneResult: MatchExtras["laneResult"];
  lane10: ExtrasLane10;
}

/** One stored parsed game's completed items (for "Your items"). */
export interface StoredItemGame {
  matchId: string;
  heroId: number;
  startedAt: Date;
  result: MatchExtras["result"];
  itemTimings: MatchExtras["itemTimings"];
}

/** One stored game's percentiles against others on the hero (for "Your benchmarks"). */
export interface StoredBenchGame {
  matchId: string;
  heroId: number;
  startedAt: Date;
  result: MatchExtras["result"];
  bench: PlayerBenchmarks;
}

export interface MatchExtrasStore {
  /** Your parsed imported games with no extras stored yet, newest first. */
  pendingParsed(accountId32: number, limit: number): Promise<PendingExtras[]>;
  /** Match details fetched for you since `since` (the daily cap). */
  fetchedSince(accountId32: number, since: Date): Promise<number>;
  /**
   * Holds the account's extras run until `until`, across servers. False while another run
   * (on any server) holds it, or when the account has never synced.
   */
  lease(accountId32: number, now: Date, until: Date): Promise<boolean>;
  /** Ends the hold taken until `until` (a lapsed hold another run has taken is left alone). */
  releaseLease(accountId32: number, until: Date): Promise<void>;
  save(extras: MatchExtras, fetchedAt: Date): Promise<void>;
  /** Your stored extras from parsed replays on one hero, newest first. */
  forHero(accountId32: number, heroId: number): Promise<MatchExtras[]>;
  /** Lanes of all your stored parsed games, newest first. */
  lanesForAccount(accountId32: number): Promise<StoredLane[]>;
  /** Wards from your latest `limit` stored parsed games that have them, newest first. */
  wardsForAccount(accountId32: number, limit: number): Promise<StoredWardGame[]>;
  /** Deaths from your latest `limit` stored parsed games that have them, newest first. */
  deathsForAccount(accountId32: number, limit: number): Promise<StoredDeathGame[]>;
  /** Farm at 10:00 from your latest `limit` stored parsed games that have it, newest first. */
  laneFarmForAccount(accountId32: number, limit: number): Promise<StoredLaneFarmGame[]>;
  /** Completed items from your latest `limit` stored parsed games with any, newest first. */
  itemsForAccount(accountId32: number, limit: number): Promise<StoredItemGame[]>;
  /** Percentiles from your latest `limit` stored games that have them, newest first. */
  benchForAccount(accountId32: number, limit: number): Promise<StoredBenchGame[]>;
  /** Your imported games on the hero that OpenDota has parsed (stored or not). */
  parsedGamesOnHero(accountId32: number, heroId: number): Promise<number>;
  exportForOwner(owner: { accountId32: number }): Promise<Array<Record<string, unknown>>>;
  deleteForOwner(owner: { accountId32: number }): Promise<number>;
}

// --------------------------------- AI match coach (ADR 0014) ---------------------------------

export type CoachWriterError =
  { type: "unavailable"; cause: string } | { type: "invalid_response"; cause: string };

/** The language model behind the coach. Returns its JSON unvalidated (the service checks it). */
export interface CoachWriter {
  readonly model: string;
  write(
    sheet: CoachFactSheet,
    opts: { locale: CoachLocale; problems?: readonly string[] },
  ): Promise<Result<unknown, CoachWriterError>>;
}

/** What identifies one stored review: the same match, player, model, prompt and language. */
export interface CoachReviewKey {
  matchId: string;
  accountId32: number;
  model: string;
  promptVersion: string;
  locale: CoachLocale;
}

export interface StoredCoachReview extends CoachReviewKey {
  userId: string;
  /** The facts the review was written from: the UI renders numbers from these. */
  sheet: CoachFactSheet;
  points: CoachPoint[];
  createdAt: Date;
}

/** Reviews kept for good, one per key (re-opening one never calls the model again). */
export interface CoachReviewsPort {
  get(key: CoachReviewKey): Promise<StoredCoachReview | null>;
  /** Stores the review unless one exists for its key; returns the stored one either way. */
  save(review: StoredCoachReview): Promise<StoredCoachReview>;
  exportForOwner(owner: DataOwner): Promise<Array<Record<string, unknown>>>;
  deleteForOwner(owner: DataOwner): Promise<number>;
}

export type CoachReservation = { ok: true; id: string } | { ok: false };

/** Free players' coach reviews (the rolling-window quota). Only finished reviews count. */
export interface CoachUsagePort {
  /** When this user's counted reviews were written, since `since`. */
  usesSince(userId: string, since: Date): Promise<Date[]>;
  /**
   * Holds one of the window's slots while a review is written, so two tabs can't both use the
   * last one. Refused when the window is full (counted reviews plus live holds).
   */
  reserve(
    userId: string,
    opts: { matchId: string; now: Date; limit: number; windowMs: number; holdMs: number },
  ): Promise<CoachReservation>;
  /** The review was written: the hold becomes a counted use. */
  confirm(id: string, now: Date): Promise<void>;
  /** The review wasn't written: give the slot back. */
  release(id: string): Promise<void>;
  exportForOwner(owner: DataOwner): Promise<Array<Record<string, unknown>>>;
  deleteForOwner(owner: DataOwner): Promise<number>;
}

/** Auto parse requests for Plus (ADR 0014): recent unparsed games, and a dedupe record. */
/** Plus auto post-game reviews: which games to review, and a dedupe record per player. */
export interface AutoReviewsPort {
  /** This player's imported ranked games since `since`, newest first. */
  recentRanked(accountId32: number, since: Date, limit: number): Promise<string[]>;
  /** Claims one game for one player's automatic review; false when it's already scheduled. */
  claim(userId: string, matchId: string, now: Date, ttlMs: number): Promise<boolean>;
  exportForOwner(owner: DataOwner): Promise<Record<string, unknown>[]>;
  deleteForOwner(owner: DataOwner): Promise<number>;
}

export interface ParseRequestsPort {
  /** Imported games of this player that OpenDota hadn't parsed, newest first. */
  recentUnparsed(accountId32: number, since: Date, limit: number): Promise<string[]>;
  /** Claims a match for one parse request; false when it was asked for recently. */
  claim(matchId: string, now: Date, ttlMs: number): Promise<boolean>;
  /** Forgets a claim whose request didn't go out. */
  release(matchId: string): Promise<void>;
}
