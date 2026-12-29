import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

const getEnv = (key: string) => process.env[key]?.trim();

/**
 * Canonical site origin. Priority:
 * 1. NEXT_PUBLIC_SITE_URL (set this before production launch)
 * 2. Vercel / Netlify deployment URL
 * 3. localhost fallback for local development
 */
export function getSiteUrl(): string {
  const explicit = getEnv("NEXT_PUBLIC_SITE_URL");
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = getEnv("VERCEL_PROJECT_PRODUCTION_URL");
  if (vercel) return `https://${vercel}`;

  const vercelPreview = getEnv("VERCEL_URL");
  if (vercelPreview) return `https://${vercelPreview}`;

  const netlify = getEnv("URL");
  if (netlify) return netlify.replace(/\/$/, "");

  return "http://localhost:3000";
}

export function siteUrl(path = "/"): string {
  const base = getSiteUrl();
  return `${base}${path === "/" ? "" : path}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const url = siteUrl(path);

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_NG",
      type,
      // Social image is provided by the app-level opengraph-image file.
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

type LocalBusinessJsonLd = {
  "@context": "https://schema.org";
  "@type": "DrivingSchool";
  name: string;
  description: string;
  address: {
    "@type": "PostalAddress";
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    addressCountry: string;
  };
  areaServed: string;
  url?: string;
};

/**
 * Structured data contains only the verified business name and address.
 * Telephone, hours, ratings and offers are deliberately omitted until the
 * school supplies and confirms them.
 */
export function buildLocalBusinessJsonLd(): LocalBusinessJsonLd {
  const jsonLd: LocalBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "DrivingSchool",
    name: siteConfig.name,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      // Schema.org expects a single locality name; the config's display value
      // also contains the district ("Igbogbo, Ikorodu").
      addressLocality: siteConfig.address.locality.split(",")[0].trim(),
      addressRegion: siteConfig.address.region,
      addressCountry: siteConfig.address.country,
    },
    areaServed: `${siteConfig.address.locality}, ${siteConfig.address.region}, Nigeria`,
  };

  const explicit = getEnv("NEXT_PUBLIC_SITE_URL");
  if (explicit) jsonLd.url = siteUrl("/");

  return jsonLd;
}
