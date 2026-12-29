import type { ReactNode } from "react";

import { cn } from "cn";

type PageHeroProps = {
  marker: string;
  title: string;
  description: ReactNode;
  className?: string;
};

/**
 * Shared inner-page hero: signage-style marker, condensed display title and a
 * short honest description. Kept typographic — no invented imagery.
 */
export function PageHero({ marker, title, description, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "border-b border-line bg-light",
        className
      )}
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:py-20">
        <p className="section-marker flex items-center gap-3">
          <span aria-hidden className="h-px w-6 bg-green" />
          {marker}
        </p>
        <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-12">
          <h1 className="display text-4xl text-navy sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-grey-ink sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
