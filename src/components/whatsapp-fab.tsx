import { MessageCircleIcon } from "lucide-react";

import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/contact";

/**
 * Floating WhatsApp action. Rendered only when the verified WhatsApp number
 * is configured — the button never points at a placeholder channel.
 */
export function WhatsAppFab() {
  const url = buildWhatsAppUrl(generalEnquiryMessage);
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.name} on WhatsApp (${siteConfig.contact.whatsapp.display})`}
      className="fixed right-4 bottom-4 z-30 inline-flex items-center gap-2 rounded-full bg-green px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-navy/20 transition-all hover:bg-green-dark hover:shadow-xl sm:right-6 sm:bottom-6"
    >
      <MessageCircleIcon className="size-5" aria-hidden />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
