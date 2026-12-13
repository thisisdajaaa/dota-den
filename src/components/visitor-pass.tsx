"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const ASKED = "dd-visitor-pass-asked";

/**
 * Asks for a visitor pass (signed-out visitors only; the layout renders this when there's no
 * valid one). A page that already showed "OpenDota is busy" reloads once the pass is set, as
 * the visitors' share usually has room when the crawlers' share is gone.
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
    void fetch("/api/v1/visitor-pass", { method: "POST", credentials: "same-origin" })
      .then((res) => {
        if (res.ok && document.querySelector("[data-guest-busy]")) router.refresh();
      })
      .catch(() => {});
  }, [router]);
  return null;
}
