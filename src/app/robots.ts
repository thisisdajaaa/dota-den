import type { MetadataRoute } from "next";

// Per request, not at build time: the build's APP_URL is localhost, so a static robots.txt
// advertised http://localhost:3000 as the host and sitemap in production.
export const dynamic = "force-dynamic";

/**
 * Crawlers may read the public guides, meta, patches, draft and live pages. Player and match
 * pages are left out: each visit costs OpenDota calls, and crawlers walking every id used up
 * the daily budget that signed-in players' syncs need. Preview images (/og, /img) and share
 * links stay open: chat apps that honour robots.txt still need them for link previews.
 */
export default function robots(): MetadataRoute.Robots {
  const base = process.env.APP_URL ?? "https://dota-den.vercel.app";
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/meta", "/guides", "/patches", "/draft", "/live", "/news"],
        disallow: [
          "/players/",
          "/matches/",
          "/api/",
          "/groups/",
          "/email/",
          "/dashboard",
          "/heroes",
          "/admin",
        ],
      },
      // Meta's AI crawler (not its link-preview fetcher, facebookexternalhit) walked every
      // player's preview image, each one rendered on demand: ~40k requests a day.
      { userAgent: "meta-externalagent", disallow: "/" },
      // Meta's web indexer crawled ~9k player comparisons on 2026-12-10 despite the rules
      // above; some crawlers only read their own group, so it gets one too.
      { userAgent: "meta-webindexer", disallow: ["/players/", "/matches/"] },
      // OpenAI's search crawler fetched ~2.8k pages on 2026-12-13, player comparisons mostly.
      { userAgent: ["OAI-SearchBot", "GPTBot"], disallow: ["/players/", "/matches/"] },
    ],
    host: base,
    sitemap: `${base.replace(/\/+$/, "")}/sitemap.xml`,
  };
}
