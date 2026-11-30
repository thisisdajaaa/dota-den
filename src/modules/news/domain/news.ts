/**
 * Dota news (pure): Valve's official Dota 2 announcements from the Steam news feed, turned into
 * a title, a short plain-text excerpt and the lead image. The full post stays on Steam.
 */

export interface NewsItem {
  id: string;
  title: string;
  /** The post on Steam. */
  url: string;
  publishedAt: Date;
  /** Plain text, at most NEWS_EXCERPT_CHARS (cut at a word, with "…"). */
  excerpt: string;
  /** The first image in the post, when it has one. */
  imageUrl: string | null;
}

/** Characters of each post shown; the rest is read on Steam. */
export const NEWS_EXCERPT_CHARS = 260;
/** Posts listed. */
export const NEWS_COUNT = 12;
/** Where Steam's clan image placeholders ({STEAM_CLAN_IMAGE}, {STEAM_CLAN_LOC_IMAGE}) point. */
export const STEAM_CLAN_IMAGE_BASE = "https://clan.akamai.steamstatic.com/images";
/** The post on the Steam store, by its id. */
export const steamNewsUrl = (gid: string) =>
  `https://store.steampowered.com/news/app/570/view/${gid}`;

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
  "&nbsp;": " ",
};

/** Plain text from a post's BBCode/HTML: no tags, embeds, images or links' URLs. */
export function newsText(contents: string): string {
  return (
    contents
      // Embedded videos and images say nothing in text.
      .replace(/\[previewyoutube[^\]]*\][\s\S]*?\[\/previewyoutube\]/gi, " ")
      .replace(/\[img[^\]]*\][\s\S]*?\[\/img\]/gi, " ")
      .replace(/<img[^>]*>/gi, " ")
      // List items and paragraphs become breaks, every other tag goes.
      .replace(/\[\*\]|\[\/?(p|h\d|list|olist|br)[^\]]*\]|<\/?(p|h\d|li|br|ul|ol)[^>]*>/gi, " ")
      .replace(/\[\/?[a-z0-9]+(?:[= ][^\]]*)?\]/gi, "")
      .replace(/<\/?[a-z][^>]*>/gi, "")
      .replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (m) => ENTITIES[m] ?? m)
      .replace(/https?:\/\/\S+/g, "")
      .replace(/\s+/g, " ")
      .trim()
  );
}

/** At most `max` characters, cut at the last word that fits, with "…". */
export function excerpt(text: string, max = NEWS_EXCERPT_CHARS): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > max * 0.5 ? cut.slice(0, space) : cut).replace(/[\s,.;:–-]+$/, "")}…`;
}

/** The post's first image (BBCode or HTML), as an https URL; null without one. */
export function firstImage(contents: string): string | null {
  const m =
    /\[img(?:\s+src="([^"]+)")?[^\]]*\]\s*([^[\s]*)/i.exec(contents) ??
    /<img[^>]*\ssrc="([^"]+)"/i.exec(contents);
  const raw = m ? (m[1] ?? m[2] ?? "") : "";
  const url = raw.replace(/\{STEAM_CLAN(?:_LOC)?_IMAGE\}/, STEAM_CLAN_IMAGE_BASE);
  return /^https:\/\/[^\s"'<>]+$/.test(url) ? url : null;
}

/** A feed post as the news list shows it. */
export function newsItem(post: {
  gid: string;
  title: string;
  url: string;
  date: number;
  contents: string;
}): NewsItem {
  return {
    id: post.gid,
    title: newsText(post.title),
    url: /^\d+$/.test(post.gid) ? steamNewsUrl(post.gid) : post.url,
    publishedAt: new Date(post.date * 1000),
    excerpt: excerpt(newsText(post.contents)),
    imageUrl: firstImage(post.contents),
  };
}
