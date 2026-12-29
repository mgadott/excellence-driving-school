import { CheckIcon, MessageCircleIcon } from "lucide-react";

import { PendingNotice } from "@/components/pending-notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { programmes } from "@/content/programmes";
import { buildWhatsAppUrl, programmeEnquiryMessage } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Programmes",
  description:
    "Proposed driving programmes from Excellence Driving School in Igbogbo, Ikorodu: beginner lessons, practical training, refresher lessons and confidence training.",
  path: "/programmes",
});

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        marker="Programmes — proposed line-up"
        title="Four ways to get better behind the wheel"
        description={
          <>
            These programme categories are proposed for this concept. The school
            confirms which are currently available, how they are structured and
            what they cost before anything is published as final.
          </>
        }
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <PendingNotice>
            Fees, lesson durations, package sizes and schedules are not
            published here. Ask on WhatsApp for current pricing.
          </PendingNotice>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6">
          {programmes.map((programme, index) => {
            const whatsappUrl = buildWhatsAppUrl(
              programmeEnquiryMessage(programme.title)
            );

            return (
              <article
                key={programme.slug}
                id={programme.slug}
                className="scroll-mt-28 border border-line bg-white"
              >
                <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
                  <div className="border-line bg-light p-6 sm:p-8 lg:border-r">
                    <div className="flex items-center justify-between">
                      <span className="section-marker text-green">
                        Programme {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="eyebrow">Proposed</span>
                    </div>
                    <h2 className="display mt-4 text-3xl text-navy sm:text-4xl">
                      {programme.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-grey-ink">
                      {programme.summary}
                    </p>
                    <Separator className="my-6 bg-line" />
                    <h3 className="eyebrow">Who it is for</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal">
                      {programme.audience}
                    </p>
                    {whatsappUrl ? (
                      <Button
                        render={
                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                        className="mt-7 w-full bg-green font-semibold text-white hover:bg-green-dark"
                        size="lg"
                      >
                        <MessageCircleIcon aria-hidden />
                        Ask about this programme
                      </Button>
                    ) : null}
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="eyebrow">About this programme</h3>
                    <p className="mt-3 text-base leading-relaxed text-grey">
                      {programme.description}
                    </p>

                    <h3 className="eyebrow mt-8">What you would work on</h3>
                    <ul className="mt-3 space-y-2.5">
                      {programme.objectives.map((objective) => (
                        <li
                          key={objective}
                          className="flex items-start gap-3 text-sm text-charcoal"
                        >
                          <span className="mt-0.5 grid size-4 shrink-0 place-items-center bg-green text-white">
                            <CheckIcon className="size-3" aria-hidden />
                          </span>
                          {objective}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 border-l-2 border-green bg-light px-4 py-3 text-sm leading-relaxed text-grey-ink">
                      Fees, duration and session frequency: shared directly by
                      the school on enquiry.
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line bg-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            marker="Not sure which programme?"
            title="Tell us your experience — the school will point you the right way"
            description="Share how much driving experience you have and what you would like to achieve, and the school can recommend a starting point."
            align="center"
          />
          <div className="mt-8 flex justify-center">
            {buildWhatsAppUrl() ? (
              <Button
                render={
                  <a
                    href={buildWhatsAppUrl() as string}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                size="lg"
                className="bg-green font-semibold text-white hover:bg-green-dark"
              >
                <MessageCircleIcon aria-hidden />
                Ask for a recommendation
              </Button>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
