import { describe, expect, it } from "vitest";
import { itemHabits, type ItemGame } from "@/modules/heroes/domain/item-habits";

let day = 0;
const game = (
  result: ItemGame["result"],
  items: Array<[key: string, time: number]>,
  heroId = 1,
): ItemGame => ({
  heroId,
  result,
  startedAt: new Date(Date.UTC(2026, 10, 1 + day++)),
  items: items.map(([key, time]) => ({ key, time })),
});

describe("itemHabits", () => {
  it("is empty without games", () => {
    expect(itemHabits([])).toEqual({
      games: 0,
      itemsPerGame: null,
      firstItem: null,
      firstItemTime: null,
      rows: [],
    });
  });

  it("lists items built in 5+ games with timing and record with and without", () => {
    const games = [
      // 6 games with BKB (4 won), first item Battle Fury.
      ...[600, 610, 620, 630, 640, 650].map((t, i) =>
        game(
          i < 4 ? "win" : "loss",
          [
            ["bfury", t],
            ["black_king_bar", t + 600],
          ],
          i % 2 ? 2 : 1,
        ),
      ),
      // 5 games without BKB (1 won), first item Manta.
      ...[700, 710, 720, 730, 740].map((t, i) => game(i < 1 ? "win" : "loss", [["manta", t]])),
      // Once only: not listed.
      game("win", [["rapier", 3000]]),
    ];
    const h = itemHabits(games);
    expect(h.games).toBe(12);
    expect(h.itemsPerGame).toBeCloseTo(18 / 12);
    expect(h.firstItem).toEqual({ key: "bfury", games: 6, medianTime: 625 });
    expect(h.firstItemTime).toBe(675);
    expect(h.rows.map((r) => r.key)).toEqual(["bfury", "black_king_bar", "manta"]);
    const bkb = h.rows.find((r) => r.key === "black_king_bar")!;
    expect(bkb).toMatchObject({ games: 6, medianTime: 1225, winRate: 4 / 6, withoutGames: 6 });
    expect(bkb.withoutWinRate).toBeCloseTo(2 / 6);
    expect(bkb.share).toBeCloseTo(6 / 12);
    expect(bkb.heroIds).toEqual([1, 2]);
  });

  it("counts an item once per game and holds back small 'without' samples", () => {
    const games = Array.from({ length: 5 }, () =>
      game("win", [
        ["blink", 900],
        ["blink", 1500],
      ]),
    );
    const [blink] = itemHabits(games).rows;
    expect(blink).toMatchObject({
      games: 5,
      medianTime: 900,
      withoutGames: 0,
      withoutWinRate: null,
    });
  });
});
