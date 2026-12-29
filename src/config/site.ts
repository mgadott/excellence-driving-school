export type PhoneContact = {
  display: string;
  e164: string;
};

export type WhatsAppContact = PhoneContact & {
  /** Digits only, international format, used in wa.me links. */
  digits: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  address: {
    street: string;
    locality: string;
    region: string;
    country: string;
    full: string;
    short: string;
  };
  contact: {
    /**
     * Verified, supplied by the client.
     */
    whatsapp: WhatsAppContact;
    /**
     * Remaining channels are guarded placeholders. Replace `null` with a
     * `PhoneContact` (or an email string) when the school supplies them.
     */
    phone: PhoneContact | null;
    email: string | null;
    hours: { days: string; time: string }[] | null;
  };
  demo: {
    /** Show visible "pending confirmation" notes throughout the concept site. */
    showNotices: boolean;
  };
};

export const siteConfig: SiteConfig = {
  name: "Excellence Driving School",
  shortName: "Excellence",
  tagline: "Learn to Drive. Drive with Confidence.",
  description:
    "Professional driving instruction in Igbogbo, Ikorodu, Lagos. Explore driving programmes and enquire about lessons and registration.",
  address: {
    street: "Banjoko Bus Stop, Along Baiyeku Road",
    locality: "Igbogbo, Ikorodu",
    region: "Lagos",
    country: "Nigeria",
    full: "Banjoko Bus Stop, Along Baiyeku Road, Igbogbo, Ikorodu, Lagos, Nigeria",
    short: "Igbogbo, Ikorodu, Lagos",
  },
  contact: {
    whatsapp: {
      display: "+234 802 813 7098",
      e164: "+2348028137098",
      digits: "2348028137098",
    },
    phone: null,
    email: null,
    hours: null,
  },
  demo: {
    showNotices: true,
  },
};

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programmes", label: "Programmes" },
  { href: "/instructors", label: "Instructors" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
] as const;
