import type { Metadata } from "next";
import { getT } from "@/common/i18n/server";
import { PageHeader } from "@/components/page-header";
import { newsService } from "@/modules/news";
import { NewsList } from "@/modules/news/ui/news-list";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getT();
  return {
    title: t("news.title"),
    description: t("news.description"),
    alternates: { canonical: "/news" },
  };
}

/** Dota news: Valve's latest official Dota 2 announcements, linking to the full posts on Steam. */
export default async function NewsPage() {
  const t = await getT();
  const news = await newsService.latest();

  return (
    <div className="space-y-6">
      <PageHeader
        kicker={t("news.kicker")}
        title={t("news.title")}
        description={t("news.description")}
      />
      {news.status === "unavailable" ? (
        <p role="status" className="panel p-5 text-sm text-muted-foreground">
          {t("news.unavailable")}
        </p>
      ) : news.items.length === 0 ? (
        <p role="status" className="panel p-5 text-sm text-muted-foreground">
          {t("news.none")}
        </p>
      ) : (
        <NewsList items={news.items} />
      )}
      <p className="text-xs text-muted-foreground">{t("news.footnote")}</p>
    </div>
  );
}
