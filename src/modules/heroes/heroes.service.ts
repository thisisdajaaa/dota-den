import { BENCH_GAMES_LIMIT, myBenchmarks, type MyBenchmarks } from "./domain/my-benchmarks";
import { positionBreakdown } from "@/modules/meta/domain/position";
import { err, ok, type Result } from "@/common/result";
import {
  averageOf,
  heroIndex,
  heroRecord,
  highRankComparison,
  isNotableItem,
  itemPurchases,
  matchups,
  winRateTrend,
  type HeroGame,
  type HeroIndexRow,
  type HeroRecord,
  type HighRankComparison,
} from "./domain/hero-stats";
import { heroCoaching, itemImpact, type HeroCoaching } from "./domain/hero-coaching";
import { buildCheck, type BuildCheck } from "./domain/build-check";
import { heroProgress } from "./domain/hero-progress";
import { deeperStats, type DeeperStats } from "./domain/deeper-stats";
import {
  mapWards,
  WARD_GAMES_LIMIT,
  wardHabits,
  type MapWard,
  type WardHabits,
} from "./domain/ward-habits";
import { runeHabits, type RuneHabits } from "./domain/rune-habits";
import { ITEM_GAMES_LIMIT, itemHabits, type ItemHabits } from "./domain/item-habits";
import { LANE_GAMES_LIMIT, laneFarm, type LaneFarm } from "./domain/lane-farm";
import { DEATH_GAMES_LIMIT, deathHabits, type DeathHabits } from "./domain/death-habits";
import { lineupProgress, ownMatchups } from "./domain/own-matchups";
import type { MatchupsFilter } from "./schemas/matchups-filter.schema";
import type {
  HeroCatalogEntry,
  HighRankBuilds,
  HighRankStats,
  ItemCatalog,
  LaneHistory,
  OwnHeroGames,
  OwnLineups,
  PlayerHeroSource,
  SourceError,
  StoredExtras,
} from "./heroes.ports";
import type {
  HeroDetailsView,
  HeroOverview,
  LaneBreakdownView,
  MatchupsView,
  OwnMatchupsView,
} from "./dtos/responses/heroes.dto";

/** Games on the hero fetched from OpenDota for GPM, XPM and items (one upstream call). */
export const RECENT_HERO_GAMES = 100;

export class HeroesService {
  constructor(
    private readonly deps: {
      own: OwnHeroGames;
      lineups: OwnLineups;
      player: PlayerHeroSource;
      highRank: HighRankStats;
      lanes: LaneHistory;
      extras: StoredExtras;
      /** High-rank builds for the build check; absent when not wired. */
      builds?: HighRankBuilds;
      /** The hero catalog (ids and roles). */
      heroes: () => Promise<readonly HeroCatalogEntry[]>;
      items: () => Promise<ItemCatalog>;
    },
  ) {}

  /** Every hero you've played (from your imported games). */
  async index(accountId32: number): Promise<HeroIndexRow[]> {
    return heroIndex(await this.deps.own.games(accountId32));
  }

  /** Your record and win-rate trend on one hero (from your imported games). */
  /** `timeZone` is the viewer's, for the win rate trend's day boundaries. */
  async overview(accountId32: number, heroId: number, timeZone: string): Promise<HeroOverview> {
    const games: HeroGame[] = (await this.deps.own.games(accountId32, heroId)).filter(
      (g) => g.heroId === heroId,
    );
    return {
      heroId,
      record: heroRecord(games),
      trend: winRateTrend(games, { timeZone }),
    };
  }

  /** Who you lose to (and beat, and win with), from the lineups of your own imported games. */
  async ownMatchups(
    accountId32: number,
    filter: MatchupsFilter,
    now: Date,
  ): Promise<OwnMatchupsView> {
    const [{ games, latestPatch }, coverage] = await Promise.all([
      this.deps.lineups.games(accountId32, filter, now),
      this.deps.lineups.coverage(accountId32),
    ]);
    return {
      filter,
      matchups: ownMatchups(games),
      progress: lineupProgress(coverage),
      latestPatch,
    };
  }

  async matchups(accountId32: number, heroId: number): Promise<Result<MatchupsView, SourceError>> {
    const res = await this.deps.player.matchups(accountId32, heroId);
    if (!res.ok) return res;
    return ok({ games: res.value.games, matchups: matchups(res.value.rows, heroId) });
  }

  async details(
    accountId32: number,
    heroId: number,
  ): Promise<Result<HeroDetailsView, SourceError>> {
    const [res, catalog] = await Promise.all([
      this.deps.player.recentGames(accountId32, heroId, RECENT_HERO_GAMES),
      this.deps.items(),
    ]);
    if (!res.ok) return res;
    const games = res.value;
    const notable = (key: string) => {
      const item = catalog.get(key);
      return item !== undefined && isNotableItem(item);
    };
    return ok({
      sample: games.length,
      gpm: averageOf(games.map((g) => g.goldPerMin)),
      xpm: averageOf(games.map((g) => g.xpPerMin)),
      items: catalog.size === 0 ? null : itemPurchases(games, notable),
      impact: catalog.size === 0 ? null : itemImpact(games, notable),
      progress: heroProgress(
        games.flatMap((g) =>
          g.startedAt
            ? [
                {
                  startedAt: g.startedAt,
                  durationSec: g.durationSec ?? 0,
                  won: g.won ?? null,
                  goldPerMin: g.goldPerMin,
                  xpPerMin: g.xpPerMin,
                  lastHits: g.lastHits ?? null,
                  kills: g.kills ?? 0,
                  deaths: g.deaths ?? 0,
                  assists: g.assists ?? 0,
                },
              ]
            : [],
        ),
      ),
    });
  }

  /**
   * Item timings in wins vs losses and lane results by role, from the stored extras of your
   * parsed games on the hero. null when the item catalog is unavailable.
   */
  async coaching(accountId32: number, heroId: number): Promise<HeroCoaching | null> {
    const [{ games, parsedGames }, catalog] = await Promise.all([
      this.deps.extras.forHero(accountId32, heroId),
      this.deps.items(),
    ]);
    if (catalog.size === 0) return null;
    return heroCoaching(games, parsedGames, (key) => {
      const item = catalog.get(key);
      return item !== undefined && isNotableItem(item);
    });
  }

  /**
   * Build check (Plus): your item timings against Legend–Immortal pubs at your position, with
   * one suggestion. null when the item catalog or the high-rank builds are unavailable.
   */
  async buildCheck(accountId32: number, heroId: number): Promise<BuildCheck | null> {
    if (!this.deps.builds) return null;
    const [{ games }, catalog, positions] = await Promise.all([
      this.deps.extras.forHero(accountId32, heroId),
      this.deps.items(),
      this.deps.builds.forHero(heroId).catch(() => null),
    ]);
    if (catalog.size === 0 || !positions) return null;
    const byId = new Map(
      [...catalog.values()].flatMap((i) => (i.id === undefined ? [] : [[i.id, i] as const])),
    );
    return buildCheck(
      games,
      positions,
      (id) => byId.get(id)?.key,
      (key) => {
        const item = catalog.get(key);
        return item !== undefined && isNotableItem(item);
      },
    );
  }

  /** Your record next to public high-rank games on the hero. */
  async highRank(
    heroId: number,
    record: HeroRecord,
  ): Promise<Result<HighRankComparison, SourceError>> {
    const res = await this.deps.highRank.heroStats();
    if (!res.ok) return res;
    const comparison = highRankComparison(
      record,
      res.value.find((h) => h.heroId === heroId) ?? null,
    );
    return comparison ? ok(comparison) : err({ type: "not_found" });
  }

  /** Where you play (positions 1–5) and your win rate in each, from recent lane data. */
  async laneBreakdown(accountId32: number): Promise<Result<LaneBreakdownView, SourceError>> {
    const heroes = await this.deps.heroes();
    if (heroes.length === 0) return err({ type: "unavailable", cause: "hero catalog" });
    const res = await this.deps.lanes.recentLanes(accountId32);
    if (!res.ok) return res;
    const roles = new Map(heroes.map((h) => [h.id, h.roles]));
    return ok({
      breakdown: positionBreakdown(res.value.games, (id) => roles.get(id)),
      windowDays: res.value.windowDays,
    });
  }

  /**
   * Deeper stats (Plus): your whole imported history (or one hero) split by patch, position,
   * time of day, game length, lane result and lane partner.
   */
  async splits(
    accountId32: number,
    opts: { heroId?: number; timeZone: string },
  ): Promise<DeeperStats> {
    const [games, lanes, heroes] = await Promise.all([
      this.deps.own.games(accountId32, opts.heroId),
      this.deps.extras.lanes?.(accountId32) ?? Promise.resolve([]),
      this.deps.heroes(),
    ]);
    const roles = new Map(heroes.map((h) => [h.id, h.roles]));
    return deeperStats(
      games.map((g) => ({ ...g, durationSec: g.durationSec ?? 0 })),
      opts.heroId === undefined ? lanes : lanes.filter((l) => l.heroId === opts.heroId),
      { timeZone: opts.timeZone, rolesOf: (id) => roles.get(id) },
    );
  }

  /**
   * Your wards and runes: habits and map spots from your latest parsed games (optionally on
   * one hero).
   * Reads stored extras only: no OpenDota call.
   */
  async wards(
    accountId32: number,
    opts: { heroId?: number } = {},
  ): Promise<{ habits: WardHabits; spots: MapWard[]; runes: RuneHabits }> {
    const games = (await this.deps.extras.wards?.(accountId32, WARD_GAMES_LIMIT)) ?? [];
    const mine = opts.heroId === undefined ? games : games.filter((g) => g.heroId === opts.heroId);
    return { habits: wardHabits(mine), spots: mapWards(mine), runes: runeHabits(mine) };
  }

  /**
   * Your deaths: when you die and who kills you, from your latest parsed games (optionally on
   * one hero). Reads stored extras only: no OpenDota call.
   */
  async deaths(accountId32: number, opts: { heroId?: number } = {}): Promise<DeathHabits> {
    const games = (await this.deps.extras.deaths?.(accountId32, DEATH_GAMES_LIMIT)) ?? [];
    return deathHabits(
      opts.heroId === undefined ? games : games.filter((g) => g.heroId === opts.heroId),
    );
  }

  /**
   * Your laning: farm at 10:00 against your lane opponents, from your latest parsed games
   * (optionally on one hero). Reads stored extras only: no OpenDota call.
   */
  async laneFarm(accountId32: number, opts: { heroId?: number } = {}): Promise<LaneFarm> {
    const games = (await this.deps.extras.laneFarm?.(accountId32, LANE_GAMES_LIMIT)) ?? [];
    return laneFarm(
      opts.heroId === undefined ? games : games.filter((g) => g.heroId === opts.heroId),
    );
  }

  /**
   * Your items: what you build across your heroes, when, and your record with and without it,
   * from your latest parsed games (optionally on one hero). Reads stored extras only.
   */
  async items(accountId32: number, opts: { heroId?: number } = {}): Promise<ItemHabits> {
    const stored = (await this.deps.extras.items?.(accountId32, ITEM_GAMES_LIMIT)) ?? [];
    const mine =
      opts.heroId === undefined ? stored : stored.filter((g) => g.heroId === opts.heroId);
    return itemHabits(
      mine.map((g) => ({
        heroId: g.heroId,
        result: g.result,
        startedAt: g.startedAt,
        items: g.itemTimings,
      })),
    );
  }

  /** Your benchmarks: your percentiles against others on your heroes, optionally one hero. */
  async benchmarks(accountId32: number, opts: { heroId?: number } = {}): Promise<MyBenchmarks> {
    const stored = (await this.deps.extras.bench?.(accountId32, BENCH_GAMES_LIMIT)) ?? [];
    return myBenchmarks(
      opts.heroId === undefined ? stored : stored.filter((g) => g.heroId === opts.heroId),
    );
  }
}
