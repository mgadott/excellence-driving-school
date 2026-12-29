import {
  ArrowRightIcon,
  MapPinIcon,
  MessageCircleIcon,
  QuoteIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { PendingNotice } from "@/components/pending-notice";
import { ProgrammeCard } from "@/components/programme-card";
import { SectionHeading } from "@/components/section-heading";
import { MapEmbed } from "@/components/map-embed";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import {
  homeLocation,
  homeTestimonialNote,
  vehiclePendingFields,
  whyChooseUs,
} from "@/content/home";
import { programmes } from "@/content/programmes";
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `${siteConfig.name} — Driving Lessons in Ikorodu, Lagos`,
  description:
    "Learn to drive with Excellence Driving School at Banjoko Bus Stop, Igbogbo, Ikorodu, Lagos. Explore driving programmes and enquire on WhatsApp.",
  path: "/",
});

const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage);

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <p className="section-marker flex items-center gap-3">
              <span aria-hidden className="h-px w-6 bg-green" />
              Ikorodu, Lagos · Driving instruction
            </p>
            <h1 className="display mt-5 text-[2.75rem] text-navy sm:text-6xl lg:text-[4.5rem]">
              Learn to drive.
              <br />
              <span className="text-green">Drive</span> with confidence.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-grey sm:text-lg">
              {siteConfig.name} helps beginners, returning drivers and nervous
              drivers build calm, repeatable skills behind the wheel — from a
              convenient location at Banjoko Bus Stop, Igbogbo.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {whatsappUrl ? (
                <Button
                  render={
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" />
                  }
                  size="lg"
                  className="bg-green font-semibold text-white hover:bg-green-dark"
                >
                  <MessageCircleIcon aria-hidden />
                  Enquire on WhatsApp
                </Button>
              ) : null}
              <Button
                render={<Link href="/programmes" />}
                variant="outline"
                size="lg"
                className="border-navy/25 font-semibold text-navy hover:bg-light"
              >
                Explore programmes
                <ArrowRightIcon aria-hidden />
              </Button>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-1 gap-px overflow-hidden border border-line bg-line sm:grid-cols-2">
              <div className="bg-white px-4 py-3.5">
                <dt className="eyebrow">Location</dt>
                <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-charcoal">
                  <MapPinIcon className="size-3.5 text-green" aria-hidden />
                  {siteConfig.address.short}
                </dd>
              </div>
              <div className="bg-white px-4 py-3.5">
                <dt className="eyebrow">Enquiries</dt>
                <dd className="mt-1 text-sm font-medium text-charcoal">
                  Answered on WhatsApp
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute -top-3 -right-3 hidden h-full w-full border border-green sm:block"
            />
            <Image
              src="/images/hero-driving-lesson.webp"
              alt="A learner practising driving basics — illustrative placeholder photograph"
              width={1080}
              height={1350}
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="relative aspect-[4/5] w-full object-cover"
            />
            <div className="relative -mt-8 ml-4 inline-flex max-w-[calc(100%-2rem)] items-start gap-3 border-l-4 border-green bg-navy px-5 py-4 text-white shadow-xl sm:-mt-10 sm:ml-8">
              <MapPinIcon className="mt-0.5 size-4 shrink-0 text-green" aria-hidden />
              <span className="text-sm leading-snug">
                <span className="block font-semibold">Banjoko Bus Stop</span>
                <span className="text-white/70">
                  Along Baiyeku Road, Igbogbo, Ikorodu
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why choose us ────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            marker="01 — Why learners choose us"
            title="Instruction built around calm progress"
            description="Proposed commitments for this concept. The school confirms the final wording before publication."
          />

          <div className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, i) => (
              <div key={item.title} className="bg-white p-6">
                <span className="section-marker text-green">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-3 text-xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-grey">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Programmes ───────────────────────────────────────── */}
      <section className="border-t border-line bg-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              marker="02 — Programmes"
              title="Find the right way back to the wheel"
              description="Four proposed programmes, from first-time learners to confident drivers who want a refresher."
            />
            <Link
              href="/programmes"
              className="text-sm font-semibold text-navy underline decoration-green decoration-2 underline-offset-4 hover:text-green"
            >
              All programme details →
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {programmes.map((programme, i) => (
              <ProgrammeCard key={programme.slug} programme={programme} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials (honest empty state) ────────────────── */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 border border-line bg-light p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center">
            <div>
              <span className="grid size-12 place-items-center bg-navy text-green">
                <QuoteIcon className="size-6" aria-hidden />
              </span>
              <h2 className="display mt-5 text-3xl text-navy sm:text-4xl">
                {homeTestimonialNote.title}
              </h2>
            </div>
            <div>
              <p className="text-base leading-relaxed text-grey-ink">
                {homeTestimonialNote.description}
              </p>
              <PendingNotice className="mt-5 bg-white">
                Verified reviews, star ratings and learner counts will be added
                once the school supplies them.
              </PendingNotice>
            </div>
          </div>
        </div>
      </section>

      {/* ── Training vehicle placeholder ─────────────────────── */}
      <section className="border-t border-line bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="relative">
            <Image
              src="/images/training-vehicle.webp"
              alt="A modern hatchback of the type that might be used for training — illustrative placeholder photograph"
              width={1024}
              height={683}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[3/2] w-full border border-line object-cover"
            />
            <span className="eyebrow absolute top-3 left-3 bg-navy px-2.5 py-1.5 text-white">
              Placeholder photo
            </span>
          </div>

          <div>
            <SectionHeading
              marker="03 — Training vehicles"
              title="The car you will learn in"
              description="Vehicle details are not confirmed yet, so nothing specific is claimed here."
            />
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {vehiclePendingFields.map((field) => (
                <div
                  key={field.label}
                  className="flex items-center justify-between gap-4 py-3.5"
                >
                  <dt className="text-sm font-medium text-charcoal">
                    {field.label}
                  </dt>
                  <dd className="text-sm text-grey">{field.value}</dd>
                </div>
              ))}
            </dl>
            <PendingNotice className="mt-6">
              Send the school a WhatsApp message to ask about the current
              training vehicles, transmissions and dual-control features.
            </PendingNotice>
          </div>
        </div>
      </section>

      {/* ── Location ─────────────────────────────────────────── */}
      <section className="border-t border-line bg-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            marker="04 — Find us"
            title={homeLocation.title}
            description={homeLocation.description}
          />
          <MapEmbed className="mt-10" />
        </div>
      </section>

      {/* ── Closing CTA ──────────────────────────────────────── */}
      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center">
            <div>
              <p className="section-marker text-white/55">
                <span className="mr-3 inline-block h-px w-6 bg-green align-middle" />
                Ready when you are
              </p>
              <h2 className="display mt-4 text-3xl sm:text-4xl lg:text-5xl">
                Ask about lessons and registration — straight to the school.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
                Tell us your experience level and what you would like to
                achieve. The school replies on WhatsApp with programme options,
                fees and the next steps.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              {whatsappUrl ? (
                <Button
                  render={
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" />
                  }
                  size="lg"
                  className="bg-green font-semibold text-white hover:bg-green-dark"
                >
                  <MessageCircleIcon aria-hidden />
                  {siteConfig.contact.whatsapp.display}
                </Button>
              ) : null}
              <Button
                render={<Link href="/contact" />}
                variant="outline"
                size="lg"
                className="border-white/30 bg-transparent font-semibold text-white hover:bg-white/10 hover:text-white"
              >
                Contact options
                <ArrowRightIcon aria-hidden />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
