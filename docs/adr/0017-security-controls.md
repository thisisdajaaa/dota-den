# ADR 0017: Security controls and abuse limits

- Status: Accepted
- Date: 2026-12-06
- Extends: ADR 0001 (Steam sign-in and sessions), ADR 0008 (Redis and jobs), ADR 0009 (module
  anatomy), ADR 0013 (Plus)

## Context

On 2026-12-05/06 Vercel raised usage anomalies (function invocations ×42–53, CDN requests ×8).
The cause was a scraper on rotating proxies: one TLS fingerprint (JA4) with a stale
`Chrome/145.0.0.0` user agent, mostly from AS3257, about 359k of 420k requests in a day. Each
page it loaded prefetched every menu and footer link, and pages render per request, so every
prefetch was a function run. The owner asked for security to be a priority: a pentest-style
review of the app, fixes, and the rules written down so new code keeps to them.

A read-only review of every route handler, server action, webhook, the sign-in flow, sessions,
Plus gating and the upstream budgets found no critical or high issue. The findings were about
cost and availability abuse, plus hardening. This ADR records the controls the app relies on,
the gaps closed on 2026-12-06, and the rules for new code.

## Threat model

- **Anonymous bots and scrapers.** These walk public pages, preview images and APIs, sometimes
  across thousands of IPs. Risks: our Vercel bill, and the shared OpenDota/STRATZ/AI budgets.
- **A signed-in free user acting maliciously.** Risks: other players' data (IDOR), Plus features
  without paying, the site's upstream budgets, and other members of their groups or Discord
  servers.
- **Forged third-party calls.** Fake Polar, Discord, Resend, QStash or cron requests.
- **Injected content.** Patch notes, Steam news, AI output, player names: anything that could
  reach the page or a database query.

Out of scope: Vercel's, MongoDB Atlas's and Upstash's own infrastructure, and the owner's
accounts. Those are protected by their providers and by 2FA.

## Decision

### Layer 1: the edge (Vercel firewall)

- Vercel's system DDoS mitigations stay on.
- Custom rules target a scraper by what it can't cheaply change, preferring its **JA4 digest
  together with another signal** (an outdated user agent, an ASN). Single-signal rules risk
  blocking real browsers that share a fingerprint. Active rule: "Block Chrome 145 scraper"
  (JA4 `t13d1516h2_8daaf6152771_d8a2da3f94cd` AND UA contains `Chrome/145.0.0.0`) → deny.
- Rules are investigated with `vercel firewall traffic` and `vercel logs requests`, staged with
  `vercel firewall rules add`, and **published only after the owner approves** (the CLI
  requires a confirmation digest). Each rule's description says why it exists, so it can be
  removed once that traffic stops.
- Attack Challenge Mode is the emergency switch for a flood the rules don't catch.

### Layer 2: crawler hygiene

- `robots.txt` keeps crawlers off pages that cost upstream calls (`/players/`, `/matches/`,
  signed-in pages) and turns away `meta-externalagent` (Meta's AI crawler) entirely. Link-preview
  fetchers (`facebookexternalhit`, Discord) are unaffected.
- Player and match pages also send `X-Robots-Tag: noindex, nofollow` (set in `next.config.ts`),
  and `meta-webindexer` has its own robots group. On 2026-12-10 Meta's web indexer ignored the
  `*` group and walked about 9k player comparisons, each one loading two profiles upstream.
- **Links on every page prefetch only on intent.** Menu, footer and logo links use
  `IntentLink` (`src/components/intent-link.tsx`): no prefetch when a link scrolls into view,
  only when it's hovered, focused or touched. A new site-wide link uses it too.
- Preview images (`/og/*`, `/api/og/*`) are rate limited per IP, run as guest work
  (`asGuestWork`) and are CDN-cached when their content is stable.

### Layer 3: the application

Every one of these is required for new code:

1. **Every API route goes through `handler()`** (`src/common/http/controller.ts`). It refuses
   cross-origin mutations (an origin check, so no CSRF), runs the route's rate limit, and turns
   errors into generic responses. Only cron, QStash, webhook and email-unsubscribe routes opt out
   of the origin check, and each of those checks its own credential.
2. **Auth on the server, every time.** `requireUser` / `requireAdmin`. Admin status is
   re-checked against `ADMIN_STEAM_IDS` on each request. Nothing the client sends grants a role
   or Plus.
3. **Ownership in the query.** Repositories filter by the owner (`userId`, `accountId32`,
   `forMember`/`ownedBy` for groups), so a guessed id returns nothing. Never load by id and
   check ownership afterwards in the UI.
4. **Plus is decided on the server** (`accountHasPlus`, ADR 0013), never by a client flag.
5. **Validate input with zod** at the controller and schema layers. No user input in `$where`,
   `$regex` or `new RegExp` unless it's escaped. No `dangerouslySetInnerHTML`. AI and third-party
   text is rendered as plain text. Third-party markup (patch notes, Steam news) is reduced to
   plain text in the domain layer.
6. **Server-side fetches go only to fixed hosts.** URLs a user supplies (Discord webhooks, push
   endpoints) must match an allowlist of hosts.
7. **Signed callbacks** are verified over the raw body before parsing, with a timestamp window
   and replay protection: Polar (Standard Webhooks), Discord (Ed25519), Resend (Svix) and QStash.
   Cron routes compare the secret in constant time, and are a 503 when it isn't set.
8. **Sessions** (ADR 0001): an HttpOnly cookie, SameSite=Lax, Secure in production. Only a hash
   of the random token is stored. Tokens rotate daily, sessions last at most 90 days, and sign-out
   deletes the record. The test sign-in (`?as=`) works only with `AUTH_TEST_MODE` set outside
   production.
9. **Client IP** comes from `clientIp()` (`src/common/http/rate-limit.ts`). It prefers the
   headers Vercel sets (`x-real-ip`, `x-vercel-forwarded-for`), which a client can't forge,
   over `x-forwarded-for`.

### Layer 4: upstream budgets

- OpenDota and STRATZ have global per-minute and per-day budgets in Redis (ADR 0008). Guests
  (no valid session) get a smaller share.
- **New: a per-session share.** One sign-in session may bill at most
  `MEMBER_SESSION_CALLS` (300 calls per 10 minutes) to the member budget. Past that, its calls
  fall to the guest share. Without this, one scripted free account walking player or match ids
  could spend the whole day's budget in about 13 minutes and stop syncing for everyone.
  Background work (verified jobs, cron) is not counted against it.

### Layer 5: browser policy

- `Content-Security-Policy` (enforced): `script-src`, `connect-src`, `form-action`,
  `frame-src`, `worker-src`, `manifest-src`, `object-src`, `base-uri` and `frame-ancestors`.
  With these, an injected script can't load foreign code or send data to another host.
  `script-src` keeps `'unsafe-inline'`, because Next.js inlines its RSC payload without a nonce
  on cached pages.
- Report-only for now: `img-src`, `style-src`, `font-src` and `media-src`. A missed image host
  would only break a picture. The E2E suite fails on any CSP console violation on the main pages.
  A new image host goes into `IMAGE_SOURCES`.
- Also sent: HSTS (2 years), `X-Frame-Options: DENY`, `nosniff`, a strict `Referrer-Policy`,
  and a `Permissions-Policy` that turns off camera, microphone and location.

## Fixed on 2026-12-06

- **Medium:** a scripted signed-in account could use up the OpenDota budget. Fixed by the
  per-session share (Layer 4).
- **Low:** `/api/og/draft` had no rate limit. It now allows 30 per minute per IP and runs as
  guest work.
- **Low:** IP-keyed rate limits trusted `x-forwarded-for`. Fixed with `clientIp()`.
- **Hardening:** the scripts, connections and forms half of the CSP is now enforced.
- **Privacy:** `/den leaderboard` lists only linked members whose Dota Den profile is public
  (the owner's choice), so a private profile's record stays private on Discord too.
- **Cost:** site-wide links prefetch on intent, a firewall rule stops the scraper, and robots
  turns away Meta's AI crawler.

## Open

- The rate limiter falls back to per-instance memory when Redis is down. This is a deliberate
  fail-open choice for availability.
- The MMR screenshot size check reads `content-length`, so a chunked upload skips it. Vercel's
  ~4.5 MB body cap bounds this.

## Consequences

- A new route must use `handler()`, scope its queries to the owner, validate with zod and pick
  a rate limit. A new upstream call goes through a `ProviderGateway` with the shared budget.
  Reviewers check new code against Layer 3.
- Firewall rules are infrastructure that lives outside the repo. This ADR and the rule
  descriptions are their record.
- Real users lose viewport prefetching on menu links. Navigation still prefetches on hover or
  touch, which is just before a click.

## Addendum 2026-12-14: visitor passes

A distributed crawler (Chrome user agents, thousands of residential addresses, none above ~240 requests a day) walked player, comparison and match pages and spent the whole signed-out OpenDota share (10,500 calls) within two hours of midnight UTC. Per-address limits can't catch it and a firewall rule would hit people too. Signed-out browsers now get a visitor pass from `POST /api/v1/visitor-pass`: same-origin script calls only (`Sec-Fetch-Site`), six new passes per address an hour, an HMAC-signed random id good for 30 days (`src/common/http/visitor-pass.ts`). Pass holders bill a visitor share (50%), at most 150 calls per pass every 10 minutes; everything else signed-out shares 20%; members keep 30%. A crawler that runs scripts can still get passes, but only at the per-address rate, and each one is capped.
