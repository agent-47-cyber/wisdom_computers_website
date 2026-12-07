"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import {
  ArrowRight,
  BadgeIndianRupee,
  Clock,
  Cpu,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Store,
  Wrench,
} from "lucide-react";
import { useCatalog } from "@/lib/store";
import { BRANDS, brandOf, CATEGORIES, openNow, productMessage, SERVICES, SITE, waLink } from "@/lib/site";
import ProductCard, { ProductCardSkeleton } from "@/components/shop/ProductCard";
import { CategoryIcon, WhatsAppIcon } from "@/components/ui/icons";
import { buttonVariants } from "@/components/ui/button";
import { Count } from "@/components/ui/price";
import { Marquee } from "@/components/magic/marquee";
import { cn } from "@/lib/utils";

/* ─── shared ─────────────────────────────────────────────────────────────── */

export function SectionHead({
  title,
  sub,
  action,
  index,
  className,
}: {
  title: string;
  sub?: string;
  action?: React.ReactNode;
  index?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        {index && (
          <p className="mb-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand">
            {index}
          </p>
        )}
        <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-ink md:text-[26px]">
          {title}
        </h2>
        {sub && <p className="mt-1 text-[13.5px] leading-relaxed text-muted">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function OpenStatus({ className }: { className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    setOpen(openNow());
    const t = setInterval(() => setOpen(openNow()), 60000);
    return () => clearInterval(t);
  }, []);
  if (open == null) return <span className={className}>&nbsp;</span>;
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className={cn("h-2 w-2 rounded-full", open ? "live-dot bg-wa" : "bg-muted")} aria-hidden="true" />
      {open ? "Open now · closes 9 pm" : "Closed · opens 8 am, Mon–Sat"}
    </span>
  );
}

/* ─── value strip ────────────────────────────────────────────────────────── */

const VALUES = [
  { I: Store, t: "Classes & typing center", d: "RS-CIT, Tally, Excel, C/C++, Typing" },
  { I: BadgeIndianRupee, t: "UPI, Card & NFC", d: "Google Pay, debit card & cash" },
  { I: Wrench, t: "In-store & onsite repair", d: "Laptops, desktops & installation" },
  { I: Printer, t: "Printing, toner & forms", d: "Color/B&W print, online forms" },
  { I: Clock, t: "Open 8 am – 9 pm", d: "Monday to Saturday" },
];

export function ValueStrip() {
  return (
    <section className="wrap pb-5">
      <div className="overflow-hidden rounded-xl border border-line bg-white">
        <ul className="no-scrollbar flex snap-x divide-x divide-line/70 overflow-x-auto md:grid md:grid-cols-5 md:overflow-visible">
          {VALUES.map(({ I, t, d }) => (
            <li key={t} className="flex min-w-[220px] snap-start items-center gap-3 px-4 py-3.5 md:min-w-0">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface text-brand">
                <I className="h-4 w-4" strokeWidth={2} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-bold leading-tight text-ink">{t}</span>
                <span className="mt-0.5 block truncate text-[11.5px] text-muted">{d}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── categories ─────────────────────────────────────────────────────────── */

export function CategoryGrid() {
  const { products } = useCatalog();
  const totalInStock = (products ?? []).filter((p) => p.in_stock).length;
  return (
    <section className="wrap pb-5">
      <div className="rounded-xl border border-line bg-white p-5 md:p-6">
        <SectionHead
          index="Departments"
          title="Top Categories"
          action={
            <Link
              href="/products/"
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-brand hover:underline"
            >
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => {
            const n = (products ?? []).filter((p) => p.in_stock && p.category === c.id).length;
            return (
              <Link
                key={c.id}
                href={`/products/?c=${c.id}`}
                className="group flex flex-col items-center rounded-xl border border-line/70 bg-surface/50 p-4 text-center transition-all hover:border-brand/40 hover:bg-white hover:shadow-xs"
              >
                <div className="grid h-16 w-16 place-items-center rounded-full border border-line bg-white text-ink transition-transform duration-200 group-hover:scale-105 group-hover:border-brand/30 group-hover:text-brand">
                  <CategoryIcon category={c.id} strokeWidth={1.6} className="h-7 w-7" />
                </div>
                <span className="mt-3 text-[13.5px] font-bold leading-tight text-ink group-hover:text-brand">
                  {c.label}
                </span>
                <span className="mt-0.5 text-[11.5px] text-muted">
                  {products ? (totalInStock > 0 ? <><Count value={n} /> in stock</> : "Ask at counter") : "Browse"}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── featured stock with underlined marketplace tabs ────────────────────── */

const TABS = [
  { id: "new", label: "Newest" },
  { id: "laptop", label: "Laptops" },
  { id: "budget", label: "Under ₹10,000" },
  { id: "acc", label: "Accessories" },
] as const;

const QUICK_INQUIRIES = [
  {
    title: "Ask about Laptops",
    sub: "New & refurbished Dell, HP, Lenovo options",
    msg: `Hi ${SITE.name}, what laptops are available at the counter today?`,
  },
  {
    title: "Ask about Desktops & Custom PCs",
    sub: "Office, billing, study & custom assembly rigs",
    msg: `Hi ${SITE.name}, I want to enquire about a desktop or custom PC build.`,
  },
  {
    title: "Ask about Accessories & Parts",
    sub: "SSD, RAM, keyboards, mice, chargers & monitors",
    msg: `Hi ${SITE.name}, I'm looking for computer accessories / spare parts.`,
  },
] as const;

export function FeaturedProducts() {
  const { products, error } = useCatalog();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("new");
  const list = useMemo(() => {
    const s = (products ?? []).filter((p) => p.in_stock);
    const byNew = (a: { created_at?: string }, b: { created_at?: string }) =>
      (b.created_at ?? "").localeCompare(a.created_at ?? "");
    const r =
      tab === "laptop"
        ? s.filter((p) => p.category === "laptop")
        : tab === "budget"
          ? s.filter((p) => p.price != null && p.price < 10000)
          : tab === "acc"
            ? s.filter((p) => ["keyboard", "mouse", "other"].includes(p.category))
            : s;
    return [...r].sort(byNew).slice(0, 8);
  }, [products, tab]);

  return (
    <section className="wrap pb-5">
      <div className="rounded-xl border border-line bg-white p-5 md:p-6">
        <SectionHead
          index="Live Shelf"
          title="Featured Stock"
          sub="Tap any item for photos and specs. Buy opens WhatsApp with the item already named."
          action={
            <Link
              href="/products/"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "hidden sm:inline-flex")}
            >
              All Stock <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        />

        <LayoutGroup id="featured-tabs">
          <div
            className="no-scrollbar mb-6 flex gap-6 overflow-x-auto border-b border-line"
            role="tablist"
            aria-label="Filter stock"
          >
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "relative shrink-0 pb-3 text-[13.5px] font-semibold transition-colors",
                  tab === t.id ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                <span>{t.label}</span>
                {tab === t.id && (
                  <motion.span
                    layoutId="shopify-tab-underline"
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-brand"
                    transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                  />
                )}
              </button>
            ))}
          </div>
        </LayoutGroup>

        {!products && !error && (
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {[0, 1, 2, 3].map((k) => (
              <ProductCardSkeleton key={k} />
            ))}
          </div>
        )}

        {products && list.length > 0 && (
          <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </div>
        )}

        {(error || (products && list.length === 0)) && (
          <div className="rounded-xl border border-line bg-surface p-5 md:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[17px] font-bold text-ink">Quick Stock Inquiry</p>
                <p className="mt-0.5 text-[13px] text-muted">
                  Live shelf sync is unavailable right now — message our counter directly for today&apos;s stock and pricing.
                </p>
              </div>
              <a
                href={waLink(`Hi ${SITE.name}, what stock is available at the counter today?`)}
                target="_blank"
                rel="noopener"
                className={cn(buttonVariants({ variant: "whatsapp", size: "sm" }), "w-fit shrink-0")}
              >
                <WhatsAppIcon className="h-3.5 w-3.5" /> Message on WhatsApp
              </a>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {QUICK_INQUIRIES.map((q) => (
                <a
                  key={q.title}
                  href={waLink(q.msg)}
                  target="_blank"
                  rel="noopener"
                  className="group flex flex-col justify-between rounded-lg border border-line bg-white p-4 transition-all hover:border-wa/50 hover:shadow-xs"
                >
                  <div>
                    <p className="text-[14px] font-bold text-ink group-hover:text-wa-ink">{q.title}</p>
                    <p className="mt-1 text-[12px] text-muted">{q.sub}</p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-wa-ink">
                    <WhatsAppIcon className="h-3.5 w-3.5" /> Ask on WhatsApp ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── 3-column tech retail promo banners ─────────────────────────────────── */

export function PromoBanners() {
  const custom = SERVICES.find((s) => s.id === "custom")!;
  return (
    <section className="wrap pb-5">
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href="/products/?c=laptop"
          className="group relative min-h-[250px] overflow-hidden rounded-xl border border-line bg-ink text-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/studio/banner-laptops.jpg"
            alt="Refurbished laptops collection"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0b111d]/92 via-[#0b111d]/55 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-end p-6">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand">
              Refurbished &amp; New
            </p>
            <h3 className="mt-1.5 text-[21px] font-bold leading-snug text-white">
              Inspected Laptops at Fair Prices
            </h3>
            <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-[12.5px] font-bold text-ink transition-colors group-hover:bg-surface">
              Shop Laptops <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>

        <a
          href={waLink(custom.ask)}
          target="_blank"
          rel="noopener"
          className="group relative min-h-[250px] overflow-hidden rounded-xl border border-line bg-ink text-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/studio/banner-custom-pc.jpg"
            alt="Custom workstation and gaming PC builds"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0b111d]/92 via-[#0b111d]/55 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-end p-6">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand">
              Custom Builds
            </p>
            <h3 className="mt-1.5 text-[21px] font-bold leading-snug text-white">
              Work &amp; Study PCs Built to Budget
            </h3>
            <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-[12.5px] font-bold text-white transition-colors group-hover:bg-brand-strong">
              Plan on WhatsApp <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </a>

        <Link
          href="/courses/"
          className="group relative min-h-[250px] overflow-hidden rounded-xl border border-line bg-ink text-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/studio/banner-classes.jpg"
            alt="Computer classes and typing center"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0b111d]/92 via-[#0b111d]/55 to-transparent" />
          <div className="relative z-10 flex h-full flex-col justify-end p-6">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand">
              Classes &amp; Typing
            </p>
            <h3 className="mt-1.5 text-[21px] font-bold leading-snug text-white">
              RS-CIT, Tally GST &amp; Typing Batches
            </h3>
            <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-[12.5px] font-bold text-ink transition-colors group-hover:bg-surface">
              View Courses <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}

/* ─── services ───────────────────────────────────────────────────────────── */

const SERVICE_ICONS = { repair: Wrench, custom: Cpu, jobwork: Printer } as const;

export function Services() {
  return (
    <section id="services" className="wrap scroll-mt-24 pb-5">
      <div className="rounded-xl border border-line bg-white p-5 md:p-6">
        <SectionHead
          index="Bench & Counter"
          title="Repairs and job work"
          sub="Bring it to the counter, or describe the problem on WhatsApp first."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {SERVICES.map((s, idx) => {
            const I = SERVICE_ICONS[s.id];
            return (
              <a key={s.id} href={waLink(s.ask)} target="_blank" rel="noopener" className="block h-full">
                <div className="flex h-full flex-col rounded-xl border border-line bg-surface/50 p-5 transition-all hover:border-ink/25 hover:bg-white hover:shadow-xs">
                  <div className="flex items-center justify-between border-b border-line pb-3.5">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-brand">
                      {String(idx + 1).padStart(2, "0")} · Service
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-white text-ink">
                      <I className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                  </div>
                  <h3 className="mt-4 text-[18px] font-bold leading-tight text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{s.body}</p>
                  <span className="mt-auto inline-flex items-center justify-between border-t border-line pt-3.5 text-[13px] font-semibold text-wa-ink">
                    <span className="inline-flex items-center gap-1.5">
                      <WhatsAppIcon className="h-4 w-4" /> Describe it on WhatsApp
                    </span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── brands in stock ────────────────────────────────────────────────────── */

export function BrandStrip() {
  const { products } = useCatalog();
  const found = useMemo(() => {
    const inStock = new Set((products ?? []).filter((p) => p.in_stock).map((p) => brandOf(p.name)));
    return BRANDS.filter((b) => inStock.has(b));
  }, [products]);
  if (found.length < 3) return null;
  return (
    <section className="wrap pb-5" aria-label={`Brands in stock: ${found.join(", ")}`}>
      <div className="rounded-xl border border-line bg-white px-5 py-6">
        <p className="mb-3 font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-muted">
          Brands on the shelf right now
        </p>
        <div className="[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <Marquee pauseOnHover className="[--duration:35s] [--gap:3.5rem]">
            {found.map((b) => (
              <span key={b} aria-hidden="true" className="text-[24px] font-bold tracking-tight text-ink/35 md:text-[30px]">
                {b}
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}

/* ─── how buying works ───────────────────────────────────────────────────── */

export function HowItWorks() {
  const { products } = useCatalog();
  const p = products?.find((x) => x.in_stock && x.featured) ?? products?.find((x) => x.in_stock);
  const msg = p
    ? productMessage(p)
    : `Hi ${SITE.name}, I'm interested in: Dell Latitude 7490 (listed at ₹18,500). Is it available?`;
  const steps = [
    ["Tap Buy on WhatsApp", "The chat opens with the item, its listed price and ID already typed."],
    ["Ask anything, agree the price", "More photos, battery health, another spec: settle it in the chat."],
    ["Collect from the counter", `Check it in person at ${SITE.street} before you pay.`],
  ];
  return (
    <section className="wrap pb-5">
      <div className="rounded-xl border border-line bg-white p-5 md:p-7">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-wa-soft px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-wa-ink">
              <MessageCircle className="h-3.5 w-3.5" /> How buying works
            </span>
            <h2 className="mt-3 text-[24px] font-bold leading-[1.12] tracking-tight text-ink md:text-[30px]">
              No cart, no checkout. Just a chat with the shop.
            </h2>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {steps.map(([t, d], k) => (
                <li key={t} className="rounded-xl border border-line bg-surface/60 p-4">
                  <span className="font-mono text-[11px] font-bold text-brand">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-1.5 text-[14.5px] font-bold leading-snug text-ink">{t}</p>
                  <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mx-auto w-full max-w-[300px] rounded-[26px] border border-ink bg-ink p-2 shadow-lg">
            <div className="overflow-hidden rounded-[20px] bg-[#efeae2]">
              <div className="flex items-center gap-3 bg-[#008069] px-4 py-2.5 text-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/icons/icon-192.png" alt="" className="h-8 w-8 rounded-full" />
                <div>
                  <p className="text-[13.5px] font-medium">{SITE.name}</p>
                  <p className="text-[10.5px] text-white/75">Business account</p>
                </div>
              </div>
              <div className="min-h-[210px] space-y-2 p-3 pb-5">
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", bounce: 0, duration: 0.5, delay: 0.25 }}
                  className="ml-auto max-w-[88%] origin-bottom-right rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[12.5px] leading-snug text-[#111]"
                >
                  {msg}
                  <span className="mt-1 block text-right text-[10px] text-[#667781]">Sent from the website ✓✓</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.85 }}
                  className="flex w-14 items-center gap-1 rounded-xl rounded-tl-sm bg-white px-3 py-2.5 shadow-sm"
                  aria-label="The shop is typing"
                >
                  {[0, 1, 2].map((k) => (
                    <motion.span
                      key={k}
                      className="h-1.5 w-1.5 rounded-full bg-[#8696a0]"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1.2, delay: k * 0.18 }}
                    />
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── visit ──────────────────────────────────────────────────────────────── */

export function Visit() {
  return (
    <section id="visit" className="wrap scroll-mt-24 pb-8">
      <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener"
          className="card card-hover relative flex min-h-[240px] flex-col overflow-hidden bg-white p-6 md:p-7"
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full text-ink/[0.04]" aria-hidden="true">
            <defs>
              <pattern id="streets" width="64" height="64" patternUnits="userSpaceOnUse">
                <path d="M0 32h64M32 0v64" stroke="currentColor" strokeWidth="10" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#streets)" />
          </svg>
          <span
            className="absolute right-[16%] top-[32%] grid h-11 w-11 place-items-center rounded-lg bg-ink text-brand shadow-sm"
            aria-hidden="true"
          >
            <MapPin className="h-5 w-5" />
          </span>
          <p className="relative font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand">
            Visit our Jaipur store
          </p>
          <h2 className="relative mt-2 max-w-sm text-[26px] font-bold leading-[1.1] text-ink md:text-[32px]">
            {SITE.street}, Pratap Nagar
          </h2>
          <p className="relative mt-1.5 text-[14px] text-muted">{SITE.area}</p>
          <span className="relative mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-ink px-4 py-2 text-[13px] font-semibold text-white">
            Get directions <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </a>

        <div className="card grid divide-y divide-line overflow-hidden bg-white">
          <div className="flex items-center gap-4 p-4.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-surface text-brand">
              <Clock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[14.5px] font-bold text-ink">{SITE.hours}</p>
              <OpenStatus className="text-[12.5px] text-muted" />
            </div>
          </div>
          <a href={SITE.phoneHref} className="flex items-center gap-4 p-4.5 transition-colors hover:bg-surface">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-surface text-brand">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[14.5px] font-bold text-ink">{SITE.phone}</p>
              <p className="text-[12.5px] text-muted">Call the shop</p>
            </div>
          </a>
          <a
            href={waLink(`Hi ${SITE.name}, I have a question.`)}
            target="_blank"
            rel="noopener"
            className="flex items-center gap-4 p-4.5 transition-colors hover:bg-surface"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-wa-soft text-wa">
              <WhatsAppIcon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[14.5px] font-bold text-ink">{SITE.whatsappDisplay}</p>
              <p className="text-[12.5px] text-muted">WhatsApp for prices, stock and batches</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
