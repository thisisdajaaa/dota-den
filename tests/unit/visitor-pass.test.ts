import { describe, expect, it } from "vitest";
import {
  issueVisitorPass,
  VISITOR_PASS_TTL_MS,
  verifyVisitorPass,
  visitorPassKey,
} from "@/common/http/visitor-pass";

const KEY = "k".repeat(32);

describe("visitor passes", () => {
  it("verifies a pass it issued and returns its id", () => {
    const pass = issueVisitorPass(KEY, 0);
    expect(verifyVisitorPass(KEY, pass, 1_000)).toMatch(/^[A-Za-z0-9_-]{16}$/);
  });

  it("refuses expired, re-signed, tampered or junk passes", () => {
    const pass = issueVisitorPass(KEY, 0);
    expect(verifyVisitorPass(KEY, pass, VISITOR_PASS_TTL_MS + 1_000)).toBeNull();
    expect(verifyVisitorPass("x".repeat(32), pass, 0)).toBeNull();
    const [v, exp, id, sig] = pass.split(".");
    expect(verifyVisitorPass(KEY, [v, Number(exp) + 999, id, sig].join("."), 0)).toBeNull();
    expect(verifyVisitorPass(KEY, `${v}.${exp}.${"A".repeat(16)}.${sig}`, 0)).toBeNull();
    for (const junk of [undefined, "", "v1", "v1.1.2.3", "a".repeat(500)])
      expect(verifyVisitorPass(KEY, junk, 0)).toBeNull();
  });

  it("uses its own secret, else derives one from CRON_SECRET, else is off", () => {
    expect(visitorPassKey({ VISITOR_PASS_SECRET: KEY, CRON_SECRET: "c".repeat(16) })).toBe(KEY);
    const derived = visitorPassKey({ CRON_SECRET: "c".repeat(16) });
    expect(derived).toBeTruthy();
    expect(derived).not.toContain("c".repeat(16));
    expect(visitorPassKey({})).toBeNull();
  });
});
