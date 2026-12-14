import type { Metadata } from "next";
import { SectionSkeleton } from "@/modules/meta/ui/meta-section";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, BotMessageSquare, Clock, Info } from "lucide-react";
import { cn } from "cn";
import { getLocale, getT } from "@/common/i18n/server";
import { GuestBusyHint } from "@/components/guest-busy-hint";
import { PassPending } from "@/components/pass-pending";
import { awaitingVisitorPass } from "@/common/http/visitor-pass-state";
import { LocalTime } from "@/components/local-time";
import { annotationsService } from "@/modules/annotations";
import { askService } from "@/modules/assistant";
import { MatchNotesCard } from "@/modules/annotations/ui/match-notes-card";
import { getAiOpponent } from "@/modules/drafts";
import { DraftRead } from "@/modules/drafts/ui/draft-read";
import { plusService } from "@/modules/plus";
import { DraftPostMortem } from "@/modules/drafts/ui/draft-post-mortem";
import { draftPostMortem } from "@/modules/drafts/domain/draft-post-mortem";
import { getCurrentUser } from "@/modules/identity";
import { signInHref } from "@/modules/identity/domain/return-path";
import { matchCoachService, matchesService } from "@/modules/matches";
import type { MatchDetail } from "@/modules/matches/domain/match-detail";
import { CoachCard } from "@/modules/matches/ui/coach-card";
import { partyGroups } from "@/modules/matches/domain/match-detail";
import { isRanked } from "@/modules/matches/domain/queue-classification";
import { averageRankTier } from "@/modules/matches/domain/rank-tier";
import { RankMedal, rankLabel } from "@/modules/matches/ui/rank-medal";
import { AdvantageChart } from "@/modules/matches/ui/advantage-chart";
import { formatDuration, gameModeLabel, regionLabel } from "@/modules/matches/ui/format";
import { heroName } from "@/modules/matches/ui/hero-portrait";
import { LaningCard } from "@/modules/matches/ui/laning-card";
import { WardMapCard } from "@/modules/matches/ui/ward-map-card";
import { minimapAt } from "@/components/minimap";
import { PerformanceCard } from "@/modules/matches/ui/performance-card";
import { Scoreboard } from "@/modules/matches/ui/scoreboard";
import { ShareButton } from "@/modules/shares/ui/share-button";

const MATCH_ID = /^\d{1,20}$/;

export async function generateMetadata({
  params,
}: PageProps<"/matches/[matchId]">): Promise<Metadata> {
  const { matchId } = await params;
  const t = await getT();
  const title = t("matches.detail.title", { id: matchId });
  if (!MATCH_ID.test(matchId)) return { title };
  // A stable image URL (a file-based opengraph-image gets a build hash in this route group).
  const images = [{ url: `/og/match/${matchId}`, width: 1200, height: 630 }];
  return {
    title,
    openGraph: { title, images },
    twitter: { card: "summary_large_image", title, images },
  };
}

export default async function MatchPage({ params, searchParams }: PageProps<"/matches/[matchId]">) {
  const { matchId } = await params;
  const slotParam = (await searchParams).p;
  if (!MATCH_ID.test(matchId)) notFound();
  const t = await getT();

  const [result, heroes, items, viewer] = await Promise.all([
    matchesService.match(matchId),
    matchesService.heroMap(),
    matchesService.itemMap(),
    getCurrentUser({ tolerateErrors: true }),
  ]);

  if (!result.ok) {
    if (result.error.type === "not_found") notFound();
    if (result.error.type === "rate_limited" && (await awaitingVisitorPass()))
      return (
        <div className="space-y-6">
          <BackLink signedIn={false} />
          <section
            className="panel grid place-items-center gap-3 px-6 py-16 text-center text-sm text-muted-foreground"
            role="status"
          >
            <PassPending />
          </section>
        </div>
      );
    return (
      <div className="space-y-6">
        <BackLink signedIn={viewer !== null} />
        <section
          className="panel grid place-items-center gap-3 px-6 py-16 text-center"
          role="alert"
        >
          <AlertTriangle aria-hidden className="size-8 text-loss" />
          <h1 className="text-lg font-semibold">
            {t("matches.detail.couldntLoad", { id: matchId })}
          </h1>
          <p className="max-w-md text-sm text-muted-foreground">
            {result.error.type === "rate_limited"
              ? t("matches.detail.rateLimited")
              : t("matches.detail.unavailable")}
            {!viewer && result.error.type === "rate_limited" && (
              <GuestBusyHint href={signInHref(`/matches/${matchId}`)} />
            )}
          </p>
        </section>
      </div>
    );
  }

  const match = result.value;
  const radiant = match.players.filter((p) => p.side === "radiant");
  const dire = match.players.filter((p) => p.side === "dire");
  const parties = partyGroups(match.players);
  const viewerAccountId = viewer?.accountId32 ?? null;
  const me =
    viewerAccountId !== null
      ? match.players.find((p) => p.accountId32 === viewerAccountId)
      : undefined;
  const myWin = me ? (me.side === "radiant") === match.radiantWin : null;
  // "How did I play?": you by default, or the player picked with ?p=<slot>.
  const picked =
    typeof slotParam === "string" && /^\d{1,3}$/.test(slotParam)
      ? match.players.find((p) => p.playerSlot === Number(slotParam))
      : undefined;
  const perfPlayer = picked ?? me ?? null;
  const region = regionLabel(match.region);
  const avgRank = averageRankTier(match.players.map((p) => p.rankTier));

  return (
    <div className="space-y-6">
      <BackLink signedIn={viewer !== null} />

      <section className="panel relative overflow-hidden px-5 py-8 sm:px-8">
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 opacity-60",
            match.radiantWin
              ? "bg-[radial-gradient(40rem_16rem_at_0%_0%,oklch(0.66_0.12_190/0.25),transparent)]"
              : "bg-[radial-gradient(40rem_16rem_at_100%_0%,oklch(0.56_0.19_32/0.25),transparent)]",
          )}
        />
        <div className="relative flex flex-col items-center gap-6 text-center">
          <div className="space-y-2">
            <p className="kicker">{t("matches.detail.kicker", { id: match.matchId })}</p>
            <h1
              className={cn(
                "font-display text-3xl font-bold tracking-wider sm:text-5xl",
                match.radiantWin ? "text-win" : "text-loss",
              )}
            >
              {t("matches.detail.victory", {
                side: match.radiantWin ? t("matches.sides.radiant") : t("matches.sides.dire"),
              })}
            </h1>
          </div>

          <div
            className="flex items-center gap-6 sm:gap-10"
            aria-label={t("matches.detail.scoreLabel", {
              radiant: match.radiantScore,
              dire: match.direScore,
            })}
          >
            <div className="text-right">
              <div className="text-xs tracking-widest text-muted-foreground uppercase">
                {t("matches.sides.radiant")}
              </div>
              <div
                className={cn("text-4xl font-semibold sm:text-5xl", match.radiantWin && "text-win")}
              >
                {match.radiantScore}
              </div>
            </div>
            <div className="flex flex-col items-center gap-1 text-muted-foreground">
              <Clock aria-hidden className="size-4" />
              <span className="text-sm tabular-nums">{formatDuration(match.durationSec)}</span>
            </div>
            <div className="text-left">
              <div className="text-xs tracking-widest text-muted-foreground uppercase">
                {t("matches.sides.dire")}
              </div>
              <div
                className={cn(
                  "text-4xl font-semibold sm:text-5xl",
                  !match.radiantWin && "text-loss",
                )}
              >
                {match.direScore}
              </div>
            </div>
          </div>

          <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <li>{gameModeLabel(match.gameMode)}</li>
            <li>
              {isRanked(match.lobbyType)
                ? t("matches.detail.ranked")
                : t("matches.detail.unranked")}
            </li>
            <li>
              <LocalTime iso={match.startedAt.toISOString()} />
            </li>
            {region && <li>{region}</li>}
            {match.firstBloodSec !== null && (
              <li>
                {t("matches.detail.firstBlood", { time: formatDuration(match.firstBloodSec) })}
              </li>
            )}
          </ul>
          {avgRank && (
            <p className="flex items-center gap-2 text-sm">
              <RankMedal rank={avgRank.rank} size={32} />
              <span>
                {t("matches.detail.averageRank")}{" "}
                <span className="font-semibold text-gold">{rankLabel(avgRank.rank)}</span>
                <span className="text-muted-foreground">
                  {" "}
                  {t("matches.detail.rankShown", {
                    ranked: avgRank.ranked,
                    total: match.players.length,
                  })}
                </span>
              </span>
            </p>
          )}

          {me && myWin !== null && (
            <p
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm",
                myWin ? "border-win/40 bg-win/10" : "border-loss/40 bg-loss/10",
              )}
            >
              {t("matches.detail.you") && <>{t("matches.detail.you")} </>}
              <span className={cn("font-semibold", myWin ? "text-win" : "text-loss")}>
                {myWin ? t("matches.detail.won") : t("matches.detail.lost")}
              </span>{" "}
              {t("matches.detail.as")}{" "}
              <span className="font-semibold">{heroName(heroes.get(me.heroId), me.heroId)}</span> ·{" "}
              {me.kills}/{me.deaths}/{me.assists}
            </p>
          )}
          {/* Your own game: a card of your line in it (nobody else's). */}
          {me && viewer && <ShareButton target={{ kind: "match", ref: match.matchId }} />}
        </div>
      </section>

      {!match.parsed && (
        <div className="panel flex gap-3 p-4 text-sm text-muted-foreground">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-gold" />
          <p>{t("matches.detail.notParsed")}</p>
        </div>
      )}

      <PerformanceCard
        players={match.players}
        selected={perfPlayer}
        isViewer={perfPlayer !== null && perfPlayer === me}
        heroes={heroes}
        hrefFor={(slot) => `/matches/${match.matchId}?p=${slot}#performance`}
      />

      {/* The AI coach: only on your own match, for you. */}
      {me && viewer && matchCoachService.enabled && (
        <Suspense fallback={<SectionSkeleton label={t("matches.coach.label")} rows={2} />}>
          <CoachSection user={viewer} match={match} />
        </Suspense>
      )}

      {/* Ask Den about your own match (ADR 0015). */}
      {me && viewer && askService.enabled && (
        <Link
          href={`/ask?match=${match.matchId}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline"
        >
          <BotMessageSquare aria-hidden className="size-4" /> {t("ask.match.entry")}
        </Link>
      )}

      {/* Usually shown: reserve its space so the cards below don't jump when it arrives. */}
      <Suspense
        fallback={
          radiant.length === 5 && dire.length === 5 ? (
            <SectionSkeleton label={t("drafts.read.title")} rows={3} />
          ) : null
        }
      >
        <MatchDraftSection
          radiant={radiant.map((p) => p.heroId)}
          dire={dire.map((p) => p.heroId)}
          match={match}
          viewerId={viewer?.id ?? null}
          heroLabel={(id) => heroName(heroes.get(id), id)}
        />
      </Suspense>

      {me && viewer && (
        <Suspense fallback={null}>
          <NotesSection userId={viewer.id} matchId={match.matchId} />
        </Suspense>
      )}

      <LaningCard
        matchId={match.matchId}
        players={match.players}
        selected={perfPlayer}
        isViewer={perfPlayer !== null && perfPlayer === me}
        heroes={heroes}
        items={items}
      />

      {perfPlayer?.map && (
        <WardMapCard
          map={perfPlayer.map}
          mapImage={minimapAt(match.startedAt)?.src ?? null}
          heroLabel={heroName(heroes.get(perfPlayer.heroId), perfPlayer.heroId)}
        />
      )}

      {match.goldAdvantage && (
        <section className="panel p-5" aria-labelledby="advantage">
          <p className="kicker">{t("matches.detail.momentum")}</p>
          <h2 id="advantage" className="mb-3 text-lg font-semibold">
            {t("matches.detail.teamAdvantage")}
          </h2>
          <AdvantageChart gold={match.goldAdvantage} xp={match.xpAdvantage} />
        </section>
      )}

      <Scoreboard
        side="radiant"
        won={match.radiantWin}
        score={match.radiantScore}
        players={radiant}
        parties={parties}
        heroes={heroes}
        items={items}
        viewerAccountId={viewerAccountId}
      />
      <Scoreboard
        side="dire"
        won={!match.radiantWin}
        score={match.direScore}
        players={dire}
        parties={parties}
        heroes={heroes}
        items={items}
        viewerAccountId={viewerAccountId}
      />

      <p className="text-xs text-muted-foreground">
        {t("matches.detail.fetched")} <LocalTime iso={match.fetchedAt.toISOString()} />.{" "}
        {t("matches.detail.footer")}
      </p>
    </div>
  );
}

async function BackLink({ signedIn }: { signedIn: boolean }) {
  const t = await getT();
  return (
    <Link
      href={signedIn ? "/dashboard" : "/"}
      className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      <ArrowLeft aria-hidden className="size-4" />
      {signedIn ? t("matches.detail.backToDashboard") : t("matches.detail.home")}
    </Link>
  );
}

async function MatchDraftSection({
  radiant,
  dire,
  match,
  viewerId,
  heroLabel,
}: {
  radiant: number[];
  dire: number[];
  match: MatchDetail;
  viewerId: string | null;
  heroLabel: (heroId: number) => string;
}) {
  if (radiant.length !== 5 || dire.length !== 5) return null;
  const outlook = await (await getAiOpponent()).outlookForHeroes(radiant, dire).catch(() => null);
  if (!outlook || outlook.radiantPct === null) return null;
  const t = await getT();
  const name = (s: "radiant" | "dire") =>
    s === "radiant" ? t("matches.sides.radiant") : t("matches.sides.dire");
  const winner = match.radiantWin ? "radiant" : "dire";
  // Plus: the post-mortem; free players see where to get it while Plus is on sale.
  const plus = viewerId ? await plusService.isPlus(viewerId).catch(() => false) : false;
  const showPostMortem = plus || plusService.offer().status === "available";
  const pm = showPostMortem
    ? draftPostMortem({
        radiantWin: match.radiantWin,
        durationSec: match.durationSec,
        goldAdvantage: match.goldAdvantage,
        lanes: outlook.lanes,
        heroes: outlook.heroes,
        players: match.players.map((p) => ({
          side: p.side,
          heroId: p.heroId,
          lane: p.laning?.lane ?? null,
          roaming: p.laning?.roaming ?? false,
          goldAt10: p.laning?.goldAt10 ?? null,
          kills: p.kills,
          deaths: p.deaths,
          assists: p.assists,
          netWorth: p.netWorth,
          heroDamage: p.heroDamage,
        })),
      })
    : null;
  return (
    <>
      <DraftRead
        outlook={outlook}
        name={name}
        outcome={(favoured) =>
          favoured
            ? favoured === winner
              ? t("matches.detail.draftAsSuggested", { side: name(winner) })
              : t("matches.detail.draftDespite", { side: name(winner) })
            : t("matches.detail.draftWon", { side: name(winner) })
        }
      />
      {pm && <DraftPostMortem pm={pm} heroName={heroLabel} sideName={name} locked={!plus} />}
    </>
  );
}

async function NotesSection({ userId, matchId }: { userId: string; matchId: string }) {
  const a = await annotationsService.get(userId, matchId).catch(() => null);
  return (
    <MatchNotesCard matchId={matchId} initialTags={a?.tags ?? []} initialNote={a?.note ?? ""} />
  );
}

async function CoachSection({
  user,
  match,
}: {
  user: { id: string; accountId32: number };
  match: MatchDetail;
}) {
  // Optional card: a failure (database, Plus lookup) just leaves it out.
  const view = await getLocale()
    .then((locale) =>
      matchCoachService.view({ id: user.id, accountId32: user.accountId32 }, match, locale),
    )
    .catch(() => null);
  if (!view || view.status === "off") return null;
  return <CoachCard matchId={match.matchId} initial={view} />;
}
