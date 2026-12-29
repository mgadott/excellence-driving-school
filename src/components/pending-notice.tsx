import { InfoIcon } from "lucide-react";

import { siteConfig } from "@/config/site";
import { cn } from "cn";

/**
 * Honest "pending confirmation" notice used wherever the concept shows
 * proposed rather than verified content.
 */
export function PendingNotice({
  title = "Pending confirmation",
  children,
  className,
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  if (!siteConfig.demo.showNotices) return null;

  return (
    <aside
      className={cn(
        "flex items-start gap-3 border-l-2 border-green bg-light px-4 py-3.5",
        className
      )}
    >
      <InfoIcon
        className="mt-0.5 size-4 shrink-0 text-green"
        aria-hidden
      />
      <div className="text-sm leading-relaxed text-charcoal">
        <span className="font-semibold">{title}.</span>{" "}
        <span className="text-grey-ink">{children}</span>
      </div>
    </aside>
  );
}
