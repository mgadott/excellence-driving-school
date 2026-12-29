import { MessageCircleIcon } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/contact";

const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage);

export default function NotFound() {
  return (
    <section className="bg-light py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="section-marker flex items-center justify-center gap-3">
          <span aria-hidden className="h-px w-6 bg-green" />
          Error 404 — wrong turn
        </p>
        <h1 className="display mt-5 text-4xl text-navy sm:text-5xl">
          This road does not exist
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-grey-ink sm:text-lg">
          The page you asked for is not here. Head back to the homepage, browse
          the programmes, or message {siteConfig.name} directly.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            render={<Link href="/" />}
            size="lg"
            className="bg-navy font-semibold text-white hover:bg-navy-soft"
          >
            Back to homepage
          </Button>
          {whatsappUrl ? (
            <Button
              render={
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" />
              }
              variant="outline"
              size="lg"
              className="border-green font-semibold text-green hover:bg-green/10"
            >
              <MessageCircleIcon aria-hidden />
              Ask on WhatsApp
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
