"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  Sparkles,
  Wrench,
} from "lucide-react";
import { useCatalog, useQuickView } from "@/lib/store";
import { CATEGORIES, categoryLabel, SITE, waLink } from "@/lib/site";
import type { Product } from "@/lib/data";
import { Count, Price } from "@/components/ui/price";
import { CategoryIcon, WhatsAppIcon } from "@/components/ui/icons";
import { ProductArt } from "@/components/shop/ProductArt";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    id: "storefront",
    image: "/studio/hero-storefront.jpg",
    alt: "Wisdom Computers storefront in Pratap Nagar, Jaipur",
    badge: "PRATAP NAGAR · JAIPUR",
    title: "Laptops, Custom PCs & Computer Classes.",
    desc: "New & refurbished hardware inspected at our counter, plus RS-CIT, Tally with GST & Typing batches.",
    ctaLabel: "Shop All Stock",
    ctaHref: "/products/",
    secondaryLabel: "Visit Store",
    secondaryHref: "/#visit",
  },
  {
    id: "hardware",
    image: "/studio/banner-custom-pc.jpg",
    alt: "Custom PC build and repair bench at Wisdom Computers",
    badge: "SALES & REPAIR DESK",
    title: "Custom Builds, SSD Upgrades & Repairs.",
    desc: "Desktop rigs, laptop servicing, RAM/SSD boosts, and peripherals tested before you pay.",
    ctaLabel: "Browse Desktops",
    ctaHref: "/products/?c=desktop",
    secondaryLabel: "Book Repair",
    secondaryHref: "/#workshop-tools",
  },
  {
    id: "classes",
    image: "/studio/banner-classes.jpg",
    alt: "Computer classes and typing lab at Wisdom Computers",
    badge: "RS-CIT · TALLY · TYPING",
    title: "Practical Computer Classes, Morning to Evening.",
    desc: "Learn RS-CIT, Tally Prime with GST, Hindi & English Typing, Advanced Excel, and C/C++.",
    ctaLabel: "Explore Courses",
    ctaHref: "/courses/",
    secondaryLabel: "Pick a Batch",
    secondaryHref: "/#workshop-tools",
  },
] as const;

/** Featured first, then newest in stock. */
function useSpotlight(products: Product[] | null) {
  return useMemo(() => {
    if (!products) return [];
    const inStock = products.filter((p) => p.in_stock);
    const pool = inStock.length ? inStock : products;
    return [...pool].sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 4);
  }, [products]);
}

export default function HeroBento() {
  const { products, courses } = useCatalog();
  const spotlight = useSpotlight(products);
  const openQuick = useQuickView((s) => s.open);
  const reduceMotion = useReducedMotion();

  const [slideIdx, setSlideIdx] = useState(0);
  const [spotIdx, setSpotIdx] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const t = setInterval(() => {
      setSlideIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(t);
  }, [reduceMotion]);

  const slide = HERO_SLIDES[slideIdx];
  const curProduct = spotlight[spotIdx % Math.max(spotlight.length, 1)];

  return (
    <section className="wrap py-5 md:py-6">
      <div className="grid gap-4 lg:grid-cols-[235px_minmax(0,1fr)_280px]">
        {/* Left Column: Departments Sidebar (Desktop) */}
        <aside className="hidden overflow-hidden rounded-xl border border-line bg-white lg:flex lg:flex-col">
          <div className="border-b border-line bg-surface px-4 py-3">
            <p className="text-[11px] font-bold tracking-[0.09em] text-ink uppercase">
              Departments
            </p>
          </div>
          <nav className="flex flex-1 flex-col divide-y divide-line/60 p-1.5" aria-label="Departments">
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={`/products/?c=${c.id}`}
                className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] font-medium text-ink/85 transition-colors hover:bg-surface hover:text-brand"
              >
                <span className="flex items-center gap-2.5">
                  <CategoryIcon category={c.id} className="h-4 w-4 text-muted transition-colors group-hover:text-brand" />
                  <span>{c.label}</span>
                </span>
                <ChevronRight className="h-3.5 w-3.5 text-muted/60 transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
              </Link>
            ))}
            <Link
              href="/courses/"
              className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] font-medium text-ink/85 transition-colors hover:bg-surface hover:text-brand"
            >
              <span className="flex items-center gap-2.5">
                <GraduationCap className="h-4 w-4 text-muted transition-colors group-hover:text-brand" />
                <span>Computer Classes</span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-muted/60 transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
            </Link>
            <Link
              href="/#services"
              className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-[13px] font-medium text-ink/85 transition-colors hover:bg-surface hover:text-brand"
            >
              <span className="flex items-center gap-2.5">
                <Wrench className="h-4 w-4 text-muted transition-colors group-hover:text-brand" />
                <span>Repairs &amp; Job Work</span>
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-muted/60 transition-transform group-hover:translate-x-0.5 group-hover:text-brand" />
            </Link>
          </nav>
          <div className="border-t border-line bg-surface/60 px-4 py-2.5 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-brand" />
              Kumbha Marg, Sec 8
            </span>
          </div>
        </aside>

        {/* Center Column: Hero Slider + 2 Mini Promo Cards */}
        <div className="flex min-w-0 flex-col gap-4">
          <div className="relative min-h-[300px] overflow-hidden rounded-xl border border-line bg-ink text-white sm:min-h-[330px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0.4, scale: 1.01 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0.35 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex min-h-[300px] flex-col justify-between p-6 sm:min-h-[330px] sm:p-8"
              >
                <img
                  src={slide.image}
                  alt={slide.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0b111d]/92 via-[#0b111d]/70 to-[#0b111d]/25" />

                <div className="relative z-10 max-w-lg">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-brand px-2.5 py-1 text-[10.5px] font-bold tracking-[0.08em] text-white uppercase">
                    {slide.badge}
                  </span>
                  <h1 className="mt-3 text-[26px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[34px]">
                    {slide.title}
                  </h1>
                  <p className="mt-2.5 max-w-md text-[13.5px] leading-relaxed text-white/85 sm:text-[14.5px]">
                    {slide.desc}
                  </p>
                </div>

                <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={slide.ctaHref}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-strong"
                    >
                      <span>{slide.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href={slide.secondaryHref}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-4 text-[13px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                    >
                      <span>{slide.secondaryLabel}</span>
                    </Link>
                  </div>

                  {/* Slider Dots & Prev/Next */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 rounded-full bg-black/35 px-2.5 py-1.5 backdrop-blur-xs">
                      {HERO_SLIDES.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setSlideIdx(idx)}
                          aria-label={`Slide ${idx + 1}: ${s.title}`}
                          className={cn(
                            "h-2 rounded-full transition-all",
                            idx === slideIdx ? "w-5 bg-brand" : "w-2 bg-white/45 hover:bg-white/75"
                          )}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                      aria-label="Previous slide"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/25 bg-black/35 text-white backdrop-blur-xs transition-colors hover:bg-black/55"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length)}
                      aria-label="Next slide"
                      className="grid h-8 w-8 place-items-center rounded-lg border border-white/25 bg-black/35 text-white backdrop-blur-xs transition-colors hover:bg-black/55"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Mobile/Tablet Department Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={`/products/?c=${c.id}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[12.5px] font-medium text-ink transition-colors hover:border-ink/25"
              >
                <CategoryIcon category={c.id} className="h-3.5 w-3.5 text-brand" />
                <span>{c.label}</span>
              </Link>
            ))}
          </div>

          {/* 2 Mini Horizontal Promo Cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/products/?c=laptop"
              className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-white p-4 transition-all hover:border-ink/25 hover:shadow-sm"
            >
              <div className="min-w-0">
                <p className="text-[10.5px] font-bold tracking-[0.08em] text-brand uppercase">
                  New &amp; Refurbished
                </p>
                <h2 className="mt-1 text-[16px] font-bold tracking-[-0.015em] text-ink">
                  Business Laptops
                </h2>
                <span className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-semibold text-ink/80 group-hover:text-brand">
                  Shop Laptops <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-line bg-surface">
                <img
                  src="/studio/banner-laptops.jpg"
                  alt="Business laptops at Wisdom Computers"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>

            <Link
              href="/products/?c=desktop"
              className="group flex items-center justify-between gap-3 rounded-xl border border-ink bg-ink p-4 text-white transition-all hover:bg-ink/95"
            >
              <div className="min-w-0">
                <p className="text-[10.5px] font-bold tracking-[0.08em] text-brand uppercase">
                  Work &amp; Study Rigs
                </p>
                <h2 className="mt-1 text-[16px] font-bold tracking-[-0.015em] text-white">
                  Custom Build PCs
                </h2>
                <span className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-semibold text-white/85 group-hover:text-brand">
                  Browse Desktops <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-white/15 bg-white/10">
                <img
                  src="/studio/banner-custom-pc.jpg"
                  alt="Custom build PCs at Wisdom Computers"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            </Link>
          </div>
        </div>

        {/* Right Column: 2 Stacked Spotlight / Quick Desk Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {/* Top Card: Live Product Spotlight OR Computer Classes Fallback */}
          {curProduct ? (
            <div className="flex flex-col justify-between rounded-xl border border-line bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.08em] text-wa-ink uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-wa" />
                  In Stock Now
                </span>
                {spotlight.length > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setSpotIdx((i) => (i - 1 + spotlight.length) % spotlight.length)}
                      aria-label="Previous featured item"
                      className="grid h-6 w-6 place-items-center rounded border border-line text-muted hover:text-ink"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpotIdx((i) => (i + 1) % spotlight.length)}
                      aria-label="Next featured item"
                      className="grid h-6 w-6 place-items-center rounded border border-line text-muted hover:text-ink"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => openQuick(curProduct.id)}
                className="my-3 grid h-36 overflow-hidden rounded-lg bg-surface p-2 transition-colors hover:bg-surface/80"
              >
                <ProductArt src={curProduct.images[0]} category={curProduct.category} className="h-full w-full" />
              </button>

              <div>
                <p className="text-[11px] font-medium text-muted">
                  {categoryLabel(curProduct.category)}
                </p>
                <h3 className="mt-0.5 line-clamp-1 text-[14.5px] font-bold text-ink">
                  {curProduct.name}
                </h3>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <Price value={curProduct.price} className="text-[17px] font-extrabold text-ink" />
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openQuick(curProduct.id)}
                      className="rounded-lg border border-line px-2.5 py-1.5 text-[12px] font-semibold text-ink hover:bg-surface"
                    >
                      Specs
                    </button>
                    <a
                      href={waLink(`Hi ${SITE.name}, is ${curProduct.name} available?`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg bg-wa px-2.5 py-1.5 text-[12px] font-semibold text-white hover:bg-wa-strong"
                    >
                      <WhatsAppIcon className="h-3 w-3" />
                      Buy
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between rounded-xl border border-line bg-white p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-bold tracking-[0.08em] text-brand uppercase">
                    Computer Classes
                  </span>
                  <GraduationCap className="h-4 w-4 text-brand" />
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-[30px] font-extrabold tracking-tight text-ink tabular-nums">
                    <Count value={courses?.length ?? 8} />+
                  </span>
                  <span className="text-[12.5px] font-medium text-muted">Career tracks</span>
                </div>
                <p className="mt-1.5 text-[13px] leading-snug text-muted">
                  RS-CIT, Tally with GST, Hindi &amp; English Typing, Advanced Excel &amp; C/C++.
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                <span className="text-[11.5px] font-medium text-ink">Morning – Evening</span>
                <Link
                  href="/courses/"
                  className="inline-flex items-center gap-1 text-[12.5px] font-bold text-brand hover:underline"
                >
                  Browse Courses <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          )}

          {/* Bottom Card: Brand-Orange Quick Desk */}
          <Link
            href="/#workshop-tools"
            className="group flex flex-col justify-between rounded-xl bg-brand p-4 text-white transition-colors hover:bg-brand-strong"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded bg-white/20 px-2 py-0.5 text-[10px] font-bold tracking-[0.08em] uppercase">
                  <Sparkles className="h-3 w-3" />
                  Quick Desk · 10 Sec
                </span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </div>
              <h3 className="mt-3 text-[17px] font-extrabold leading-tight tracking-[-0.015em]">
                Pick a Course Batch or Book Counter Service
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/90">
                Choose your timing or repair/print job and send a ready-filled message on WhatsApp.
              </p>
            </div>
            <div className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-bold text-white">
              <span>Open Quick Desk</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
