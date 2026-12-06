import { Suspense } from "react";
import Image from "next/image";
import { IntentLink as Link } from "@/components/intent-link";
import { LogOut } from "lucide-react";
import { SteamIcon } from "@/components/icons/steam-icon";
import { InstallButton } from "@/components/pwa";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/modules/identity";
import {
  MatchSyncService,
  SYNC_COOLDOWN_MS,
  matchQueries,
  matchSyncService,
} from "@/modules/matches";
import { parseRankTier } from "@/modules/matches/domain/rank-tier";
import { formatAgo } from "@/modules/matches/ui/format";
import { SyncControl, SyncProvider } from "@/modules/matches/ui/sync-control";
import { RankMedal, rankLabel } from "@/modules/matches/ui/rank-medal";
import { askService } from "@/modules/assistant";
import { AskFab } from "@/modules/assistant/ui/ask-fab";
import { playersService } from "@/modules/players";
import { plusService } from "@/modules/plus";
import { PlusBadge } from "@/modules/plus/ui/plus-badge";
import { afterResponse } from "@/common/http/after-response";
import { getViewerTimeZone } from "@/common/http/request-context";
import { getT } from "@/common/i18n/server";
import { TimeZoneSync } from "@/modules/mmr/ui/time-zone-sync";
import { MobileTabBar, PublicNav, SidebarNav, type NavKey } from "./app-nav";
import { BrandMark } from "./brand-mark";
import { SiteFooter } from "./site-footer";
import { UpstreamNotice } from "./upstream-notice";

/** Sections that have shipped. Add a key here when its page lands. */
const ENABLED: readonly NavKey[] = [
  "overview",
  "matches",
  "heroes",
  "mmr",
  "sessions",
  "report",
  "ask",
  "together",
  "groups",
  "meta",
  "guides",
  "players",
  "patches",
  "news",
  "draft",
  "live",
  "leaderboards",
  "account",
];

/** Admins also get the Admin page; Plus is listed while it's on sale (or for subscribers). */
const navFor = (user: { roles: readonly string[] }, plus: boolean): readonly NavKey[] => [
  ...ENABLED,
  ...(plus ? (["plus"] as const) : []),
  ...(user.roles.includes("admin") ? (["admin"] as const) : []),
];

async function Brand() {
  const t = await getT();
  return (
    <Link
      href="/"
      className="relative flex shrink-0 items-center gap-2.5 whitespace-nowrap touch:tap-area"
      aria-label={t("common.brand.home")}
    >
      <BrandMark className="size-8 drop-shadow-[0_0_12px_oklch(0.8_0.13_80/0.35)]" />
      <span className="font-display text-lg font-bold tracking-wider">
        Dota <span className="text-gold">Den</span>
      </span>
    </Link>
  );
}

async function SignOutButton({ className }: { className?: string }) {
  const t = await getT();
  return (
    <form action="/api/v1/auth/sign-out" method="post" className={className}>
      <Button type="submit" variant="ghost" size="icon" aria-label={t("common.auth.signOut")}>
        <LogOut className="size-4" />
      </Button>
    </form>
  );
}

async function SkipLink() {
  const t = await getT();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
    >
      {t("system.shell.skip")}
    </a>
  );
}

/** What the shell's match sync starts from; null when it can't be read (no sync shown). */
async function syncSetup(accountId32: number) {
  try {
    const now = new Date();
    const [status, policy] = await Promise.all([
      matchQueries.importStatus(accountId32),
      matchSyncService.policyFor(accountId32),
    ]);
    const { sync } = status;
    const hasAnyMatches = status.totals.all > 0;
    return {
      stale: MatchSyncService.isStale(sync, now, policy),
      backfillComplete: sync?.backfillComplete ?? false,
      backfillCooldownMs: policy.backfillCooldownMs,
      // No games yet: check as often as an import does, so they show up soon after arriving.
      recheckMs: hasAnyMatches ? SYNC_COOLDOWN_MS : policy.backfillCooldownMs,
      awaitingHistory: !hasAnyMatches,
      lastSyncedLabel: sync?.lastSyncAt ? formatAgo(sync.lastSyncAt, now) : null,
    };
  } catch {
    return null;
  }
}

/**
 * Signed in: sidebar (desktop) or top bar + bottom tabs (mobile).
 * Guests: a simple top header. Same content area for both.
 */
export async function AppShell({ children }: { children: React.ReactNode }) {
  const t = await getT();
  const user = await getCurrentUser({ tolerateErrors: true });
  const onSale = plusService.offer().status === "available";

  if (!user) {
    return (
      <>
        <SkipLink />
        <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-background/70 backdrop-blur-xl">
          <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-4 px-4 sm:px-6 lg:gap-8">
            <Brand />
            <PublicNav enabled={ENABLED} />
            <Button asChild size="sm" className="ml-auto gap-2">
              {/* Full navigation, not client-side: the route redirects to Steam. */}
              <a href="/api/v1/auth/steam/login" aria-label={t("common.auth.signInSteam")}>
                <SteamIcon className="size-4" />
                <span className="hidden lg:inline">{t("common.auth.signInSteam")}</span>
                <span className="lg:hidden">{t("common.auth.signIn")}</span>
              </a>
            </Button>
          </div>
        </header>
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
          <Suspense fallback={null}>
            <UpstreamNotice />
          </Suspense>
          {children}
        </main>
        <SiteFooter />
        {/* Room for the bottom tab bar, below the footer so it never covers it. */}
        <div aria-hidden className="h-[calc(4.25rem+env(safe-area-inset-bottom))] sm:hidden" />
        <MobileTabBar enabled={ENABLED} signedIn={false} />
      </>
    );
  }

  // The saved copy when there is one, so no page waits on OpenDota for the sidebar; it's
  // refreshed once the page is sent.
  const [{ profile, saved }, tz, isPlus, sync] = await Promise.all([
    playersService.quickProfile(user.accountId32),
    getViewerTimeZone(),
    // Chrome must never fail a page: no badge when the lookup fails.
    plusService.isPlus(user.id).catch(() => false),
    syncSetup(user.accountId32),
  ]);
  const nav = navFor(user, onSale || isPlus);
  if (saved)
    afterResponse("refresh_profile", () => playersService.refreshProfile(user.accountId32), {
      accountId32: user.accountId32,
    });
  const rank = parseRankTier(profile?.rankTier, profile?.leaderboardRank);
  const name = profile?.personaName ?? t("system.shell.player", { id: user.accountId32 });
  const avatar = (
    <span className="relative size-9 shrink-0 overflow-hidden rounded-lg bg-muted ring-1 ring-gold/40">
      {profile?.avatarUrl && (
        <Image src={profile.avatarUrl} alt="" fill sizes="36px" className="object-cover" />
      )}
    </span>
  );

  const shell = (
    <>
      <SkipLink />
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/[0.06] bg-background/60 backdrop-blur-xl lg:flex">
        <div className="flex h-16 shrink-0 items-center px-5">
          <Brand />
        </div>
        {/* The nav scrolls on short windows; the user card below stays pinned. */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3">
          <SidebarNav enabled={nav} />
        </div>
        <div className="shrink-0 space-y-2 border-t border-white/[0.06] bg-background/80 px-4 py-3">
          <InstallButton className="w-full gap-2" />
          <div className="flex items-center gap-3">
            {avatar}
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm font-medium">{name}</span>
                {isPlus && <PlusBadge />}
              </div>
              {rank ? (
                <div className="flex items-center gap-1 text-xs font-semibold text-gold">
                  <RankMedal rank={rank} size={20} />
                  <span className="truncate">{rankLabel(rank)}</span>
                </div>
              ) : (
                <div className="truncate text-xs text-muted-foreground">
                  {t("system.shell.account", { id: user.accountId32 })}
                </div>
              )}
            </div>
            <SignOutButton />
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-white/[0.06] bg-background/75 px-4 backdrop-blur-xl lg:hidden">
        <Brand />
        <div className="ml-auto flex items-center gap-1">
          <InstallButton className="mr-1 h-8 gap-1.5 px-2 text-xs" />
          <SyncControl compact />
          {/* Narrow phones: the badge gives way to the sync button (it's on the account page too). */}
          {isPlus && <PlusBadge className="mr-1 max-[399px]:hidden" />}
          {avatar}
          <SignOutButton />
        </div>
      </header>

      <div className="flex flex-1 flex-col lg:pl-64">
        {/* One sync for every page, top right like a header's status line (phones: top bar).
            Outside <main>, so the page's own status messages stay the only ones in it. */}
        <div className="relative mx-auto hidden h-0 w-full max-w-6xl lg:block">
          <SyncControl className="absolute top-1.5 right-10" />
        </div>
        <main
          id="main"
          className="mx-auto w-full max-w-6xl flex-1 px-4 pt-6 pb-10 sm:px-6 lg:px-10 lg:pt-10 lg:pb-12"
        >
          <Suspense fallback={null}>
            <UpstreamNotice />
          </Suspense>
          {children}
        </main>
        <SiteFooter />
        {/* Room for the bottom tab bar, below the footer so it never covers it. */}
        <div aria-hidden className="h-[calc(4.25rem+env(safe-area-inset-bottom))] lg:hidden" />
      </div>
      <MobileTabBar enabled={nav} signedIn />
      {askService.enabled && (
        <AskFab plusOnSale={onSale} me={{ name, avatarUrl: profile?.avatarUrl ?? null }} />
      )}
      <TimeZoneSync current={tz.known ? tz.timeZone : null} />
    </>
  );
  return sync ? <SyncProvider {...sync}>{shell}</SyncProvider> : shell;
}
