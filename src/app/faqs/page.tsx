import { MessageCircleIcon } from "lucide-react";
import Link from "next/link";

import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqCategories, faqs } from "@/content/faqs";
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "FAQs",
  description:
    "Frequently asked questions about driving lessons, registration, fees and location at Excellence Driving School, Igbogbo, Ikorodu, Lagos.",
  path: "/faqs",
});

const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage);

export default function FaqsPage() {
  return (
    <>
      <PageHero
        marker="FAQs — straight answers"
        title="Questions learners ask first"
        description={
          <>
            Answers here describe how things are intended to work on this
            concept. Anything the school has not confirmed — fees, schedules,
            requirements — is flagged as such.
          </>
        }
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-12 px-4 sm:px-6">
          {faqCategories.map((category, categoryIndex) => {
            const items = faqs.filter((faq) => faq.category === category);

            return (
              <div key={category}>
                <p className="section-marker flex items-center gap-3">
                  <span aria-hidden className="h-px w-6 bg-green" />
                  {String(categoryIndex + 1).padStart(2, "0")} — {category}
                </p>
                <h2 className="display mt-3 text-2xl text-navy sm:text-3xl">
                  {category}
                </h2>

                <Accordion className="mt-5 border-t border-line">
                  {items.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id}>
                      <AccordionTrigger className="py-4 text-base text-navy hover:no-underline">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm leading-relaxed text-grey sm:text-[0.95rem]">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-line bg-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            marker="Still unsure?"
            title="Ask the question directly"
            description="Fees, schedules, requirements and availability are confirmed by the school — not guessed at on this page."
            align="center"
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {whatsappUrl ? (
              <Button
                render={
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" />
                }
                size="lg"
                className="bg-green font-semibold text-white hover:bg-green-dark"
              >
                <MessageCircleIcon aria-hidden />
                Ask on WhatsApp
              </Button>
            ) : null}
            <Button
              render={<Link href="/contact" />}
              size="lg"
              variant="outline"
              className="border-navy/25 font-semibold text-navy hover:bg-white"
            >
              Other contact options
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
