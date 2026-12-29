"use client";

import { MapPinIcon, MenuIcon, MessageCircleIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mainNav, siteConfig } from "@/config/site";
import { buildWhatsAppUrl, generalEnquiryMessage } from "@/lib/contact";
import { cn } from "cn";

const whatsappUrl = buildWhatsAppUrl(generalEnquiryMessage);

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-sm">
      {/* Signage strip: verified address + live WhatsApp channel */}
      <div className="bg-navy text-white">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <p className="flex min-w-0 items-center gap-1.5 text-[0.68rem] tracking-wide text-white/80 sm:text-[0.72rem]">
            <MapPinIcon className="size-3.5 shrink-0 text-green" aria-hidden />
            <span className="truncate">{siteConfig.address.full}</span>
          </p>
          {whatsappUrl ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden shrink-0 items-center gap-1.5 text-[0.7rem] font-medium tracking-wide text-white transition-colors hover:text-green sm:flex"
            >
              <MessageCircleIcon className="size-3.5" aria-hidden />
              {siteConfig.contact.whatsapp.display}
            </a>
          ) : null}
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link
          href="/"
          className="shrink-0 rounded-sm outline-offset-4"
          aria-label={`${siteConfig.name} — home`}
        >
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative px-3 py-2 text-[0.78rem] font-medium tracking-[0.06em] uppercase transition-colors",
                      active ? "text-navy" : "text-grey hover:text-navy"
                    )}
                  >
                    {item.label}
                    {active ? (
                      <span
                        aria-hidden
                        className="absolute inset-x-3 -bottom-px h-0.5 bg-green"
                      />
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {whatsappUrl ? (
            <Button
              render={
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              className="hidden bg-green font-medium text-white hover:bg-green-dark sm:inline-flex"
              size="lg"
            >
              <MessageCircleIcon aria-hidden />
              WhatsApp us
            </Button>
          ) : null}

          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  aria-label="Open menu"
                />
              }
              className="lg:hidden"
            >
              <MenuIcon aria-hidden />
            </SheetTrigger>
            <SheetContent side="left" className="w-80 border-r-line p-0">
              <SheetHeader className="border-b border-line bg-navy px-5 py-5">
                <SheetTitle className="text-white">
                  <Logo tone="on-dark" />
                  <span className="sr-only">Menu</span>
                </SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="px-5 pb-8">
                <ul className="flex flex-col">
                  {mainNav.map((item) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center justify-between border-b border-line py-3.5 text-base font-medium transition-colors",
                            active
                              ? "text-green"
                              : "text-charcoal hover:text-navy"
                          )}
                        >
                          {item.label}
                          {active ? (
                            <span
                              aria-hidden
                              className="size-1.5 rounded-full bg-green"
                            />
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {whatsappUrl ? (
                  <Button
                    render={
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                    className="mt-6 w-full bg-green font-medium text-white hover:bg-green-dark"
                    size="lg"
                  >
                    <MessageCircleIcon aria-hidden />
                    Chat on WhatsApp
                  </Button>
                ) : null}
                <p className="eyebrow mt-6 leading-relaxed">
                  {siteConfig.address.full}
                </p>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
