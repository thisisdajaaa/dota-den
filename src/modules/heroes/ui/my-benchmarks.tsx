import { cn } from "cn";
import { getT } from "@/common/i18n/server";
import type { HeroInfo } from "@/modules/matches/domain/read-models";
import { HeroPortrait, heroName } from "@/modules/matches/ui/hero-portrait";
import {
  HERO_BENCH_STATS,
  MIN_BENCH_GAMES,
  type BenchStat,
  type MyBenchmarks,
} from "../domain/my-benchmarks";

const whole = (x: number) => Math.round(x * 100);
const HERO_COLUMNS: Record<
  (typeof HERO_BENCH_STATS)[number],
  "gold" | "xp" | "lastHits" | "damage"
> = {
  gold_per_min: "gold",
  xp_per_min: "xp",
  last_hits_per_min: "lastHits",
  hero_damage_per_min: "damage",
};

/** Your benchmarks: median percentile per stat across your heroes, then by hero. */
export async function MyBenchmarksView({
  bench,
  heroes,
}: {
  bench: MyBenchmarks;
  heroes: ReadonlyMap<number, HeroInfo>;
}) {
  const t = await getT();
  const label = (s: BenchStat) => t(`matches.performance.stats.${s}`);

  return (
    <div className="space-y-6">
      {(bench.strongest || bench.weakest) && (
        <p className="text-sm">
          {bench.strongest && (
            <>
              {t("heroes.myBench.strongest")}{" "}
              <span className="font-medium">{label(bench.strongest).toLowerCase()}</span>.{" "}
            </>
          )}
          {bench.weakest && (
            <>
              {t("heroes.myBench.weakest")}{" "}
              <span className="font-medium">{label(bench.weakest).toLowerCase()}</span>.
            </>
          )}
        </p>
      )}

      <div className="card-flow">
        <section aria-labelledby="bench-stats" className="panel space-y-4 p-5">
          <div>
            <h2 id="bench-stats" className="text-lg font-semibold">
              {t("heroes.myBench.stats.title")}
            </h2>
            <p className="text-xs text-muted-foreground">{t("heroes.myBench.stats.description")}</p>
          </div>
          <ul className="space-y-3" aria-label={t("heroes.myBench.stats.label")}>
            {bench.stats.map((s) => {
              const pct = s.pct === null ? null : whole(s.pct);
              return (
                <li key={s.stat} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1">
                  <span className="text-sm">{label(s.stat)}</span>
                  <span className="text-right text-xs text-muted-foreground tabular-nums">
                    {pct === null
                      ? t("heroes.myBench.stats.few", { min: MIN_BENCH_GAMES, n: s.games })
                      : t("heroes.myBench.stats.betterThan", { pct })}
                    {pct !== null &&
                      s.pctBracket !== null &&
                      t("heroes.myBench.stats.atRank", { pct: whole(s.pctBracket) })}
                  </span>
                  {pct !== null && (
                    <span
                      role="img"
                      aria-label={t("heroes.myBench.stats.bar", { stat: label(s.stat), pct })}
                      className="relative col-span-2 h-2 overflow-hidden rounded-full bg-white/[0.06]"
                    >
                      <span
                        className={cn(
                          "absolute inset-y-0 left-0 rounded-full",
                          pct >= 60 ? "bg-win/80" : pct <= 40 ? "bg-loss/80" : "bg-gold/70",
                        )}
                        style={{ width: `${Math.max(pct, 2)}%` }}
                      />
                      <span aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-white/25" />
                    </span>
                  )}
                  {s.trend && (
                    <span className="col-span-2 text-xs text-muted-foreground tabular-nums">
                      {t("heroes.myBench.stats.trend", {
                        recent: whole(s.trend.recent),
                        earlier: whole(s.trend.earlier),
                      })}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="bench-heroes" className="panel space-y-3 p-5">
          <div>
            <h2 id="bench-heroes" className="text-lg font-semibold">
              {t("heroes.myBench.heroes.title")}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t("heroes.myBench.heroes.description", { min: MIN_BENCH_GAMES })}
            </p>
          </div>
          {bench.heroes.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {t("heroes.myBench.heroes.none", { min: MIN_BENCH_GAMES })}
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm tabular-nums">
                <caption className="sr-only">{t("heroes.myBench.heroes.caption")}</caption>
                <thead className="text-xs text-muted-foreground">
                  <tr>
                    <th scope="col" className="py-1.5 pr-2 text-left font-medium">
                      {t("heroes.myBench.heroes.hero")}
                    </th>
                    <th scope="col" className="px-2 py-1.5 text-right font-medium">
                      {t("heroes.myBench.heroes.games")}
                    </th>
                    {HERO_BENCH_STATS.map((s) => (
                      <th key={s} scope="col" className="px-2 py-1.5 text-right font-medium">
                        {t(`heroes.myBench.heroes.${HERO_COLUMNS[s]}`)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {bench.heroes.map((h) => (
                    <tr key={h.heroId}>
                      <th scope="row" className="py-2 pr-2 text-left font-normal">
                        <span className="flex items-center gap-2">
                          <HeroPortrait hero={heroes.get(h.heroId)} heroId={h.heroId} size="xs" />
                          <span className="truncate">
                            {heroName(heroes.get(h.heroId), h.heroId)}
                          </span>
                        </span>
                      </th>
                      <td className="px-2 py-2 text-right text-muted-foreground">{h.games}</td>
                      {HERO_BENCH_STATS.map((s) => {
                        const v = h.pct[s];
                        return (
                          <td
                            key={s}
                            className={cn(
                              "px-2 py-2 text-right",
                              v === null
                                ? "text-muted-foreground"
                                : v >= 0.6
                                  ? "text-win"
                                  : v <= 0.4
                                    ? "text-loss"
                                    : undefined,
                            )}
                          >
                            {v === null ? "—" : `${whole(v)}%`}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
