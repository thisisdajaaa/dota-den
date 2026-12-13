import { cookies } from "next/headers";
import { env } from "@/common/config/env";
import { clientKey, rateLimit } from "@/common/http/rate-limit";
import { SESSION_COOKIE } from "@/common/http/session-cookie";
import {
  issueVisitorPass,
  VISITOR_COOKIE,
  VISITOR_PASS_TTL_MS,
  verifyVisitorPass,
  visitorPassKey,
} from "@/common/http/visitor-pass";
import { logger } from "@/common/logging/logger";

export const dynamic = "force-dynamic";

/** New passes one address may get an hour: a household or office, not a crawler fleet. */
const PASSES_PER_IP = { limit: 6, windowMs: 3_600_000 } as const;

/**
 * Gives a signed-out visitor's browser a visitor pass (see `src/common/http/visitor-pass.ts`).
 * Only same-origin script calls get one, so a crawler fetching pages doesn't. 204 either way
 * when passes are off or the caller already has one; 429 past the per-address limit.
 */
export async function POST(req: Request): Promise<Response> {
  const key = visitorPassKey(env());
  if (!key) return new Response(null, { status: 204 });
  if (req.headers.get("sec-fetch-site") !== "same-origin")
    return new Response(null, { status: 403 });
  const jar = await cookies();
  if (jar.get(SESSION_COOKIE) || verifyVisitorPass(key, jar.get(VISITOR_COOKIE)?.value))
    return new Response(null, { status: 204 });
  if (
    !(await rateLimit(
      `visitor-pass:${clientKey(req)}`,
      PASSES_PER_IP.limit,
      PASSES_PER_IP.windowMs,
    ))
  ) {
    logger.warn("visitor_pass_ip_limited", {});
    return new Response(null, { status: 429 });
  }
  jar.set(VISITOR_COOKIE, issueVisitorPass(key), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: Math.floor(VISITOR_PASS_TTL_MS / 1000),
  });
  return new Response(null, { status: 204 });
}
