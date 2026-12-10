import type { NextConfig } from "next";
import { securityHeaders } from "./src/common/http/security-headers";

const nextConfig: NextConfig = {
  // Lets E2E runs use a separate build directory from a developer's `next dev`.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
  poweredByHeader: false,
  // Share cards read the site's fonts from disk (src/components/og/og-fonts.ts).
  outputFileTracingIncludes: {
    "/og/share/*": [
      "./node_modules/geist/dist/fonts/geist-sans/Geist-Regular.ttf",
      "./node_modules/geist/dist/fonts/geist-sans/Geist-Bold.ttf",
      "./src/app/fonts/cinzel-latin-700.ttf",
    ],
  },
  // Security headers on every response (src/common/http/security-headers.ts).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders({ dev: process.env.NODE_ENV !== "production" }),
      },
      // Player and match pages cost upstream calls and link to more players. robots.txt keeps
      // crawlers off them, but some (Meta's web indexer, 9k compare pages on 2026-12-10) skip
      // it; this header is the page-level "don't index, don't follow" they still obey.
      ...["/players/:path+", "/matches/:path+"].map((source) => ({
        source,
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      })),
    ];
  },
  experimental: {
    // E2E runs compile from scratch: with the dev cache kept between runs, next dev 16.4
    // reloads every page over and over ("HMR hash mismatch") once sources have changed.
    turbopackFileSystemCacheForDev: !process.env.NEXT_DIST_DIR?.startsWith(".next-e2e"),
  },
  // Keep the dev-mode badge away from the sidebar's account chip and the Ask Den button.
  devIndicators: { position: "top-right" },
  images: {
    // Served straight from Valve's and Steam's CDNs, which already send small, cached
    // images. Vercel's optimizer added nothing but a monthly quota: when it ran out, every
    // image failed with 402 (issue #1).
    unoptimized: true,
    // Hotlinked from Valve/Steam CDNs, not rehosted (spec §10 legal note).
    remotePatterns: [
      { protocol: "https", hostname: "cdn.cloudflare.steamstatic.com", pathname: "/apps/dota2/**" },
      { protocol: "https", hostname: "avatars.steamstatic.com" },
      // Valve's rank medal artwork as served by OpenDota (next/image caches optimized copies).
      {
        protocol: "https",
        hostname: "www.opendota.com",
        pathname: "/assets/images/dota2/rank_icons/**",
      },
    ],
  },
};

export default nextConfig;
