"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const ASKED = "dd-visitor-pass-asked";
/** How long after the pass arrives a "loading" notice can still stream in and get a reload. */
const WATCH_MS = 15_000;
const MARKER = "[data-guest-busy]";

/**
 * Asks for a visitor pass (signed-out visitors only; the layout renders this when there's no
 * valid one). Once it's set, the page reloads if it shows (or streams in, as sections finish
 * after the pass arrives) a "loading" notice from a call refused for want of a pass.
 */
export function VisitorPass() {
  const router = useRouter();
  useEffect(() => {
    try {
      if (sessionStorage.getItem(ASKED)) return;
      sessionStorage.setItem(ASKED, "1");
    } catch {
      // Storage blocked: ask anyway (the server answers 204 if a pass is already set).
    }
    let observer: MutationObserver | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let done = false;
    const stop = () => {
      done = true;
      observer?.disconnect();
      if (timer) clearTimeout(timer);
    };
    const refreshIfMarked = () => {
      if (done || !document.querySelector(MARKER)) return;
      stop();
      router.refresh();
    };
    void fetch("/api/v1/visitor-pass", { method: "POST", credentials: "same-origin" })
      .then((res) => {
        if (!res.ok || done) return;
        refreshIfMarked();
        if (done) return;
        observer = new MutationObserver(refreshIfMarked);
        observer.observe(document.body, { childList: true, subtree: true });
        timer = setTimeout(stop, WATCH_MS);
      })
      .catch(() => {});
    return stop;
  }, [router]);
  return null;
}
