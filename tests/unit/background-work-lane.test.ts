import { beforeEach, describe, expect, it, vi } from "vitest";
import { SessionCheckMemo } from "@/common/providers/session-lane";

// No Redis: the per-session share uses the in-memory limiter.
vi.mock("@/common/cache/redis", () => ({ getRedis: () => null }));

// The request's cookies, set per test (a guest page view, a QStash delivery, a cron run…).
let sessionCookie: string | undefined;
let passCookie: string | undefined;
vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => {
      const value =
        name === "dd_session" ? sessionCookie : name === "dd_vp" ? passCookie : undefined;
      return value === undefined ? undefined : { value };
    },
  }),
}));

const PASS_SECRET = "p".repeat(32);
vi.stubEnv("APP_URL", "http://localhost:3000");
vi.stubEnv("MONGODB_URI", "mongodb://127.0.0.1:27017");
vi.stubEnv("VISITOR_PASS_SECRET", PASS_SECRET);
const { issueVisitorPass } = await import("@/common/http/visitor-pass");

const { asBackgroundWork, asGuestWork, isBackgroundWork } =
  await import("@/common/providers/background-work");
const { lane, registerSessionVerifier, MEMBER_SESSION_CALLS, VISITOR_PASS_CALLS } =
  await import("@/common/providers/shared-gateway-options");

const REAL = "real-session-token";
const verify = vi.fn(async (token: string) => token === REAL);

beforeEach(() => {
  sessionCookie = undefined;
  passCookie = undefined;
  verify.mockClear();
  registerSessionVerifier(verify);
});

describe("OpenDota budget lane", () => {
  it("bills a cookie-less request as a guest", async () => {
    expect(await lane()).toBe("guest");
  });

  it("bills a made-up sign-in cookie as a guest", async () => {
    sessionCookie = "anything-at-all";
    expect(await lane()).toBe("guest");
  });

  it("bills a visitor-pass holder to the visitors' share, up to the pass's own limit", async () => {
    passCookie = issueVisitorPass(PASS_SECRET);
    for (let i = 0; i < VISITOR_PASS_CALLS.limit; i++) expect(await lane()).toBe("visitor");
    expect(await lane()).toBe("guest");
    // A new pass has its own count.
    passCookie = issueVisitorPass(PASS_SECRET);
    expect(await lane()).toBe("visitor");
  });

  it("bills a forged or foreign pass as a guest", async () => {
    passCookie = issueVisitorPass("q".repeat(32));
    expect(await lane()).toBe("guest");
    passCookie = "v1.9999999999.AAAAAAAAAAAAAAAA.forged";
    expect(await lane()).toBe("guest");
  });

  it("bills a real session as a member, checking it once a minute at most", async () => {
    sessionCookie = REAL;
    expect(await lane()).toBe("member");
    expect(await lane()).toBe("member");
    expect(verify).toHaveBeenCalledTimes(1);
  });

  it("moves a session past its share of member calls to the guest share", async () => {
    sessionCookie = "busy-session-token";
    registerSessionVerifier(async () => true);
    for (let i = 0; i < MEMBER_SESSION_CALLS.limit; i++) expect(await lane()).toBe("member");
    expect(await lane()).toBe("guest");
    // Other sessions keep their own share.
    sessionCookie = REAL;
    registerSessionVerifier(verify);
    expect(await lane()).toBe("member");
  });

  it("trusts the cookie when the session store can't be reached", async () => {
    sessionCookie = "while-the-database-is-down";
    registerSessionVerifier(async () => {
      throw new Error("db down");
    });
    expect(await lane()).toBe("member");
  });

  it("bills verified background work as a member, including work it awaits", async () => {
    await asBackgroundWork(async () => {
      expect(isBackgroundWork()).toBe(true);
      await Promise.resolve();
      expect(await lane()).toBe("member");
    });
    // The mark ends with the work.
    expect(isBackgroundWork()).toBe(false);
    expect(await lane()).toBe("guest");
  });

  it("bills guest-marked work (preview images) as a guest even when signed in", async () => {
    sessionCookie = REAL;
    await asGuestWork(async () => {
      expect(isBackgroundWork()).toBe(false);
      expect(await lane()).toBe("guest");
    });
    expect(await lane()).toBe("member");
  });
});

describe("SessionCheckMemo", () => {
  it("remembers answers for the TTL, then asks again", async () => {
    let now = 0;
    const memo = new SessionCheckMemo({ ttlMs: 60_000, maxEntries: 10, now: () => now });
    const check = vi.fn(async () => true);
    await memo.signedIn("t", check);
    now = 59_999;
    await memo.signedIn("t", check);
    expect(check).toHaveBeenCalledTimes(1);
    now = 60_000;
    await memo.signedIn("t", check);
    expect(check).toHaveBeenCalledTimes(2);
  });

  it("stays bounded, dropping the oldest tokens first", async () => {
    const memo = new SessionCheckMemo({ ttlMs: 60_000, maxEntries: 3 });
    const check = vi.fn(async () => false);
    for (const t of ["a", "b", "c", "d"]) await memo.signedIn(t, check);
    expect(memo.size).toBe(3);
    await memo.signedIn("a", check);
    expect(check).toHaveBeenCalledTimes(5);
  });

  it("doesn't remember a failed check", async () => {
    const memo = new SessionCheckMemo();
    await expect(
      memo.signedIn("t", async () => {
        throw new Error("down");
      }),
    ).rejects.toThrow("down");
    expect(memo.size).toBe(0);
  });
});
