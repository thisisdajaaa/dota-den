import { expect, test } from "@playwright/test";

test("every response carries the security headers", async ({ request }) => {
  for (const path of ["/", "/api/health"]) {
    const res = await request.get(path);
    const headers = res.headers();
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["content-security-policy-report-only"]).toContain("frame-ancestors 'none'");
    // Enforced: where scripts come from and where the page may send data (dev adds eval and
    // the hot-reload websocket), plus no framing, plugins or <base> rewriting.
    const enforced = headers["content-security-policy"];
    for (const part of [
      "script-src 'self' 'unsafe-inline'",
      "connect-src 'self'",
      "form-action 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
    ])
      expect(enforced).toContain(part);
    expect(enforced).not.toContain("img-src");
  }
});

test("player and match pages tell crawlers not to index or follow them", async ({ request }) => {
  const compare = await request.get("/players/compare", { maxRedirects: 0 });
  expect(compare.headers()["x-robots-tag"]).toBe("noindex, nofollow");
  const home = await request.get("/");
  expect(home.headers()["x-robots-tag"]).toBeUndefined();
  expect(await (await request.get("/robots.txt")).text()).toContain("User-Agent: meta-webindexer");
  expect(await (await request.get("/robots.txt")).text()).toContain("User-Agent: OAI-SearchBot");
});

// The policy is report-only: this is how we know it would be safe to enforce.
test("the main public pages break none of the content security policy", async ({ page }) => {
  const violations: string[] = [];
  page.on("console", (msg) => {
    if (/Content Security Policy/i.test(msg.text())) violations.push(msg.text());
  });
  for (const path of ["/", "/meta", "/guides", "/patches", "/draft", "/live"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  expect(violations).toEqual([]);
});

test("a signed-out visitor's browser gets a visitor pass; plain fetches don't", async ({
  page,
  request,
}) => {
  const issued = page.waitForResponse(
    (r) => r.url().endsWith("/api/v1/visitor-pass") && r.request().method() === "POST",
  );
  await page.goto("/guides");
  expect((await issued).status()).toBe(204);
  const pass = (await page.context().cookies()).find((c) => c.name === "dd_vp");
  expect(pass).toMatchObject({ httpOnly: true, sameSite: "Lax", path: "/" });
  expect(pass?.value).toMatch(/^v1\.\d+\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]+$/);

  // A crawler's request (no same-origin script) is refused, and gets no cookie.
  const scripted = await request.post("/api/v1/visitor-pass");
  expect(scripted.status()).toBe(403);
  expect(scripted.headers()["set-cookie"]).toBeUndefined();
});
