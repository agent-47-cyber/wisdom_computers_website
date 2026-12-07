"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, GraduationCap, Laptop, MapPin, Printer } from "lucide-react";
import { useCatalog, useQuickView } from "@/lib/store";
import { categoryLabel, SITE, waLink } from "@/lib/site";
import type { Product } from "@/lib/data";
import { Count, Price } from "@/components/ui/price";
import { WhatsAppIcon } from "@/components/ui/icons";
import { ProductArt } from "@/components/shop/ProductArt";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    id: "pillar-classes",
    badge: "Classes & Typing Center",
    title: "RS-CIT, Tally & Typing",
    spec: "RS-CIT · Tally with GST · Hindi & English Typing · Advanced Excel · MS Office · DCA · C/C++ · AutoCAD",
    tagLeft: "Batches",
    valLeft: "Regular & crash",
    tagRight: "Timings",
    valRight: "Morning to evening",
    icon: GraduationCap,
    ctaLabel: "Find your course",
    href: "/#workshop-tools",
    external: false,
  },
  {
    id: "pillar-sales-repair",
    badge: "Sales & Repair Desk",
    title: "Laptops, PCs & Repairs",
    spec: "New & refurbished laptops, desktops, accessories, plus in-store & onsite repairs",
    tagLeft: "Service",
    valLeft: "In-store & onsite",
    tagRight: "Payments",
    valRight: "UPI · Card · NFC",
    icon: Laptop,
    ctaLabel: "Ask today's stock",
    href: waLink(`Hi ${SITE.name}, what laptops/desktops are available today?`),
    external: true,
  },
  {
    id: "pillar-jobwork",
    badge: "Counter Job Work",
    title: "Printing, Toner & Forms",
    spec: "Color & B/W printouts, toner refilling, govt & exam online form filling, and typing work",
    tagLeft: "Walk-in",
    valLeft: "Kumbha Marg, Sec 8",
    tagRight: "Open",
    valRight: "Mon–Sat, 8 am–9 pm",
    icon: Printer,
    ctaLabel: "Ask at counter",
    href: waLink(`Hi ${SITE.name}, I need help with printing / toner refill / online form filling.`),
    external: true,
  },
] as const;

/** Featured first, then newest in stock. */
function useSpotlight(products: Product[] | null) {
  return useMemo(() => {
    const inStock = (products ?? []).filter((p) => p.in_stock);
    const byNew = (a: Product, b: Product) => (b.created_at ?? "").localeCompare(a.created_at ?? "");
    return [...inStock.filter((p) => p.featured), ...inStock.filter((p) => !p.featured).sort(byNew)].slice(0, 6);
  }, [products]);
}

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroBento() {
  const { products, courses } = useCatalog();
  const openProduct = useQuickView((s) => s.open);
  const spotlight = useSpotlight(products);
  const inStock = (products ?? []).filter((p) => p.in_stock);

  const hasProducts = spotlight.length > 0;
  const totalSlides = hasProducts ? spotlight.length : PILLARS.length;
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (totalSlides < 2 || paused || reduce) return;
    const t = setInterval(() => setI((x) => (x + 1) % totalSlides), 5000);
    return () => clearInterval(t);
  }, [totalSlides, paused, reduce]);

  const curProduct = hasProducts ? spotlight[i % spotlight.length] : null;
  const curPillar = !hasProducts ? PILLARS[i % PILLARS.length] : null;
  const firstSpec = curProduct?.specs?.split(/·|,/)[0]?.trim();

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* Full-bleed Studio Hardware Hero Backdrop with Framer Motion settle */}
      <motion.img
        src="/studio/hero-storefront.jpg"
        alt="Wisdom Computers flagship hardware desk"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        initial={reduce ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.1, ease: EASE }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0d0d0d]/92 via-[#0d0d0d]/68 to-[#0d0d0d]/25"
      />

      <div className="wrap relative z-10 grid min-h-[560px] items-end gap-10 py-14 lg:min-h-[640px] lg:grid-cols-12 lg:py-20">
        {/* Left Staggered Framer Motion Commerce Copy */}
        <motion.div
          className="flex flex-col lg:col-span-7"
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08 } },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
            }}
          >
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11.5px] font-medium uppercase tracking-[0.12em] text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <MapPin className="h-3.5 w-3.5 text-brand" />
              <span>Kumbha Marg · Pratap Nagar</span>
            </a>
          </motion.div>

          <motion.h1
            className="mt-5 max-w-2xl text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-white"
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
            }}
          >
            Hardware built to last. Skills built to hire.
          </motion.h1>

          <motion.p
            className="mt-4 max-w-lg text-[16px] leading-relaxed text-white/80"
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
            }}
          >
            New &amp; refurbished laptops, custom PC builds, in-store repairs, plus RS-CIT, Tally with GST, and typing classes in Jaipur.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            variants={{
              hidden: { opacity: 0, y: 12 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
            }}
          >
            <Link
              href="/products/"
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-white px-6 text-[14.5px] font-semibold text-ink transition-[scale,background-color] duration-150 hover:bg-surface active:scale-[0.97]"
            >
              Shop Computers <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/courses/"
              className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 text-[14.5px] font-medium text-white backdrop-blur-md transition-[scale,background-color] duration-150 hover:bg-white/20 active:scale-[0.97]"
            >
              Explore Classes
            </Link>
          </motion.div>

          <motion.div
            className="mt-10 flex flex-wrap gap-8 border-t border-white/15 pt-5 text-white"
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
            }}
          >
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/60">Courses</p>
              <p className="mt-1 text-[24px] font-semibold leading-none tabular">
                <Count value={courses?.length ?? 8} />
              </p>
            </div>
            <div className="border-l border-white/15 pl-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/60">Shelf Stock</p>
              <p className="mt-1 text-[24px] font-semibold leading-none tabular">
                {products ? (inStock.length > 0 ? <Count value={inStock.length} /> : "Daily") : "—"}
              </p>
            </div>
            <div className="border-l border-white/15 pl-8">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/60">Counter Hours</p>
              <p className="mt-1 text-[24px] font-semibold leading-none tabular">8 am – 9 pm</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Floating 21st.dev Commerce Spotlight Card */}
        <motion.div
          className="w-full max-w-[390px] rounded-xl bg-white p-5 text-ink shadow-2xl lg:col-span-5 lg:justify-self-end"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: EASE }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex items-center justify-between border-b border-line pb-3">
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
              {curProduct ? categoryLabel(curProduct.category) : curPillar?.badge}
            </span>
            <span className="font-mono text-[11px] font-medium text-muted tabular">
              {String((i % totalSlides) + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
            </span>
          </div>

          <div className="my-4 min-h-[210px] flex items-center" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {curProduct ? (
                <motion.button
                  key={curProduct.id}
                  onClick={() => openProduct(curProduct.id)}
                  aria-label={`Open ${curProduct.name}`}
                  className="group flex w-full flex-col text-left"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                >
                  <div className="w-full overflow-hidden rounded-lg bg-surface p-3">
                    <ProductArt
                      src={curProduct.images[0]}
                      category={curProduct.category}
                      alt={curProduct.name}
                      contain
                      priority
                      className="mx-auto aspect-[16/10] w-full !bg-none [&_img]:transition-transform [&_img]:duration-300 group-hover:[&_img]:scale-[1.03]"
                      iconClassName="h-20 w-20 text-ink/80"
                    />
                  </div>
                  <p className="mt-3 line-clamp-1 text-[17px] font-semibold tracking-tight text-ink">{curProduct.name}</p>
                  <p className="mt-0.5 line-clamp-1 text-[13px] text-muted">
                    {firstSpec ? `${firstSpec} · ` : ""}
                    <Price value={curProduct.price} ask="Ask price" className="font-semibold text-accent" />
                  </p>
                </motion.button>
              ) : curPillar ? (
                <motion.div
                  key={curPillar.id}
                  className="w-full space-y-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10, transition: { duration: 0.15 } }}
                  transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-surface text-accent">
                      <curPillar.icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h2 className="text-[20px] font-semibold leading-tight tracking-tight text-ink">{curPillar.title}</h2>
                  </div>
                  <p className="text-[13.5px] leading-relaxed text-muted">{curPillar.spec}</p>
                  <div className="grid grid-cols-2 gap-3 rounded-lg bg-surface p-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{curPillar.tagLeft}</p>
                      <p className="mt-0.5 truncate text-[12.5px] font-semibold text-ink">{curPillar.valLeft}</p>
                    </div>
                    <div className="border-l border-line pl-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">{curPillar.tagRight}</p>
                      <p className="mt-0.5 truncate text-[12.5px] font-semibold text-accent">{curPillar.valRight}</p>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-line pt-3.5">
            {curProduct ? (
              <button
                onClick={() => openProduct(curProduct.id)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-4 text-[13px] font-semibold text-white transition-transform hover:bg-ink/85 active:scale-[0.97]"
              >
                View Specs
              </button>
            ) : curPillar?.external ? (
              <a
                href={curPillar.href}
                target="_blank"
                rel="noopener"
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-wa px-4 text-[13px] font-semibold text-white transition-transform hover:bg-wa-strong active:scale-[0.97]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" /> {curPillar.ctaLabel}
              </a>
            ) : curPillar ? (
              <Link
                href={curPillar.href}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-4 text-[13px] font-semibold text-white transition-transform hover:bg-ink/85 active:scale-[0.97]"
              >
                {curPillar.ctaLabel}
              </Link>
            ) : null}

            {totalSlides > 1 && (
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setI((i - 1 + totalSlides) % totalSlides)}
                  aria-label="Previous highlight"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-line text-ink transition-colors hover:bg-surface"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setI((i + 1) % totalSlides)}
                  aria-label="Next highlight"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-line text-ink transition-colors hover:bg-surface"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
