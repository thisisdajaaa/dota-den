import "server-only";
import { env } from "@/common/config/env";
import { logger } from "@/common/logging/logger";
import { ProviderGateway } from "@/common/providers/provider-gateway";
import { sharedGatewayOptions } from "@/common/providers/shared-gateway-options";
import { lazy } from "@/common/utils/lazy";
import { STEAM_NEWS_DEFAULT_BASE_URL, SteamNewsAdapter } from "./infrastructure/steam-news-adapter";
import { NewsService } from "./services/news.service";

// One gateway per server instance so dedup, cache and circuit state are shared.
const globalForNews = globalThis as typeof globalThis & { __ddNewsGateway?: ProviderGateway };

function gateway(): ProviderGateway {
  globalForNews.__ddNewsGateway ??= new ProviderGateway({
    name: "steam-news",
    // Shared Redis cache: one fetch serves every instance. No key travels in the URL.
    ...sharedGatewayOptions("valve", "steam-news"),
    timeoutMs: 8_000,
    maxRetries: 1,
    onRequest: ({ url, status, durationMs, attempt }) =>
      logger.info("provider_request", {
        provider: "steam-news",
        path: new URL(url).pathname,
        status,
        durationMs,
        attempt,
      }),
  });
  return globalForNews.__ddNewsGateway;
}

export const newsService = lazy(
  () =>
    new NewsService({
      source: new SteamNewsAdapter(
        gateway(),
        env().STEAM_API_BASE_URL ?? STEAM_NEWS_DEFAULT_BASE_URL,
      ),
      logger,
    }),
);
