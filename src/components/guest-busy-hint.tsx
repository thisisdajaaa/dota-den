import { LogIn } from "lucide-react";
import { getT } from "@/common/i18n/server";

/**
 * Shown under an "OpenDota is busy" message to signed-out visitors. With our paid key that
 * message nearly always means the guests' share of the daily budget is gone; signed-in
 * players draw on their own share.
 */
export async function GuestBusyHint({ href }: { href: string }) {
  const t = await getT();
  return (
    <span className="mt-1 block" data-guest-busy>
      {t("common.errors.guestBusy")}{" "}
      <a href={href} className="inline-flex items-center gap-1 text-gold hover:underline">
        <LogIn aria-hidden className="size-3.5" />
        {t("common.errors.guestBusyLink")}
      </a>
    </span>
  );
}
