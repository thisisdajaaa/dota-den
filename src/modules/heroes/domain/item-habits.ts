/**
 * Your items (pure): across all your heroes, the completed items you build most, when you
 * usually finish them, and your record in games with and without them. Read from the item
 * timings stored with your parsed games. Records with and without an item are correlations in
 * your games (a hero that buys it may simply be one you win more on), never causes.
 */

/** One parsed game's completed items, as stored with match extras (heroes don't import matches). */
export interface ItemGame {
  heroId: number;
  result: "win" | "loss";
  startedAt: Date;
  /** First purchase of each completed item, seconds from the horn, in order. */
  items: ReadonlyArray<{ key: string; time: number }>;
}

/** A stored game as the matches feature hands it over (`itemTimings` is its name there). */
export interface StoredItems {
  heroId: number;
  result: "win" | "loss";
  startedAt: Date;
  itemTimings: ReadonlyArray<{ key: string; time: number }>;
}

/** Latest parsed games read. */
export const ITEM_GAMES_LIMIT = 100;
/** An item is listed once it's been finished in this many games. */
export const MIN_ITEM_GAMES = 5;
/** Items listed, most built first. */
export const TOP_ITEMS = 15;

export interface ItemRow {
  key: string;
  /** Games you finished it in. */
  games: number;
  /** Share of the games read. */
  share: number;
  /** Typical (median) time you finished it, in seconds. */
  medianTime: number;
  /** Your win rate in games you finished it, and in the games you didn't. */
  winRate: number;
  withoutGames: number;
  withoutWinRate: number | null;
  /** Heroes you finished it on, most games first (at most 3). */
  heroIds: number[];
}

export interface ItemHabits {
  games: number;
  /** Completed items per game. */
  itemsPerGame: number | null;
  /** Your most common first completed item and its typical time; null below MIN_ITEM_GAMES. */
  firstItem: { key: string; games: number; medianTime: number } | null;
  /** Typical time of your first completed item, whatever it was; null below MIN_ITEM_GAMES. */
  firstItemTime: number | null;
  rows: ItemRow[];
}

export function median(xs: readonly number[]): number | null {
  if (xs.length === 0) return null;
  const s = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
}

const rate = (gs: readonly ItemGame[]) =>
  gs.length === 0 ? null : gs.filter((g) => g.result === "win").length / gs.length;

export function itemHabits(games: readonly ItemGame[]): ItemHabits {
  const n = games.length;
  const firsts = games.flatMap((g) => (g.items[0] ? [g.items[0]] : []));
  const firstCounts = new Map<string, number[]>();
  for (const f of firsts) firstCounts.set(f.key, [...(firstCounts.get(f.key) ?? []), f.time]);
  const topFirst = [...firstCounts].sort(
    (a, b) => b[1].length - a[1].length || (a[0] < b[0] ? -1 : 1),
  )[0];

  const byItem = new Map<string, { times: number[]; games: ItemGame[] }>();
  for (const g of games) {
    const seen = new Set<string>();
    for (const it of g.items) {
      if (seen.has(it.key)) continue;
      seen.add(it.key);
      const e = byItem.get(it.key) ?? { times: [], games: [] };
      e.times.push(it.time);
      e.games.push(g);
      byItem.set(it.key, e);
    }
  }

  const rows = [...byItem]
    .filter(([, e]) => e.games.length >= MIN_ITEM_GAMES)
    .map(([key, e]): ItemRow => {
      const withIt = new Set(e.games);
      const without = games.filter((g) => !withIt.has(g));
      const heroCounts = new Map<number, number>();
      for (const g of e.games) heroCounts.set(g.heroId, (heroCounts.get(g.heroId) ?? 0) + 1);
      return {
        key,
        games: e.games.length,
        share: e.games.length / n,
        medianTime: median(e.times)!,
        winRate: rate(e.games)!,
        withoutGames: without.length,
        withoutWinRate: without.length >= MIN_ITEM_GAMES ? rate(without) : null,
        heroIds: [...heroCounts]
          .sort((a, b) => b[1] - a[1] || a[0] - b[0])
          .slice(0, 3)
          .map(([h]) => h),
      };
    })
    .sort((a, b) => b.games - a.games || a.medianTime - b.medianTime)
    .slice(0, TOP_ITEMS);

  return {
    games: n,
    itemsPerGame: n > 0 ? games.reduce((s, g) => s + g.items.length, 0) / n : null,
    firstItem:
      n >= MIN_ITEM_GAMES && topFirst
        ? { key: topFirst[0], games: topFirst[1].length, medianTime: median(topFirst[1])! }
        : null,
    firstItemTime: n >= MIN_ITEM_GAMES ? median(firsts.map((f) => f.time)) : null,
    rows,
  };
}
