import { getT } from "@/common/i18n/server";
import { StatTile } from "@/components/stat-tile";
import type { HeroInfo } from "@/modules/matches/domain/read-models";
import { heroName } from "@/modules/matches/ui/hero-portrait";
import { MIN_LANE_GAMES, RECENT_LANE_GAMES, type LaneFarm } from "../domain/lane-farm";

const whole = (n: number | null) => (n === null ? "—" : String(Math.round(n)));
const signed = (n: number) => (n > 0 ? `+${Math.round(n)}` : n < 0 ? `−${Math.round(-n)}` : "0");
const day = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" });

/** Your laning: tiles, medians by lane role, and last hits at 10:00 game by game. */
export async function LaneFarmView({
  farm,
  heroes,
}: {
  farm: LaneFarm;
  heroes: ReadonlyMap<number, HeroInfo>;
}) {
  const t = await getT();
  const few = t("heroes.laning.tiles.few", { min: MIN_LANE_GAMES, n: farm.games });
  const faced = farm.chart.filter((g) => g.opponentLastHits !== null).length;
  const top = Math.max(1, ...farm.chart.flatMap((g) => [g.lastHits, g.opponentLastHits ?? 0]));

  return (
    <div className="space-y-6">
      <section aria-label={t("heroes.laning.tiles.label")}>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatTile
            label={t("heroes.laning.tiles.lastHits")}
            value={whole(farm.lastHits)}
            detail={
              farm.lastHits === null
                ? few
                : t("heroes.laning.tiles.lastHitsDetail", {
                    denies: whole(farm.denies),
                    gold: whole(farm.gold),
                  })
            }
          />
          <StatTile
            label={t("heroes.laning.tiles.vsOpponent")}
            value={farm.vsOpponent ? `${Math.round(farm.vsOpponent.aheadShare * 100)}%` : "—"}
            detail={
              farm.vsOpponent
                ? t("heroes.laning.tiles.vsOpponentDetail", { gap: signed(farm.vsOpponent.gap) })
                : t("heroes.laning.tiles.vsOpponentFew", { min: MIN_LANE_GAMES, n: faced })
            }
          />
          <StatTile
            label={t("heroes.laning.tiles.lanes")}
            value={t("heroes.laning.tiles.lanesValue", farm.lanes)}
            detail={
              farm.efficiencyPct === null
                ? t("heroes.laning.tiles.lanesDetailPlain")
                : t("heroes.laning.tiles.lanesDetail", { pct: Math.round(farm.efficiencyPct) })
            }
          />
          <StatTile
            label={t("heroes.laning.tiles.trend")}
            value={farm.trend ? whole(farm.trend.recent) : "—"}
            detail={
              farm.trend
                ? t("heroes.laning.tiles.trendDetail", {
                    earlier: whole(farm.trend.earlier),
                    games: farm.trend.earlierGames,
                  })
                : t("heroes.laning.tiles.trendFew", {
                    need: RECENT_LANE_GAMES + MIN_LANE_GAMES,
                    n: farm.games,
                  })
            }
          />
        </div>
      </section>

      <div className="card-flow">
        {farm.byRole.length > 0 && (
          <section aria-labelledby="laning-roles" className="panel space-y-3 p-5">
            <div>
              <h2 id="laning-roles" className="text-lg font-semibold">
                {t("heroes.laning.roles.title")}
              </h2>
              <p className="text-xs text-muted-foreground">
                {t("heroes.laning.roles.description")}
              </p>
            </div>
            <ul className="space-y-2 text-sm">
              {farm.byRole.map((r) => (
                <li key={r.role} className="flex items-baseline justify-between gap-3">
                  <span>
                    {t(`heroes.laning.roles.${r.role}`)}{" "}
                    <span className="text-xs text-muted-foreground tabular-nums">({r.games})</span>
                  </span>
                  <span className="text-right text-muted-foreground tabular-nums">
                    {r.lastHits === null
                      ? t("heroes.laning.roles.few", { min: MIN_LANE_GAMES })
                      : t("heroes.laning.roles.row", {
                          lastHits: whole(r.lastHits),
                          gold: whole(r.gold),
                        })}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section aria-labelledby="laning-chart" className="panel space-y-3 p-5">
          <div>
            <h2 id="laning-chart" className="text-lg font-semibold">
              {t("heroes.laning.chart.title")}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t("heroes.laning.chart.description", { n: farm.chart.length })}
            </p>
          </div>
          <ol className="flex h-32 items-end gap-0.5" aria-label={t("heroes.laning.chart.title")}>
            {farm.chart.map((g, i) => {
              const label = `${t("heroes.laning.chart.bar", {
                date: day.format(g.startedAt),
                hero: heroName(heroes.get(g.heroId), g.heroId),
                lastHits: g.lastHits,
              })}; ${
                g.opponentLastHits === null
                  ? t("heroes.laning.chart.noOpponent")
                  : t("heroes.laning.chart.vs", { opp: g.opponentLastHits })
              }`;
              return (
                <li
                  key={i}
                  title={label}
                  className="group relative flex h-full max-w-6 flex-1 items-end"
                >
                  <span className="sr-only">{label}</span>
                  <span
                    aria-hidden
                    className="block w-full rounded-t-[4px] bg-gold/70 group-hover:bg-gold"
                    style={{ height: `${Math.max(2, (g.lastHits / top) * 100)}%` }}
                  />
                  {g.opponentLastHits !== null && (
                    <span
                      aria-hidden
                      className="absolute inset-x-0 h-0.5 rounded-full bg-foreground/80 ring-1 ring-background"
                      style={{ bottom: `calc(${(g.opponentLastHits / top) * 100}% - 1px)` }}
                    />
                  )}
                </li>
              );
            })}
          </ol>
          <div aria-hidden className="flex gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-gold/70" />
              {t("heroes.laning.chart.you")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-0.5 w-3 rounded-full bg-foreground/80" />
              {t("heroes.laning.chart.opponent")}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
