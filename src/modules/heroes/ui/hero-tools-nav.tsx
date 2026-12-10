import type { LucideIcon } from "lucide-react";
import { ChartColumn, Coins, Eye, Gauge, Package, Skull, Swords, Target } from "lucide-react";
import { getT } from "@/common/i18n/server";
import { IntentLink } from "@/components/intent-link";

type Tool =
  "compare" | "matchups" | "splits" | "laning" | "items" | "benchmarks" | "wards" | "deaths";

type ToolDef = { key: Tool; href: string; icon: LucideIcon; title: string; plus?: true };

/** Links to every "your game" page under Heroes, each with what it shows. */
export async function HeroToolsNav() {
  const t = await getT();
  // The deeper looks at your game, in the order players tend to want them.
  const tools: ToolDef[] = [
    { key: "compare", href: "/heroes/compare", icon: Gauge, title: t("heroes.compare.link") },
    { key: "matchups", href: "/heroes/matchups", icon: Swords, title: t("heroes.own.link") },
    { key: "laning", href: "/heroes/laning", icon: Coins, title: t("heroes.laning.link") },
    { key: "items", href: "/heroes/items", icon: Package, title: t("heroes.myItems.link") },
    {
      key: "benchmarks",
      href: "/heroes/benchmarks",
      icon: Target,
      title: t("heroes.myBench.link"),
    },
    { key: "wards", href: "/heroes/wards", icon: Eye, title: t("heroes.wards.link") },
    { key: "deaths", href: "/heroes/deaths", icon: Skull, title: t("heroes.deaths.link") },
    {
      key: "splits",
      href: "/heroes/splits",
      icon: ChartColumn,
      title: t("heroes.splits.link"),
      plus: true,
    },
  ];
  return (
    <nav aria-labelledby="hero-tools">
      <h2 id="hero-tools" className="mb-3 text-sm font-semibold text-muted-foreground">
        {t("heroes.index.tools.title")}
      </h2>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {tools.map(({ key, href, icon: Icon, title, plus }) => (
          <li key={key}>
            <IntentLink
              href={href}
              className="flex h-full items-start gap-3 rounded-lg border border-white/[0.07] bg-card/60 p-3 transition-colors hover:border-gold/40 hover:bg-gold/5"
            >
              <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
              <span className="min-w-0">
                <span className="flex items-center gap-2 text-sm font-medium">
                  {title}
                  {plus && (
                    <span className="rounded-full px-1.5 py-0.5 text-[0.6rem] font-semibold text-gold ring-1 ring-gold/50">
                      {t("heroes.index.tools.plus")}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block text-xs text-muted-foreground">
                  {t(`heroes.index.tools.${key}`)}
                </span>
              </span>
            </IntentLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
