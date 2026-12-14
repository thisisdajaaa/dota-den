import "server-only";
import { cookies } from "next/headers";
import { cache } from "react";
import { env } from "@/common/config/env";
import { SESSION_COOKIE } from "./session-cookie";
import { VISITOR_COOKIE, verifyVisitorPass, visitorPassKey } from "./visitor-pass";

/**
 * Whether this request is from a signed-out visitor whose browser hasn't got a visitor pass yet
 * (its first page). Their "OpenDota is busy" is usually only the crawlers' share running out:
 * the page reloads with the pass a moment later, so it can say "loading" instead.
 */
export const awaitingVisitorPass = cache(async (): Promise<boolean> => {
  const key = visitorPassKey(env());
  if (!key) return false;
  const jar = await cookies();
  return !jar.get(SESSION_COOKIE) && !verifyVisitorPass(key, jar.get(VISITOR_COOKIE)?.value);
});
