/**
 * Your benchmarks (pure): how your numbers compare with other players' games on the same hero,
 * from OpenDota's percentiles stored with your games. A percentile is the share of games on that
 * hero you beat (and, when OpenDota gives it, games at that match's rank). Nothing is estimated:
 * below the minimums a figure is left out.
 */

/** Stats in display order (declared here: heroes don't import matches). */
export const BENCH_STATS = [
  "gold_per_min",
  "xp_per_min",
  "last_hits_per_min",
  "hero_damage_per_min",
  "tower_damage",
  "hero_healing_per_min",
] as const;
export type BenchStat = (typeof BENCH_STATS)[number];

export interface BenchValue {
  raw: number;
  /** 0–1. */
  pct: number;
  pctBracket: number | null;
}

export interface BenchGame {
  heroId: number;
  result: "win" | "loss";
  startedAt: Date;
  bench: Partial<Record<BenchStat, BenchValue>>;
}

/** Latest games read. */
export const BENCH_GAMES_LIMIT = 100;
/** A median needs this many games. */
export const MIN_BENCH_GAMES = 5;
/** "Lately" is your newest games, compared with the ones before. */
export const RECENT_BENCH_GAMES = 10;
/** Stats shown per hero. */
export const HERO_BENCH_STATS = [
  "gold_per_min",
  "xp_per_min",
  "last_hits_per_min",
  "hero_damage_per_min",
] as const satisfies readonly BenchStat[];

export interface StatSummary {
  stat: BenchStat;
  games: number;
  /** Median percentile against all games on your heroes; null below MIN_BENCH_GAMES. */
  pct: number | null;
  /** Median percentile against games at your matches' rank, in games that have one. */
  pctBracket: number | null;
  /** Median percentile in your newest games and in the ones before; null without enough of both. */
  trend: { recent: number; earlier: number; earlierGames: number } | null;
}

export interface HeroBench {
  heroId: number;
  games: number;
  /** Median percentile per stat; null below MIN_BENCH_GAMES games with that stat. */
  pct: Record<(typeof HERO_BENCH_STATS)[number], number | null>;
  /** Median gold per minute (the raw number), for context. */
  goldPerMin: number | null;
}

export interface MyBenchmarks {
  games: number;
  stats: StatSummary[];
  /** Your best and worst stat by median percentile, when they differ by at least 0.1. */
  strongest: BenchStat | null;
  weakest: BenchStat | null;
  /** Heroes with at least MIN_BENCH_GAMES games, most played first. */
  heroes: HeroBench[];
}

export function median(xs: readonly number[]): number | null {
  if (xs.length === 0) return null;
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
}

const enough = (xs: readonly number[]) => (xs.length >= MIN_BENCH_GAMES ? median(xs) : null);
const pcts = (gs: readonly BenchGame[], stat: BenchStat) =>
  gs.flatMap((g) => (g.bench[stat] ? [g.bench[stat].pct] : []));

/** `games` in any order; read newest first. */
export function myBenchmarks(games: readonly BenchGame[]): MyBenchmarks {
  const newest = [...games].sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime());

  const stats = BENCH_STATS.flatMap((stat): StatSummary[] => {
    const withIt = newest.filter((g) => g.bench[stat]);
    if (withIt.length === 0) return [];
    const recent = withIt.slice(0, RECENT_BENCH_GAMES);
    const earlier = withIt.slice(RECENT_BENCH_GAMES);
    return [
      {
        stat,
        games: withIt.length,
        pct: enough(pcts(withIt, stat)),
        pctBracket: enough(
          withIt.flatMap((g) => {
            const b = g.bench[stat]!.pctBracket;
            return b === null ? [] : [b];
          }),
        ),
        trend:
          recent.length === RECENT_BENCH_GAMES && earlier.length >= MIN_BENCH_GAMES
            ? {
                recent: median(pcts(recent, stat))!,
                earlier: median(pcts(earlier, stat))!,
                earlierGames: earlier.length,
              }
            : null,
      },
    ];
  });

  const ranked = stats
    .filter((s): s is StatSummary & { pct: number } => s.pct !== null)
    .sort((a, b) => b.pct - a.pct || BENCH_STATS.indexOf(a.stat) - BENCH_STATS.indexOf(b.stat));
  const spread = ranked.length >= 2 && ranked[0]!.pct - ranked.at(-1)!.pct >= 0.1;

  const byHero = new Map<number, BenchGame[]>();
  for (const g of newest) byHero.set(g.heroId, [...(byHero.get(g.heroId) ?? []), g]);
  const heroes = [...byHero]
    .filter(([, gs]) => gs.length >= MIN_BENCH_GAMES)
    .map(([heroId, gs]): HeroBench => ({
      heroId,
      games: gs.length,
      pct: Object.fromEntries(
        HERO_BENCH_STATS.map((s) => [s, enough(pcts(gs, s))]),
      ) as HeroBench["pct"],
      goldPerMin: enough(
        gs.flatMap((g) => (g.bench.gold_per_min ? [g.bench.gold_per_min.raw] : [])),
      ),
    }))
    .sort((a, b) => b.games - a.games || a.heroId - b.heroId);

  return {
    games: newest.length,
    stats,
    strongest: spread ? ranked[0]!.stat : null,
    weakest: spread ? ranked.at(-1)!.stat : null,
    heroes,
  };
}
