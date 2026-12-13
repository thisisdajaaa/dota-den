import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/**
 * Visitor passes: a signed cookie a signed-out visitor's browser gets by running a small script
 * (`POST /api/v1/visitor-pass`). Calls made for a pass holder bill their own share of the daily
 * OpenDota budget, so crawlers that don't run scripts (and walk every player and match id) can
 * use up the plain guest share without leaving real visitors with "OpenDota is busy".
 */
export const VISITOR_COOKIE = "dd_vp";
export const VISITOR_PASS_TTL_MS = 30 * 86_400_000;

const VERSION = "v1";

function mac(key: string, payload: string): string {
  return createHmac("sha256", key).update(payload).digest("base64url");
}

/** A new pass: `v1.<expires, unix s>.<random id>.<signature>`. */
export function issueVisitorPass(key: string, now = Date.now()): string {
  const expires = Math.floor((now + VISITOR_PASS_TTL_MS) / 1000);
  const id = randomBytes(12).toString("base64url");
  const payload = `${VERSION}.${expires}.${id}`;
  return `${payload}.${mac(key, payload)}`;
}

/** The pass's id when it's ours, well formed and unexpired; otherwise null. */
export function verifyVisitorPass(
  key: string,
  value: string | undefined | null,
  now = Date.now(),
): string | null {
  if (!value || value.length > 200) return null;
  const parts = value.split(".");
  if (parts.length !== 4 || parts[0] !== VERSION) return null;
  const [, exp, id, sig] = parts as [string, string, string, string];
  if (!/^\d{1,12}$/.test(exp) || !/^[A-Za-z0-9_-]{16}$/.test(id)) return null;
  if (Number(exp) * 1000 <= now) return null;
  const expected = Buffer.from(mac(key, `${VERSION}.${exp}.${id}`));
  const given = Buffer.from(sig);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  return id;
}

/**
 * The signing key: `VISITOR_PASS_SECRET`, else one derived from `CRON_SECRET`. Null (passes
 * off: every signed-out call is a plain guest call) when neither is set.
 */
export function visitorPassKey(e: {
  VISITOR_PASS_SECRET?: string;
  CRON_SECRET?: string;
}): string | null {
  if (e.VISITOR_PASS_SECRET) return e.VISITOR_PASS_SECRET;
  if (e.CRON_SECRET) return mac(e.CRON_SECRET, "dota-den visitor pass key");
  return null;
}
