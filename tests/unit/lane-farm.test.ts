import { describe, expect, it } from "vitest";
import { laneFarm, type LaneFarmGame } from "@/modules/heroes/domain/lane-farm";

let day = 0;
const game = (
  lastHits: number,
  opponentLastHits: number | null,
  over: Partial<Omit<LaneFarmGame, "lane10">> = {},
): LaneFarmGame => ({
  heroId: 1,
  result: "win",
  startedAt: new Date(Date.UTC(2026, 10, 1 + day++)),
  laneRole: 1,
  efficiencyPct: 60,
  laneResult: "even",
  lane10: { lastHits, denies: 4, gold: 3000 + lastHits * 10, opponentLastHits },
  ...over,
});

describe("laneFarm", () => {
  it("is empty without games", () => {
    expect(laneFarm([])).toMatchObject({
      games: 0,
      lastHits: null,
      vsOpponent: null,
      byRole: [],
      trend: null,
      chart: [],
    });
  });

  it("holds back medians below five games but still counts lanes", () => {
    const h = laneFarm([game(40, 30, { laneResult: "won" }), game(30, 35, { laneResult: "lost" })]);
    expect(h).toMatchObject({ games: 2, lastHits: null, vsOpponent: null, trend: null });
    expect(h.lanes).toEqual({ won: 1, even: 0, lost: 1 });
    expect(h.byRole).toEqual([{ role: "safe", games: 2, lastHits: null, gold: null }]);
  });

  it("reads medians, the lane opponent, roles, the trend and the chart", () => {
    day = 0;
    // Oldest first: 6 earlier games around 30 last hits, then 10 newer around 50.
    const earlier = [28, 30, 30, 32, 34, 30].map((lh) => game(lh, 40, { laneRole: 3 }));
    const recent = [50, 52, 48, 50, 46, 54, 50, 50, 44, 56].map((lh) => game(lh, 40));
    const mid = game(70, null, { laneRole: 2, efficiencyPct: null });
    const h = laneFarm([...recent, ...earlier, mid].reverse());
    expect(h.games).toBe(17);
    expect(h.lastHits).toBe(48);
    expect(h.vsOpponent).toEqual({ games: 16, aheadShare: 10 / 16, gap: 7 });
    expect(h.efficiencyPct).toBe(60);
    expect(h.byRole).toEqual([
      { role: "safe", games: 10, lastHits: 50, gold: 3500 },
      { role: "mid", games: 1, lastHits: null, gold: null },
      { role: "off", games: 6, lastHits: 30, gold: 3300 },
    ]);
    // Newest 10 (the mid game and 9 of the recent ones) against the 7 before.
    expect(h.trend).toEqual({ recent: 50, earlier: 30, recentGames: 10, earlierGames: 7 });
    expect(h.chart).toHaveLength(17);
    expect(h.chart.at(-1)).toMatchObject({ lastHits: 70, opponentLastHits: null });
  });
});
