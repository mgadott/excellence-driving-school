import { siteConfig, type PhoneContact } from "@/config/site";

export const generalEnquiryMessage =
  "Hello Excellence Driving School, I would like to enquire about your driving lessons and registration process.";

export const programmeEnquiryMessage = (programmeTitle: string) =>
  `Hello Excellence Driving School, I would like to enquire about the ${programmeTitle} programme and registration process.`;

export function buildWhatsAppUrl(message: string = generalEnquiryMessage): string | null {
  const whatsapp = siteConfig.contact.whatsapp;
  if (!whatsapp?.digits) return null;
  return `https://wa.me/${whatsapp.digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(contact: PhoneContact | null): string | null {
  if (!contact?.e164) return null;
  return `tel:${contact.e164.replace(/\s/g, "")}`;
}

export function buildMailtoUrl(
  email: string | null,
  subject: string,
  body: string
): string | null {
  if (!email) return null;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGoogleMapsSearchUrl(address: string = siteConfig.address.full): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function buildGoogleMapsEmbedUrl(address: string = siteConfig.address.full): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}

export function formatEnquiryText(fields: {
  name: string;
  phone: string;
  email?: string;
  programme: string;
  message: string;
}): string {
  const lines = [
    `Name: ${fields.name}`,
    `Phone or WhatsApp: ${fields.phone}`,
    `Programme: ${fields.programme}`,
    `Message: ${fields.message}`,
  ];
  if (fields.email) lines.splice(2, 0, `Email: ${fields.email}`);
  return lines.join("\n");
}

export function buildEnquiryWhatsAppUrl(fields: {
  name: string;
  phone: string;
  email?: string;
  programme: string;
  message: string;
}): string | null {
  const body = `Hello Excellence Driving School, I would like to enquire about your driving lessons and registration process.\n\n${formatEnquiryText(fields)}`;
  return buildWhatsAppUrl(body);
}
