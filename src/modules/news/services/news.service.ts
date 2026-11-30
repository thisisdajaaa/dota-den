import type { Logger } from "@/common/logging/logger";
import { NEWS_COUNT, type NewsItem } from "../domain/news";
import type { NewsSource } from "../news.ports";

export type NewsView = { status: "ok"; items: NewsItem[] } | { status: "unavailable" };

export class NewsService {
  constructor(private readonly deps: { source: NewsSource; logger: Pick<Logger, "warn"> }) {}

  /** The latest official Dota 2 announcements, newest first. */
  async latest(count = NEWS_COUNT): Promise<NewsView> {
    const res = await this.deps.source.latest(count);
    if (!res.ok) {
      this.deps.logger.warn("news_unavailable", { cause: res.error.cause });
      return { status: "unavailable" };
    }
    const items = [...res.value].sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());
    return { status: "ok", items };
  }
}
