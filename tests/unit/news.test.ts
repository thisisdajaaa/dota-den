import { describe, expect, it, vi } from "vitest";
import { excerpt, firstImage, newsItem, newsText } from "@/modules/news/domain/news";
import { SteamNewsAdapter } from "@/modules/news/infrastructure/steam-news-adapter";
import { NewsService } from "@/modules/news/services/news.service";
import { err, ok } from "@/common/result";

describe("news (domain)", () => {
  it("turns BBCode and HTML into plain text", () => {
    expect(
      newsText(
        '[h1]Big[/h1][img]{STEAM_CLAN_IMAGE}/1/a.png[/img][p][img src="{STEAM_CLAN_LOC_IMAGE}/1/b.png"][/img]A [b]new[/b] [url="https://x.y"]event[/url] &amp; more.[/p]' +
          "[list][*]One[*]Two[/list][previewyoutube=abc;full][/previewyoutube]<p>Done <i>now</i>.</p> https://example.com/x",
      ),
    ).toBe("Big A new event & more. One Two Done now.");
  });

  it("cuts long text at a word", () => {
    expect(excerpt("short")).toBe("short");
    expect(excerpt("one two three four five", 12)).toBe("one two…");
  });

  it("finds the first image, as https only", () => {
    expect(firstImage("x [img]{STEAM_CLAN_IMAGE}/37/a.png[/img] [img]https://b/c.png[/img]")).toBe(
      "https://clan.akamai.steamstatic.com/images/37/a.png",
    );
    expect(firstImage('<p><img alt="" src="https://cdn.example/p.jpg"></p>')).toBe(
      "https://cdn.example/p.jpg",
    );
    expect(firstImage('[p][img src="{STEAM_CLAN_LOC_IMAGE}/37/b.png"][/img][/p]')).toBe(
      "https://clan.akamai.steamstatic.com/images/37/b.png",
    );
    expect(firstImage("[img]http://insecure/a.png[/img]")).toBeNull();
    expect(firstImage("[img]javascript:alert(1)[/img]")).toBeNull();
    expect(firstImage("no image")).toBeNull();
  });

  it("builds a list item from a feed post", () => {
    expect(
      newsItem({
        gid: "1",
        title: "Patch &amp; Event",
        url: "https://store.steampowered.com/news/1",
        date: 1_700_000_000,
        contents: "[p]Hello[/p]",
      }),
    ).toEqual({
      id: "1",
      title: "Patch & Event",
      url: "https://store.steampowered.com/news/app/570/view/1",
      publishedAt: new Date(1_700_000_000_000),
      excerpt: "Hello",
      imageUrl: null,
    });
  });
});

describe("SteamNewsAdapter", () => {
  it("asks for Dota 2's official announcements, cached, and skips bad posts", async () => {
    const getJson = vi.fn(async () => ({
      ok: true as const,
      status: 200,
      body: {
        appnews: {
          newsitems: [
            {
              gid: "9",
              title: "Update",
              url: "https://store.steampowered.com/news/9",
              date: 1_700_000_000,
              contents: "Text",
            },
            { gid: "x", title: "No url", date: 1 },
            { gid: "y", title: "Insecure", url: "http://a.b/c", date: 1, contents: "" },
          ],
        },
      },
    }));
    const res = await new SteamNewsAdapter({ getJson }, "https://steam.test").latest(5);
    expect(res.ok && res.value.map((n) => n.id)).toEqual(["9"]);
    const [url, opts] = getJson.mock.calls[0] as unknown as [string, { cacheTtlMs: number }];
    const u = new URL(url);
    expect(u.origin + u.pathname).toBe("https://steam.test/ISteamNews/GetNewsForApp/v2/");
    expect(Object.fromEntries(u.searchParams)).toEqual({
      appid: "570",
      count: "5",
      maxlength: "0",
      feeds: "steam_community_announcements",
    });
    expect(opts.cacheTtlMs).toBe(30 * 60_000);
  });

  it("reports an unavailable feed", async () => {
    const down = new SteamNewsAdapter({
      getJson: async () => ({ ok: false as const, kind: "circuit_open" as const }),
    });
    expect(await down.latest(5)).toEqual(err({ type: "unavailable", cause: "circuit_open" }));
    const odd = new SteamNewsAdapter({
      getJson: async () => ({ ok: true as const, status: 200, body: { nope: 1 } }),
    });
    expect(await odd.latest(5)).toEqual(err({ type: "unavailable", cause: "invalid_payload" }));
  });
});

describe("NewsService", () => {
  const item = (id: string, day: number) => ({
    id,
    title: id,
    url: `https://s/${id}`,
    publishedAt: new Date(Date.UTC(2026, 10, day)),
    excerpt: "",
    imageUrl: null,
  });

  it("lists newest first, and says when the feed is down", async () => {
    const warn = vi.fn();
    const svc = new NewsService({
      source: { latest: async () => ok([item("a", 1), item("b", 3)]) },
      logger: { warn },
    });
    expect(await svc.latest()).toMatchObject({ status: "ok", items: [{ id: "b" }, { id: "a" }] });
    const down = new NewsService({
      source: { latest: async () => err({ type: "unavailable" as const, cause: "failed" }) },
      logger: { warn },
    });
    expect(await down.latest()).toEqual({ status: "unavailable" });
    expect(warn).toHaveBeenCalledWith("news_unavailable", { cause: "failed" });
  });
});
