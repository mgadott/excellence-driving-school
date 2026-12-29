import type { ReactNode } from "react";

import { cn } from "cn";

type SectionHeadingProps = {
  marker: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  tone?: "default" | "light";
  className?: string;
};

export function SectionHeading({
  marker,
  title,
  description,
  align = "start",
  tone = "default",
  className,
}: SectionHeadingProps) {
  const light = tone === "light";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "section-marker flex items-center gap-3",
          align === "center" && "justify-center",
          light && "text-white/55"
        )}
      >
        <span
          aria-hidden
          className={cn("h-px w-6", light ? "bg-green" : "bg-green")}
        />
        {marker}
      </p>
      <h2
        className={cn(
          "display mt-4 text-3xl text-navy sm:text-4xl lg:text-5xl",
          light && "text-white"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed text-grey-ink sm:text-lg",
            light && "text-white/70"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
