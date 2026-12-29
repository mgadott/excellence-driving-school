import {
  CirclePlayIcon,
  RefreshCwIcon,
  ShieldCheckIcon,
  SteeringWheelIcon,
} from "lucide-react";
import Link from "next/link";
import type { ComponentType } from "react";

import type { Programme, ProgrammeIcon } from "@/content/programmes";
import {
  buildWhatsAppUrl,
  programmeEnquiryMessage,
} from "@/lib/contact";
import { cn } from "cn";

const icons: Record<ProgrammeIcon, ComponentType<{ className?: string }>> = {
  "circle-play": CirclePlayIcon,
  steering: SteeringWheelIcon,
  refresh: RefreshCwIcon,
  shield: ShieldCheckIcon,
};

export function ProgrammeCard({
  programme,
  index,
  className,
}: {
  programme: Programme;
  index: number;
  className?: string;
}) {
  const Icon = icons[programme.icon];
  const whatsappUrl = buildWhatsAppUrl(programmeEnquiryMessage(programme.title));

  return (
    <article
      className={cn(
        "group flex flex-col border border-line bg-white p-6 transition-shadow hover:shadow-[0_12px_32px_-16px_rgba(20,39,62,0.35)] sm:p-7",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="grid size-11 place-items-center bg-light text-navy transition-colors group-hover:bg-navy group-hover:text-white">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="section-marker">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3 className="display mt-5 text-2xl text-navy">{programme.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-grey">
        {programme.summary}
      </p>

      <ul className="mt-4 space-y-1.5">
        {programme.objectives.slice(0, 3).map((objective) => (
          <li
            key={objective}
            className="flex items-start gap-2 text-sm text-charcoal"
          >
            <span
              aria-hidden
              className="mt-1.5 size-1.5 shrink-0 bg-green"
            />
            {objective}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
        <Link
          href={`/programmes#${programme.slug}`}
          className="text-sm font-semibold text-navy underline decoration-green decoration-2 underline-offset-4 transition-colors hover:text-green"
        >
          Programme details
        </Link>
        {whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-green transition-colors hover:text-navy"
          >
            Ask about this programme →
          </a>
        ) : null}
      </div>
    </article>
  );
}
