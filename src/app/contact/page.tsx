import {
  ClockIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PhoneIcon,
} from "lucide-react";

import { EnquiryForm } from "@/components/enquiry-form";
import { MapEmbed } from "@/components/map-embed";
import { PageHero } from "@/components/page-hero";
import { PendingNotice } from "@/components/pending-notice";
import { SectionHeading } from "@/components/section-heading";
import { siteConfig } from "@/config/site";
import { buildTelUrl, buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact Excellence Driving School at Banjoko Bus Stop, Along Baiyeku Road, Igbogbo, Ikorodu, Lagos — enquire on WhatsApp or send a prepared enquiry.",
  path: "/contact",
});

const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage);
const telUrl = buildTelUrl(siteConfig.contact.phone);

const channels = [
  {
    icon: MessageCircleIcon,
    label: "WhatsApp",
    value: siteConfig.contact.whatsapp.display,
    status: "Live — replies handled by the school" as const,
    href: whatsappUrl,
    live: true,
  },
  {
    icon: PhoneIcon,
    label: "Phone call",
    value: siteConfig.contact.phone?.display ?? "To be confirmed",
    status: "Awaiting a verified number from the school" as const,
    href: telUrl,
    live: false,
  },
  {
    icon: MailIcon,
    label: "Email",
    value: siteConfig.contact.email ?? "To be confirmed",
    status: "Awaiting a verified address from the school" as const,
    href: siteConfig.contact.email
      ? `mailto:${siteConfig.contact.email}`
      : null,
    live: false,
  },
  {
    icon: ClockIcon,
    label: "Opening hours",
    value: "To be confirmed",
    status: "Hours will be published once confirmed" as const,
    href: null,
    live: false,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        marker="Contact — enquiries welcome"
        title="Tell us what you want to learn"
        description={
          <>
            WhatsApp is the quickest route. Alternatively, prepare your enquiry
            below and choose how to send it — this website never stores your
            details.
          </>
        }
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
          <div className="border border-line p-6 sm:p-8">
            <p className="eyebrow">Enquiry form</p>
            <h2 className="display mt-2 text-3xl text-navy">
              Prepare your message
            </h2>
            <EnquiryForm className="mt-7" />
          </div>

          <div className="space-y-5">
            <div>
              <SectionHeading
                marker="01 — Channels"
                title="How to reach the school"
              />
            </div>

            <ul className="space-y-3">
              {channels.map((channel) => {
                const inner = (
                  <>
                    <span
                      className={`grid size-9 shrink-0 place-items-center ${
                        channel.live
                          ? "bg-green text-white"
                          : "bg-light text-grey"
                      }`}
                    >
                      <channel.icon className="size-4" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-navy">
                          {channel.label}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-wider uppercase ${
                            channel.live
                              ? "bg-green/10 text-green"
                              : "bg-light text-grey"
                          }`}
                        >
                          {channel.live ? "Live" : "Pending"}
                        </span>
                      </span>
                      <span className="mt-0.5 block truncate text-sm text-charcoal">
                        {channel.value}
                      </span>
                      <span className="mt-0.5 block text-xs text-grey-ink">
                        {channel.status}
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={channel.label}>
                    {channel.href && channel.live ? (
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className="flex items-start gap-3 border border-line bg-white p-4 transition-colors hover:border-green"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-start gap-3 border border-dashed border-line bg-light/60 p-4">
                        {inner}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            <PendingNotice>
              Only WhatsApp is verified today. Phone, email and opening hours
              appear here as soon as the school confirms them.
            </PendingNotice>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            marker="02 — Location"
            title="Banjoko Bus Stop, Along Baiyeku Road"
            description="Igbogbo, Ikorodu, Lagos, Nigeria. The map below searches this address — confirm the exact entrance with the school before your first visit."
          />
          <MapEmbed className="mt-10" />
          <p className="mt-6 flex items-start gap-2 text-sm text-grey-ink">
            <MapPinIcon className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
            Visits are by arrangement — message the school on WhatsApp before
            travelling.
          </p>
        </div>
      </section>
    </>
  );
}
