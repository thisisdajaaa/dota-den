import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getT } from "@/common/i18n/server";
import { plural } from "@/common/i18n/translate";
import { PageHeader } from "@/components/page-header";
import { heroesService } from "@/modules/heroes";
import { MyBenchmarksView } from "@/modules/heroes/ui/my-benchmarks";
import { getCurrentUser } from "@/modules/identity";
import { matchQueries, matchesService } from "@/modules/matches";
import { HeroFilter } from "@/modules/matches/ui/hero-filter";
import { heroName } from "@/modules/matches/ui/hero-portrait";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return { title: t("heroes.myBench.metaTitle") };
}

function parseHero(value: unknown): number | undefined {
  const v = Array.isArray(value) ? value[0] : value;
  if (typeof v !== "string" || !/^[1-9]\d{0,3}$/.test(v)) return undefined;
  return Number(v);
}

/** Your benchmarks: your percentiles against other games on your heroes (free). */
export default async function BenchmarksPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await getCurrentUser();
  if (!user) return null;
  const t = await getT();
  const heroId = parseHero((await searchParams).hero);

  const [played, heroes, bench] = await Promise.all([
    matchQueries.playedHeroes(user.accountId32),
    matchesService.heroMap(),
    heroesService.benchmarks(user.accountId32, { heroId }),
  ]);
  const heroOptions = played.map((p) => ({
    heroId: p.heroId,
    games: p.games,
    name: heroName(heroes.get(p.heroId), p.heroId),
  }));
  const hrefFor: Record<string, string> = { all: "/heroes/benchmarks" };
  for (const o of heroOptions) hrefFor[String(o.heroId)] = `/heroes/benchmarks?hero=${o.heroId}`;

  return (
    <div className="space-y-6">
      <Link
        href="/heroes"
        className="relative inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground touch:tap-area"
      >
        <ArrowLeft aria-hidden className="size-4" />
        {t("heroes.own.back")}
      </Link>
      <PageHeader
        kicker={t("heroes.myBench.kicker")}
        title={t("heroes.myBench.title")}
        description={t("heroes.myBench.description")}
      />
      {heroOptions.length > 0 && (
        <HeroFilter options={heroOptions} value={heroId} hrefFor={hrefFor} />
      )}
      {bench.games === 0 ? (
        <p role="status" className="panel p-5 text-sm text-muted-foreground">
          {t("heroes.myBench.none")}
        </p>
      ) : (
        <>
          <p className="text-sm">
            {t("heroes.myBench.gamesRead", {
              games: plural(t, "heroes.counts.games", bench.games),
            })}
          </p>
          <MyBenchmarksView bench={bench} heroes={heroes} />
          <p className="text-xs text-muted-foreground">{t("heroes.myBench.footnote")}</p>
        </>
      )}
    </div>
  );
}
