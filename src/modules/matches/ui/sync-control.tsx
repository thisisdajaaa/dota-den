"use client";

import { RefreshCw } from "lucide-react";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { cn } from "cn";
import { ApiClientError, apiRequest } from "@/common/http/api-client";
import { useT } from "@/common/i18n/client";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface SyncSummary {
  inserted: number;
  fetched: number;
  backfillComplete: boolean;
}

type Status = "idle" | "syncing" | "waiting" | "busy" | "error";

/** Automatic retries when OpenDota is busy or down, before showing "paused". */
const MAX_AUTO_RETRIES = 4;
const UNAVAILABLE_RETRY_MS = 90_000;
/** Another sync is running: a sync takes seconds, so look again soon. */
const BUSY_RECHECK_MS = 5_000;

interface SyncState {
  status: Status;
  label: string;
  syncNow: () => void;
}

const SyncContext = createContext<SyncState | null>(null);

/**
 * Keeps the signed-in player's matches fresh without a button press: syncs on mount when stale,
 * then keeps importing older history until complete. Mounted once in the app shell, so the sync
 * keeps going across pages; `SyncControl` shows it wherever it's placed.
 */
export function SyncProvider({
  children,
  stale,
  backfillComplete,
  backfillCooldownMs,
  recheckMs,
  awaitingHistory,
  lastSyncedLabel,
}: {
  children: React.ReactNode;
  stale: boolean;
  backfillComplete: boolean;
  backfillCooldownMs: number;
  /** Re-check interval while waiting for the upstream to fetch a new player's history. */
  recheckMs: number;
  /** No matches imported yet: keep checking until the upstream has them. */
  awaitingHistory: boolean;
  lastSyncedLabel: string | null;
}) {
  const t = useT();
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [importing, setImporting] = useState(!backfillComplete);
  // Keep scheduling syncs while importing older history or waiting for a first history.
  const importingRef = useRef(!backfillComplete || awaitingHistory);
  const [awaiting, setAwaiting] = useState(awaitingHistory);
  const awaitingRef = useRef(awaitingHistory);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const retries = useRef(0);
  // Another tab's sync was running when this one asked: show its result once it's done.
  const behind = useRef(false);
  const started = useRef(false);
  // A sync already ran (a press can land before the on-load sync) or is running right now.
  const ran = useRef(false);
  const inFlight = useRef(false);
  // Timers call through this ref so a scheduled retry always runs the latest `sync`.
  const syncRef = useRef<(manual: boolean) => Promise<void>>(async () => {});

  const schedule = (ms: number) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void syncRef.current(false), ms);
  };

  async function sync(manual: boolean) {
    // One request at a time: a second one would only get "busy" and race the first's result.
    if (inFlight.current) return;
    inFlight.current = true;
    ran.current = true;
    try {
      await runSync(manual);
    } finally {
      inFlight.current = false;
    }
  }

  async function runSync(manual: boolean) {
    if (timer.current) clearTimeout(timer.current);
    // Pressing "Sync now" starts the automatic retries over.
    if (manual) retries.current = 0;
    setStatus("syncing");
    let s: SyncSummary;
    try {
      s = await apiRequest<SyncSummary>("/api/v1/me/matches/sync", { method: "POST" });
    } catch (e) {
      if (!(e instanceof ApiClientError)) {
        setStatus("error");
        if (manual) toast.error(t("matches.sync.network"));
        return;
      }
      const details = e.details as { retryAt?: string; reason?: string } | undefined;
      const retryAt = details?.retryAt;
      // OpenDota busy (rate limited) or down: wait and try again a few times before giving up.
      const upstreamBusy = e.status === 429 && details?.reason === "upstream_rate_limited";
      if ((upstreamBusy || e.status >= 500) && retries.current < MAX_AUTO_RETRIES) {
        retries.current++;
        setStatus("busy");
        if (manual) toast(t("matches.sync.busyToast"));
        schedule(
          upstreamBusy && retryAt
            ? Math.max(5_000, new Date(retryAt).getTime() - Date.now() + 1_000)
            : UNAVAILABLE_RETRY_MS,
        );
        return;
      }
      if (e.status === 429 && retryAt && !upstreamBusy) {
        // Cooldown: quietly try again once it passes if history is still importing.
        if (manual) toast(t("matches.sync.cooldown"));
        if (behind.current) {
          behind.current = false;
          router.refresh();
        }
        setStatus(importingRef.current ? "waiting" : "idle");
        if (importingRef.current) {
          schedule(Math.max(1_000, new Date(retryAt).getTime() - Date.now() + 1_000));
        }
        return;
      }
      if (e.status === 409) {
        // Another sync (another tab, or a background import chunk) is running: check again
        // shortly, then refresh to show what it imported.
        behind.current = true;
        setStatus(importingRef.current ? "waiting" : "idle");
        schedule(BUSY_RECHECK_MS);
        return;
      }
      setStatus("error");
      if (manual) toast.error(e.message || t("matches.sync.failed"));
      return;
    }

    retries.current = 0;
    behind.current = false;
    const stillEmpty = awaitingRef.current && s.fetched === 0;
    awaitingRef.current = stillEmpty;
    setAwaiting(stillEmpty);
    setImporting(!s.backfillComplete);
    importingRef.current = !s.backfillComplete || stillEmpty;
    if (s.inserted > 0) {
      toast.success(
        t(s.inserted === 1 ? "matches.sync.imported.one" : "matches.sync.imported.other", {
          n: s.inserted,
        }),
      );
    } else if (manual) {
      toast(t("matches.sync.upToDate"));
    }
    router.refresh();
    if (!s.backfillComplete) {
      setStatus("waiting");
      schedule(backfillCooldownMs + 1_000);
    } else if (stillEmpty) {
      setStatus("waiting");
      schedule(recheckMs + 1_000);
    } else {
      setStatus("idle");
    }
  }

  useEffect(() => {
    syncRef.current = sync;
  });

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (ran.current) return;
    if (stale) void syncRef.current(false);
    else if (!backfillComplete) schedule(backfillCooldownMs);
    else if (awaitingHistory) schedule(backfillCooldownMs); // cooldown reply reschedules precisely
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // Run once on mount; later syncs are scheduled by `sync` itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const label =
    status === "syncing"
      ? importing
        ? t("matches.sync.importingHistory")
        : t("matches.sync.syncing")
      : status === "waiting"
        ? awaiting
          ? t("matches.sync.waitingHistory")
          : t("matches.sync.importingOlder")
        : status === "busy"
          ? t("matches.sync.busy")
          : status === "error"
            ? t("matches.sync.paused")
            : lastSyncedLabel
              ? t("matches.sync.synced", { ago: lastSyncedLabel })
              : t("matches.sync.notSynced");

  return (
    <SyncContext.Provider value={{ status, label, syncNow: () => void sync(true) }}>
      {children}
    </SyncContext.Provider>
  );
}

function StatusDot({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block size-1.5 shrink-0 rounded-full",
        className,
        status === "syncing" || status === "waiting" || status === "busy"
          ? "animate-pulse bg-gold"
          : status === "error"
            ? "bg-loss"
            : "bg-win",
      )}
    />
  );
}

/**
 * The sync status and a "Sync now" button. `compact` shows only the dot and the button (the
 * status stays readable to screen readers and in the tooltip).
 */
export function SyncControl({ compact = false }: { compact?: boolean }) {
  const t = useT();
  const sync = useContext(SyncContext);
  if (!sync) return null;
  const { status, label, syncNow } = sync;
  const button = (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("relative shrink-0", compact ? "size-9" : "size-7")}
          onClick={syncNow}
          disabled={status === "syncing"}
          aria-label={t("matches.sync.syncNow")}
        >
          <RefreshCw className={cn("size-3.5", status === "syncing" && "animate-spin")} />
          {compact && (
            <StatusDot
              status={status}
              className="absolute top-1.5 right-1.5 size-2 ring-2 ring-background"
            />
          )}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{compact ? label : t("matches.sync.syncNow")}</TooltipContent>
    </Tooltip>
  );
  const statusText = (
    <span
      className={cn("flex min-w-0 items-center gap-2", compact && "sr-only")}
      role="status"
      aria-live="polite"
    >
      <StatusDot status={status} />
      <span className="truncate">{label}</span>
    </span>
  );
  // Compact (phone top bar): just the button, with the status dot on its corner.
  if (compact)
    return (
      <>
        {statusText}
        {button}
      </>
    );
  return (
    // A soft backdrop keeps the status readable over busy backgrounds.
    <div className="flex min-w-0 items-center gap-1 rounded-full bg-background/75 py-0.5 pr-0.5 pl-3 text-xs text-muted-foreground ring-1 ring-white/[0.06] backdrop-blur">
      {statusText}
      {button}
    </div>
  );
}
