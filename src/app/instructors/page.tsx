import { BadgeCheckIcon, IdCardIcon, MessageCircleIcon } from "lucide-react";

import { PageHero } from "@/components/page-hero";
import { PendingNotice } from "@/components/pending-notice";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { instructorProfiles } from "@/content/instructors";
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/contact";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Instructors",
  description:
    "Meet the instructors of Excellence Driving School, Igbogbo, Ikorodu, Lagos — profiles pending confirmation by the school.",
  path: "/instructors",
});

const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage);

const profileFields = ["Name", "Background", "Qualifications", "Areas of expertise"];

export default function InstructorsPage() {
  return (
    <>
      <PageHero
        marker="Instructors — profiles pending"
        title="The people who will teach you"
        description={
          <>
            Instructor names, photographs, backgrounds and qualifications have
            not been confirmed, so this page shows placeholder slots instead of
            invented profiles.
          </>
        }
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <PendingNotice>
            Nothing on this page is a real instructor. Verified profiles —
            names, experience, qualifications and photos used with consent —
            will replace these slots once the school supplies them.
          </PendingNotice>
        </div>
      </section>

      <section className="border-t border-line bg-light py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            marker="01 — Profile slots"
            title="Three places held for the team"
            description="The number of slots is a layout placeholder too — it will match the school's actual team."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {instructorProfiles.map((profile) => (
              <article
                key={profile.id}
                className="flex flex-col border border-line bg-white p-6"
              >
                <div
                  aria-hidden
                  className="grid aspect-[4/3] w-full place-items-center bg-light"
                >
                  <span className="display text-5xl text-line">E</span>
                  <span className="sr-only">Photo pending</span>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="eyebrow">{profile.label}</span>
                  <span className="bg-navy px-2 py-1 text-[0.6rem] font-medium tracking-widest text-white uppercase">
                    Pending
                  </span>
                </div>

                <dl className="mt-4 divide-y divide-line border-t border-line">
                  {profileFields.map((field) => (
                    <div
                      key={field}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <dt className="text-sm font-medium text-charcoal">
                        {field}
                      </dt>
                      <dd className="text-sm text-grey">To be confirmed</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              marker="02 — What will appear here"
              title="Profiles you can actually trust"
            />
            <ul className="mt-6 space-y-4">
              {[
                {
                  icon: IdCardIcon,
                  text: "The instructor's name and role at the school, confirmed by the school itself.",
                },
                {
                  icon: BadgeCheckIcon,
                  text: "Qualifications and training background that the school can evidence.",
                },
                {
                  icon: MessageCircleIcon,
                  text: "A direct way to ask whether a particular instructor is available for your programme.",
                },
              ].map((item) => (
                <li key={item.text} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center bg-light text-green">
                    <item.icon className="size-4" aria-hidden />
                  </span>
                  <span className="text-sm leading-relaxed text-grey">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-l-4 border-green bg-light p-6 sm:p-8">
            <h2 className="display text-2xl text-navy sm:text-3xl">
              In the meantime, ask directly
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-grey">
              Before enrolling, you can ask the school who will be teaching you,
              what experience they have and how learners are matched to
              instructors. {siteConfig.name} answers those questions on
              WhatsApp.
            </p>
            {whatsappUrl ? (
              <Button
                render={
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" />
                }
                className="mt-6 bg-green font-semibold text-white hover:bg-green-dark"
                size="lg"
              >
                <MessageCircleIcon aria-hidden />
                Ask about instructors
              </Button>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
