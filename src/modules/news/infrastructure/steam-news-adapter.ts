import { z } from "zod";
import { err, ok, type Result } from "@/common/result";
import type { ProviderGateway } from "@/common/providers/provider-gateway";
import { newsItem, type NewsItem } from "../domain/news";
import type { NewsError, NewsSource } from "../news.ports";

export const STEAM_NEWS_DEFAULT_BASE_URL = "https://api.steampowered.com";
/** Dota 2's Steam app id. */
const DOTA_APP_ID = 570;
/** The feed is shared by everyone, so one fetch every half hour serves the whole site. */
export const NEWS_CACHE_MS = 30 * 60_000;

const PostSchema = z.object({
  gid: z.string().min(1),
  title: z.string().min(1),
  url: z.url().startsWith("https://"),
  date: z.number().int().positive(),
  contents: z.string().catch(""),
  feedname: z.string().optional(),
});

const FeedSchema = z.object({
  appnews: z.object({ newsitems: z.array(z.unknown()) }),
});

/** Valve's official announcements for Dota 2 (Steam's public news API, no key). */
export class SteamNewsAdapter implements NewsSource {
  constructor(
    private readonly gateway: Pick<ProviderGateway, "getJson">,
    private readonly baseUrl: string = STEAM_NEWS_DEFAULT_BASE_URL,
  ) {}

  async latest(count: number): Promise<Result<NewsItem[], NewsError>> {
    const url = new URL(`${this.baseUrl.replace(/\/$/, "")}/ISteamNews/GetNewsForApp/v2/`);
    url.searchParams.set("appid", String(DOTA_APP_ID));
    url.searchParams.set("count", String(count));
    url.searchParams.set("maxlength", "0");
    url.searchParams.set("feeds", "steam_community_announcements");
    const res = await this.gateway.getJson(url.toString(), { cacheTtlMs: NEWS_CACHE_MS });
    if (!res.ok) return err({ type: "unavailable", cause: res.kind });
    const feed = FeedSchema.safeParse(res.body);
    if (!feed.success) return err({ type: "unavailable", cause: "invalid_payload" });
    // A post that doesn't parse is left out rather than failing the list.
    const items = feed.data.appnews.newsitems.flatMap((raw) => {
      const post = PostSchema.safeParse(raw);
      return post.success ? [newsItem(post.data)] : [];
    });
    return ok(items.slice(0, count));
  }
}
