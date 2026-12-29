import { MapPinIcon } from "lucide-react";

import { siteConfig } from "@/config/site";
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
} from "@/lib/contact";

/**
 * Address-query Google Maps embed. The query is the verified street address —
 * no invented coordinates are used.
 */
export function MapEmbed({ className }: { className?: string }) {
  const embedUrl = buildGoogleMapsEmbedUrl();
  const directionsUrl = buildGoogleMapsSearchUrl();

  return (
    <div className={className}>
      <div className="relative overflow-hidden border border-line bg-light">
        <iframe
          src={embedUrl}
          title={`Map showing ${siteConfig.name} at ${siteConfig.address.full}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full min-h-72 w-full border-0 sm:min-h-80 lg:min-h-96"
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-start gap-2 text-sm text-grey-ink">
          <MapPinIcon className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
          {siteConfig.address.full}
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-medium text-navy underline decoration-green decoration-2 underline-offset-4 transition-colors hover:text-green"
        >
          Open in Google Maps
        </a>
      </div>
    </div>
  );
}
