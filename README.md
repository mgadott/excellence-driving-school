# Excellence Driving School — demonstration website

A responsive, accessible marketing site for **Excellence Driving School**,
Banjoko Bus Stop, Along Baiyeku Road, Igbogbo, Ikorodu, Lagos, Nigeria.
Built to drive enquiries through WhatsApp.

> **This is a concept site.** Only the business name and address were supplied
> as verified. Everything else — fees, hours, phone, email, instructor
> profiles, vehicle details, testimonials and accreditations — is either a
> clearly labelled placeholder or deliberately omitted. Nothing has been
> invented.

## Stack

- Next.js 16 (App Router, `cacheComponents` + partial prefetching)
- React 19, TypeScript (strict)
- Tailwind CSS 4 + shadcn/ui (Base UI primitives), Lucide React icons
- `next/font` typography: **Barlow Semi Condensed** (display),
  **Public Sans** (body), **IBM Plex Mono** (labels)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
npx tsc --noEmit # type check
```

### Environment

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used for metadata, sitemap, robots and JSON-LD. Falls back to the Vercel/Netlify URL, then `http://localhost:3000`. **Set this before launch.** |

## What is verified vs. pending

**Verified (supplied by the client)**

- Business name: Excellence Driving School
- Address: Banjoko Bus Stop, Along Baiyeku Road, Igbogbo, Ikorodu, Lagos, Nigeria
- WhatsApp: +234 802 813 7098 → [wa.me/2348028137098](https://wa.me/2348028137098)

**Pending — replace in `src/config/site.ts` when confirmed**

- Phone number (`contact.phone`), email (`contact.email`), opening hours (`contact.hours`)
- Fees, lesson durations and schedules (kept off the site; asked for on enquiry)
- Instructor names, bios and qualifications (`src/content/instructors.ts`)
- Vehicle make/model, transmission, fleet size (`src/content/home.ts`)
- Testimonials — an honest empty state is shown instead of fake quotes
  (`src/content/home.ts`)
- Accreditation, founding date, statistics — omitted entirely until verified

Every pending area is marked with a "Pending confirmation" notice
(`src/components/pending-notice.tsx`). Notices can be switched off globally
with `demo.showNotices` in `src/config/site.ts`.

## How enquiries work

The site has **no backend and stores nothing**:

1. The visitor fills the form (`src/components/enquiry-form.tsx`) — validated
   locally in the browser.
2. Valid data is handed off: **WhatsApp** (opens `wa.me` with the message
   pre-written), **copy to clipboard**, or **email** once an address exists.
3. The visitor reviews and presses send themselves.

The map uses a Google Maps **address query** embed
(`https://www.google.com/maps?q=…&output=embed`) — no coordinates were
invented.

## Design system

Wayfinding-modernism direction: signage-style uppercase mono labels, condensed
display headlines, hairline grid dividers, numbered sections.

| Token | Value | Use |
| --- | --- | --- |
| navy | `#14273E` | primary, header strip, footer, headings |
| charcoal | `#273442` | body text |
| grey | `#697786` | secondary text on white; `#5B6876` (`grey-ink`) for body-size text on `#F5F7F9`, so contrast stays ≥4.5:1 (WCAG AA) |
| green | `#27815E` | accent, WhatsApp CTAs, markers |
| light | `#F5F7F9` | section backgrounds |
| white | `#FFFFFF` | base background |

Tokens live in `src/app/globals.css` (`@theme inline` + shadcn CSS variables).
Radius is deliberately small (0.25rem) for the sharp, printed-signage feel.

## SEO & structure

- Per-page metadata with canonical URLs (`src/lib/seo.ts`)
- `src/app/sitemap.ts`, `src/app/robots.ts`
- Generated social image (`src/app/opengraph-image.tsx`) + alt text
- Favicon (`src/app/icon.svg`)
- `DrivingSchool` JSON-LD with **verified fields only**
  (name, address, area served — no invented phone, hours or ratings)

## Photography credits

All photography is openly licensed stock used as **illustrative placeholders**
— none of it shows the school, its staff or its learners. Credits:

| File | Source | License |
| --- | --- | --- |
| `public/images/hero-driving-lesson.webp` | Rawpixel — "Woman driving car" | CC0 |
| `public/images/behind-the-wheel.webp` | Burst (Shopify) — ["Driving In Traffic"](https://burst.shopify.com/photos/driving-in-traffic) | Burst Content License (free for commercial use) |
| `public/images/training-vehicle.webp` | StockSnap.io — photo `car-vehicle_HM1EUYS3OC` | CC0 |

Images were resized/compressed with `sharp` and converted to WebP. Replace them
with the school's own photography before launch (keep the alt text accurate).

## Routes

`/` · `/about` · `/programmes` · `/instructors` · `/faqs` · `/contact`

## Not included (by design)

No authentication, payments, dashboards, CMS, form submission endpoint or
analytics. No git repository has been initialised and nothing has been
committed.
