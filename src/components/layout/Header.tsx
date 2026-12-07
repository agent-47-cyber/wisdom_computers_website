"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Phone, Search } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { useSaved, useSavedSheet, useSearch } from "@/lib/store";
import { WhatsAppIcon } from "@/components/ui/icons";
import { LogoLockup } from "@/components/ui/logo";
import { OpenStatus } from "@/components/home/sections";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV = [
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

const iconBtn = "relative grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-white text-ink transition-[scale,border-color,background-color] duration-150 active:scale-[0.96] hover:border-ink/25 hover:bg-surface";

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

      {/* Shopify Plus Announcement Bar */}
      <div className="bg-ink text-white">
        <div className="wrap flex h-8 items-center justify-between gap-4 text-[11px] font-medium tracking-[0.06em] uppercase">
          <p className="truncate text-white/90">
            PRATAP NAGAR, JAIPUR · MON–SAT, 8 AM – 9 PM · UPI, CARD &amp; NFC · INSPECT BEFORE YOU PAY
          </p>
          <OpenStatus className="hidden shrink-0 text-white/90 md:inline-flex" />
        </div>
      </div>

      {/* Flagship Storefront Nav Bar */}
      <div
        className={cn(
          "border-b border-line transition-[background-color,box-shadow] duration-200",
          scrolled ? "bg-white/95 shadow-[0_8px_24px_-16px_rgb(0_0_0/.14)] backdrop-blur-md" : "bg-white"
        )}
      >
        <div className="wrap flex h-[68px] items-center justify-between gap-4">
          <Logo />

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((n) => {
              const active = path === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "text-[14px] font-medium underline-offset-8 decoration-2 transition-colors hover:text-ink hover:underline",
                    active ? "text-ink underline" : "text-ink/70"
                  )}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearch(true)}
              className="hidden h-9 items-center gap-2.5 rounded-lg border border-line bg-surface px-3 text-left text-[13px] text-muted transition-colors hover:border-ink/25 hover:text-ink md:flex"
            >
              <Search className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
              <span>Search store…</span>
              <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-mono text-[10px] text-ink/70">⌘K</kbd>
            </button>

            <button onClick={() => setSearch(true)} aria-label="Search" className={cn(iconBtn, "md:hidden")}>
              <Search className="h-[17px] w-[17px]" strokeWidth={1.9} />
            </button>

            <a href={SITE.phoneHref} aria-label={`Call ${SITE.phone}`} className={cn(iconBtn, "lg:hidden")}>
              <Phone className="h-[17px] w-[17px]" strokeWidth={1.9} />
            </a>

            <button onClick={() => openSaved(true)} aria-label={`Saved items (${savedCount})`} className={iconBtn}>
              <Heart className="h-[17px] w-[17px]" strokeWidth={1.9} fill={savedCount ? "var(--color-sale)" : "none"} color={savedCount ? "var(--color-sale)" : "currentColor"} />
              {savedCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 font-mono text-[10px] font-semibold text-white tabular">
                  {savedCount}
                </span>
              )}
            </button>

            <a
              href={waLink(`Hi ${SITE.name}, I have a question.`)}
              target="_blank"
              rel="noopener"
              className={cn(buttonVariants({ variant: "whatsapp" }), "hidden h-9 rounded-lg px-3.5 text-[13px] lg:inline-flex")}
            >
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
