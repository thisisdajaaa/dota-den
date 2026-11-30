import type { Result } from "@/common/result";
import type { NewsItem } from "./domain/news";

export type NewsError = { type: "unavailable"; cause: string };

/** Official Dota 2 announcements, newest first. */
export interface NewsSource {
  latest(count: number): Promise<Result<NewsItem[], NewsError>>;
}
