import { LoaderCircle } from "lucide-react";
import { getT } from "@/common/i18n/server";

/**
 * In place of "OpenDota is busy" on a signed-out visitor's first page, while their browser
 * gets a visitor pass: the page reloads with it in a moment (see `VisitorPass`).
 */
export async function PassPending() {
  const t = await getT();
  return (
    <span className="inline-flex items-center gap-2" data-guest-busy>
      <LoaderCircle aria-hidden className="size-4 shrink-0 animate-spin text-gold" />
      {t("common.errors.passPending")}
    </span>
  );
}
