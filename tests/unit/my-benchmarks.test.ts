import { describe, expect, it } from "vitest";
import { myBenchmarks, type BenchGame } from "@/modules/heroes/domain/my-benchmarks";

const day = (n: number) => new Date(Date.UTC(2026, 10, 1 + n));
const game = (
  i: number,
  heroId: number,
  gpm: number,
  dmg?: number,
  bracket?: number,
): BenchGame => ({
  heroId,
  result: i % 2 ? "win" : "loss",
  startedAt: day(i),
  bench: {
    gold_per_min: { raw: 400 + i, pct: gpm, pctBracket: bracket ?? null },
    ...(dmg === undefined ? {} : { hero_damage_per_min: { raw: 500, pct: dmg, pctBracket: null } }),
  },
});

describe("myBenchmarks", () => {
  it("shows nothing below the minimum", () => {
    const b = myBenchmarks([game(1, 1, 0.5), game(2, 1, 0.6)]);
    expect(b.games).toBe(2);
    expect(b.stats).toHaveLength(1);
    expect(b.stats[0]).toMatchObject({ stat: "gold_per_min", games: 2, pct: null, trend: null });
    expect(b.heroes).toEqual([]);
    expect(b.strongest).toBeNull();
  });

  it("takes medians per stat, per hero, and the strongest and weakest stat", () => {
    const gs = [
      ...Array.from({ length: 6 }, (_, i) => game(i, 1, 0.8, 0.2, 0.7)),
      ...Array.from({ length: 4 }, (_, i) => game(10 + i, 2, 0.4)),
    ];
    const b = myBenchmarks(gs);
    const gpm = b.stats.find((s) => s.stat === "gold_per_min")!;
    expect(gpm).toMatchObject({ games: 10, pct: 0.8, pctBracket: 0.7, trend: null });
    expect(b.stats.find((s) => s.stat === "hero_damage_per_min")).toMatchObject({
      games: 6,
      pct: 0.2,
    });
    expect(b.strongest).toBe("gold_per_min");
    expect(b.weakest).toBe("hero_damage_per_min");
    expect(b.heroes).toHaveLength(1);
    expect(b.heroes[0]).toMatchObject({
      heroId: 1,
      games: 6,
      pct: { gold_per_min: 0.8, hero_damage_per_min: 0.2, xp_per_min: null },
      goldPerMin: 402.5,
    });
  });

  it("compares your newest 10 games with the ones before", () => {
    const gs = [
      ...Array.from({ length: 10 }, (_, i) => game(100 + i, 1, 0.9)),
      ...Array.from({ length: 5 }, (_, i) => game(i, 1, 0.3)),
    ];
    const gpm = myBenchmarks(gs).stats[0]!;
    expect(gpm.trend).toEqual({ recent: 0.9, earlier: 0.3, earlierGames: 5 });
  });
});
