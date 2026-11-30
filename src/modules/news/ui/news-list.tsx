import { ExternalLink } from "lucide-react";
import { getT } from "@/common/i18n/server";
import type { NewsItem } from "../domain/news";

const day = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

/** Official Dota 2 announcements: date, title, a short excerpt and a link to the post on Steam. */
export async function NewsList({ items }: { items: readonly NewsItem[] }) {
  const t = await getT();
  return (
    <ol className="grid items-start gap-4 md:grid-cols-2">
      {items.map((n, i) => (
        <li key={n.id} className="panel flex flex-col overflow-hidden">
          {n.imageUrl && (
            // Steam's own image host, shown as is (no resizing through our server).
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={n.imageUrl}
              alt=""
              loading={i < 2 ? "eager" : "lazy"}
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full bg-white/5 object-cover"
            />
          )}
          <article className="flex flex-1 flex-col gap-2 p-5">
            <time dateTime={n.publishedAt.toISOString()} className="text-xs text-muted-foreground">
              {day.format(n.publishedAt)}
            </time>
            <h2 className="text-lg leading-snug font-semibold">
              <a href={n.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
                {n.title}
              </a>
            </h2>
            {n.excerpt && <p className="text-sm text-muted-foreground">{n.excerpt}</p>}
            <a
              href={n.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-auto inline-flex items-center gap-1 pt-1 text-sm font-medium text-gold hover:underline touch:tap-area"
              aria-label={t("news.readOnSteamLabel", { title: n.title })}
            >
              {t("news.readOnSteam")}
              <ExternalLink aria-hidden className="size-3.5" />
            </a>
          </article>
        </li>
      ))}
    </ol>
  );
}
