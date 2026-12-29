import { MapPinIcon, MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import { cacheLife } from "next/cache";

import { Logo } from "@/components/logo";
import { mainNav, siteConfig } from "@/config/site";
import {
  buildTelUrl,
  buildWhatsAppUrl,
  generalEnquiryMessage,
} from "@/lib/contact";

const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage);
const telUrl = buildTelUrl(siteConfig.contact.phone);

export async function SiteFooter() {
  "use cache";
  cacheLife("max");

  const year = new Date().getFullYear();

  return (
    <footer className="border-t-4 border-green bg-navy text-white">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Logo tone="on-dark" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {siteConfig.tagline} Driving instruction in Igbogbo, Ikorodu,
              Lagos. Enquiries are handled directly by the school.
            </p>
            <p className="mt-5 flex items-start gap-2 text-sm text-white/80">
              <MapPinIcon
                className="mt-0.5 size-4 shrink-0 text-green"
                aria-hidden
              />
              <span>{siteConfig.address.full}</span>
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow text-white/50">Pages</h2>
            <ul className="mt-4 space-y-2.5">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/80 transition-colors hover:text-green"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-white/50">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {whatsappUrl ? (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-green transition-colors hover:text-white"
                  >
                    <MessageCircleIcon className="size-4" aria-hidden />
                    WhatsApp {siteConfig.contact.whatsapp.display}
                  </a>
                </li>
              ) : null}
                <li className="text-white/70">
                  Phone:{" "}
                  {telUrl ? (
                    <a href={telUrl} className="underline underline-offset-4">
                      {siteConfig.contact.phone?.display}
                    </a>
                  ) : (
                    <span className="text-white/60">
                      to be confirmed by the school
                    </span>
                  )}
                </li>
                <li className="text-white/70">
                  Email:{" "}
                  {siteConfig.contact.email ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="underline underline-offset-4"
                    >
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    <span className="text-white/60">
                      to be confirmed by the school
                    </span>
                  )}
                </li>
                <li className="text-white/70">
                  Opening hours:{" "}
                  <span className="text-white/60">
                    to be confirmed by the school
                  </span>
                </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Demonstration concept — programme details, fees and staff profiles
            pending confirmation by the school. Photography: open-licensed
            placeholders.
          </p>
        </div>
      </div>
    </footer>
  );
}
