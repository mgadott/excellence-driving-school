import { cn } from "cn";

import { siteConfig } from "@/config/site";

type LogoTone = "navy" | "on-dark";

/**
 * Monogram + wordmark. `tone` switches the colour scheme for light or dark
 * backgrounds instead of relying on descendant selectors.
 */
export function Logo({
  className,
  tone = "navy",
}: {
  className?: string;
  tone?: LogoTone;
}) {
  const onDark = tone === "on-dark";

  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "display grid size-9 shrink-0 place-items-center text-lg leading-none font-bold text-white",
          onDark ? "bg-green" : "bg-navy"
        )}
      >
        E
      </span>
      <span className="flex flex-col gap-0.5 leading-none">
        <span
          className={cn(
            "display text-[1.2rem] font-semibold tracking-tight uppercase",
            onDark ? "text-white" : "text-navy"
          )}
        >
          {siteConfig.shortName}
        </span>
        <span
          className={cn(
            "eyebrow text-[0.55rem] tracking-[0.24em]",
            onDark && "text-white/60"
          )}
        >
          Driving School
        </span>
      </span>
    </span>
  );
}
