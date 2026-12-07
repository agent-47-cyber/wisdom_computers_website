"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Heart, MapPin, Phone, Search, ShieldCheck } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { useSaved, useSavedSheet, useSearch } from "@/lib/store";
import { WhatsAppIcon } from "@/components/ui/icons";
import { LogoLockup } from "@/components/ui/logo";
import { OpenStatus } from "@/components/home/sections";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Shop All" },
  { href: "/products/?c=laptop", label: "Laptops" },
  { href: "/courses/", label: "Courses" },
  { href: "/#services", label: "Repairs" },
  { href: "/#visit", label: "Visit" },
];

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="shrink-0" aria-label={`${SITE.name} home`}>
      <LogoLockup compact={compact} />
    </Link>
  );
}

const iconBtn =
  "relative grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-white text-ink transition-[scale,border-color,background-color] duration-150 active:scale-[0.96] hover:border-ink/25 hover:bg-surface";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const setSearch = useSearch((s) => s.setOpen);
  const savedCount = useSaved((s) => s.ids.length);
  const openSaved = useSavedSheet((s) => s.setOpen);
  const path = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      <a href="#main" className="skip">Skip to content</a>

      {/* Tier 1: Hotline & Store Status Strip */}
      <div className="border-b border-line bg-surface text-ink">
        <div className="wrap flex h-8 items-center justify-between gap-4 text-[11px] font-medium">
          <div className="flex min-w-0 items-center gap-4">
            <a
              href={SITE.phoneHref}
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-ink transition-colors hover:text-brand"
            >
              <Phone className="h-3 w-3 text-brand" strokeWidth={2.2} />
              <span className="tabular-nums">{SITE.phone}</span>
            </a>
            <span className="hidden items-center gap-1.5 truncate text-muted sm:inline-flex">
              <MapPin className="h-3 w-3 shrink-0" strokeWidth={2} />
              <span className="truncate">{SITE.street}, Pratap Nagar</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-4">
            <OpenStatus className="text-[11px] font-medium text-ink" />
            <Link
              href="/courses/"
              className="hidden text-muted transition-colors hover:text-ink md:inline-block"
            >
              Classes
            </Link>
            <Link
              href="/#visit"
              className="hidden text-muted transition-colors hover:text-ink md:inline-block"
            >
              Store Directions
            </Link>
          </div>
        </div>
      </div>

      {/* Tier 2: White Main Storefront Bar */}
      <div
        className={cn(
          "border-b border-line transition-[background-color,box-shadow] duration-200",
          scrolled ? "bg-white/95 shadow-[0_8px_24px_-16px_rgb(17_24_39/.14)] backdrop-blur-md" : "bg-white"
        )}
      >
        <div className="wrap flex h-[64px] items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {NAV.map((n) => {
              const active = path === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-[13.5px] font-semibold transition-colors hover:text-brand",
                    active ? "text-brand" : "text-ink/80"
                  )}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => openSaved(true)}
              aria-label={savedCount ? `Saved items (${savedCount})` : "Saved items"}
              className={iconBtn}
            >
              <Heart
                className={cn("h-[17px] w-[17px]", savedCount ? "fill-brand text-brand" : "")}
                strokeWidth={1.9}
              />
              {savedCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 min-w-[16px] place-items-center rounded-full bg-brand px-1 font-mono text-[10px] font-bold text-white tabular-nums">
                  {savedCount}
                </span>
              )}
            </button>

            <a
              href={waLink("Hi Wisdom Computers, I have a question.")}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ variant: "whatsapp", size: "sm" })}
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Tier 3: Obsidian Marketplace Search & Trust Bar */}
      <div className="bg-ink text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-2.5 lg:flex-nowrap">
          <button
            type="button"
            onClick={() => setSearch(true)}
            className="flex h-10 w-full flex-1 items-center overflow-hidden rounded-lg bg-white text-left text-ink shadow-xs transition-[box-shadow,ring] hover:ring-2 hover:ring-brand/50 lg:max-w-[600px]"
          >
            <span className="hidden h-full shrink-0 items-center gap-1.5 border-r border-line bg-surface px-3.5 text-[12px] font-semibold text-ink sm:inline-flex">
              <span>All Categories</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted" />
            </span>
            <span className="flex-1 truncate px-3.5 text-[13px] text-muted">
              Search laptops, desktops, Tally, RS-CIT…
            </span>
            <kbd className="mr-2 hidden rounded border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink/70 sm:inline-block">
              Ctrl K
            </kbd>
            <span className="grid h-full w-11 shrink-0 place-items-center bg-brand text-white transition-colors hover:bg-brand-strong">
              <Search className="h-4 w-4" strokeWidth={2.3} />
            </span>
          </button>

          <div className="hidden items-center gap-5 text-[11px] font-semibold tracking-[0.06em] text-white/85 uppercase xl:flex">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-brand" />
              INSPECT AT COUNTER
            </span>
            <span className="text-white/25">|</span>
            <span>UPI · CARD · NFC</span>
            <span className="text-white/25">|</span>
            <span>MON–SAT 8 AM – 9 PM</span>
          </div>
        </div>
      </div>
    </header>
  );
}
