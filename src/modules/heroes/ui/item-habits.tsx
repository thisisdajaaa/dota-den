import { getT } from "@/common/i18n/server";
import { plural } from "@/common/i18n/translate";
import { StatTile } from "@/components/stat-tile";
import { clockTime } from "@/modules/matches/domain/match-laning";
import type { HeroInfo, ItemInfo } from "@/modules/matches/domain/read-models";
import { HeroPortrait, heroName } from "@/modules/matches/ui/hero-portrait";
import { ItemIcon } from "@/modules/matches/ui/item-icon";
import { MIN_ITEM_GAMES, type ItemHabits } from "../domain/item-habits";

const pct = (x: number) => `${Math.round(x * 100)}%`;

/** Your items: tiles, then the items you build most with timing and record with and without. */
export async function ItemHabitsView({
  habits,
  heroes,
  items,
}: {
  habits: ItemHabits;
  heroes: ReadonlyMap<number, HeroInfo>;
  items: Map<number, ItemInfo>;
}) {
  const t = await getT();
  const byKey = new Map([...items.values()].map((i) => [i.key, i]));
  const name = (key: string) => byKey.get(key)?.name ?? key.replace(/_/g, " ");
  const few = t("heroes.myItems.tiles.few", { min: MIN_ITEM_GAMES, n: habits.games });

  return (
    <div className="space-y-6">
      <section aria-label={t("heroes.myItems.tiles.label")}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <StatTile
            label={t("heroes.myItems.tiles.first")}
            value={habits.firstItem ? name(habits.firstItem.key) : "—"}
            detail={
              habits.firstItem
                ? t("heroes.myItems.tiles.firstDetail", {
                    games: plural(t, "heroes.counts.games", habits.firstItem.games),
                    time: clockTime(habits.firstItem.medianTime),
                  })
                : few
            }
          />
          <StatTile
            label={t("heroes.myItems.tiles.firstTime")}
            value={habits.firstItemTime === null ? "—" : clockTime(habits.firstItemTime)}
            detail={habits.firstItemTime === null ? few : t("heroes.myItems.tiles.firstTimeDetail")}
          />
          <StatTile
            label={t("heroes.myItems.tiles.perGame")}
            value={habits.itemsPerGame === null ? "—" : habits.itemsPerGame.toFixed(1)}
            detail={t("heroes.myItems.tiles.perGameDetail")}
          />
        </div>
      </section>

      <section aria-labelledby="items-list" className="panel space-y-3 p-5">
        <div>
          <h2 id="items-list" className="text-lg font-semibold">
            {t("heroes.myItems.list.title")}
          </h2>
          <p className="text-xs text-muted-foreground">
            {t("heroes.myItems.list.description", { min: MIN_ITEM_GAMES })}
          </p>
        </div>
        {habits.rows.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            {t("heroes.myItems.list.none", { min: MIN_ITEM_GAMES })}
          </p>
        ) : (
          <ul aria-label={t("heroes.myItems.list.label")} className="divide-y divide-white/[0.06]">
            {habits.rows.map((r) => {
              const info = byKey.get(r.key);
              return (
                <li
                  key={r.key}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm"
                >
                  {info ? (
                    <ItemIcon itemId={info.id} items={items} />
                  ) : (
                    <span aria-hidden className="h-[1.6rem] w-[2.2rem] rounded bg-black/30" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{name(r.key)}</span>
                    <span className="block text-xs text-muted-foreground tabular-nums">
                      {t("heroes.myItems.list.row", {
                        games: plural(t, "heroes.counts.games", r.games),
                        time: clockTime(r.medianTime),
                      })}
                    </span>
                  </span>
                  <span className="text-xs text-muted-foreground tabular-nums sm:text-right">
                    {t("heroes.myItems.list.record", {
                      with: pct(r.winRate),
                      without:
                        r.withoutWinRate === null
                          ? t("heroes.myItems.list.withoutFew")
                          : pct(r.withoutWinRate),
                    })}
                  </span>
                  <span
                    className="flex items-center gap-1"
                    aria-label={`${t("heroes.myItems.list.on")} ${r.heroIds.map((h) => heroName(heroes.get(h), h)).join(", ")}`}
                  >
                    {r.heroIds.map((h) => (
                      <HeroPortrait key={h} hero={heroes.get(h)} heroId={h} size="xs" />
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
