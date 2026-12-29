import {
  ArrowRightIcon,
  CompassIcon,
  MessageCircleIcon,
  RepeatIcon,
  RouteIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { PendingNotice } from "@/components/pending-notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { buildPageMetadata } from "@/lib/seo";
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/contact";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "About Excellence Driving School — a driving instruction concept based at Banjoko Bus Stop, Igbogbo, Ikorodu, Lagos.",
  path: "/about",
});

const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage);

const approach = [
  {
    icon: CompassIcon,
    title: "Start where you are",
    description:
      "Every learner arrives with a different level of experience and confidence. Lessons are meant to begin from your starting point, not a fixed script.",
  },
  {
    icon: RouteIcon,
    title: "One clear goal at a time",
    description:
      "Each session focuses on a small number of practical goals so progress is visible and nothing feels rushed.",
  },
  {
    icon: RepeatIcon,
    title: "Practise until it is routine",
    description:
      "Skills become safe habits through repetition with feedback — moving off, observation, junctions, parking and low-speed control.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        marker="About — Excellence Driving School"
        title="Patient instruction for real roads"
        description={
          <>
            {siteConfig.name} is a driving instruction concept based at{" "}
            {siteConfig.address.full}. This page explains how lessons are
            intended to work — details are confirmed directly with the school.
          </>
        }
      />

      {/* Story / honest framing */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <SectionHeading
              marker="01 — Who we are"
              title="A local driving school for Igbogbo and Ikorodu"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-grey">
              <p>
                Learning to drive is a safety skill, not a race. The approach
                behind this school is simple: explain clearly, demonstrate
                calmly, then let you practise until the skill feels ordinary.
              </p>
              <p>
                The school is located at {siteConfig.address.street},{" "}
                {siteConfig.address.locality}, {siteConfig.address.region} — a
                convenient point for learners in Igbogbo and the wider Ikorodu
                area.
              </p>
              <p>
                This is a demonstration website. History, founding date,
                instructor biographies, accreditations and statistics are
                deliberately left out until the school supplies information it
                can verify.
              </p>
            </div>
            <PendingNotice className="mt-6">
              Founding story, years of operation and accreditation details will
              be added once confirmed.
            </PendingNotice>
          </div>

          <div className="border border-line bg-light p-6 sm:p-8">
            <h2 className="eyebrow">At a glance</h2>
            <dl className="mt-5 divide-y divide-line">
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-sm font-medium text-charcoal">Name</dt>
                <dd className="text-right text-sm text-grey">{siteConfig.name}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-sm font-medium text-charcoal">Location</dt>
                <dd className="text-right text-sm text-grey">
                  {siteConfig.address.short}
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-sm font-medium text-charcoal">Enquiries</dt>
                <dd className="text-right text-sm text-grey">WhatsApp</dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-sm font-medium text-charcoal">
                  Opening hours
                </dt>
                <dd className="text-right text-sm text-grey">
                  To be confirmed
                </dd>
              </div>
              <div className="flex justify-between gap-4 py-3.5">
                <dt className="text-sm font-medium text-charcoal">Fees</dt>
                <dd className="text-right text-sm text-grey">
                  Shared on enquiry
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Placeholder photography band */}
      <section className="border-t border-line bg-light py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <figure>
            <Image
              src="/images/behind-the-wheel.webp"
              alt="Hands on a steering wheel in traffic — illustrative placeholder photograph"
              width={1200}
              height={800}
              sizes="(max-width: 1200px) 100vw, 1120px"
              className="aspect-[3/2] w-full border border-line object-cover"
            />
            <figcaption className="eyebrow mt-3">
              Illustrative placeholder photo — not a photograph of the
              school&apos;s vehicles or learners
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Approach */}
      <section className="border-t border-line bg-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            marker="02 — How lessons are meant to feel"
            title="Three principles behind every session"
            description="Proposed teaching commitments for this concept, to be confirmed by the school."
          />
          <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
            {approach.map((item, i) => (
              <div key={item.title} className="bg-white p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center bg-navy text-green">
                    <item.icon className="size-5" aria-hidden />
                  </span>
                  <span className="section-marker">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="display mt-5 text-xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location + CTA */}
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="section-marker text-white/55">
              <span className="mr-3 inline-block h-px w-6 bg-green align-middle" />
              Visit or enquire
            </p>
            <h2 className="display mt-4 max-w-2xl text-3xl sm:text-4xl lg:text-5xl">
              {siteConfig.address.full}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {whatsappUrl ? (
              <Button
                render={
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" />
                }
                size="lg"
                className="bg-green font-semibold text-white hover:bg-green-dark"
              >
                <MessageCircleIcon aria-hidden />
                WhatsApp the school
              </Button>
            ) : null}
            <Button
              render={<Link href="/contact" />}
              variant="outline"
              size="lg"
              className="border-white/30 bg-transparent font-semibold text-white hover:bg-white/10 hover:text-white"
            >
              All contact options
              <ArrowRightIcon aria-hidden />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
