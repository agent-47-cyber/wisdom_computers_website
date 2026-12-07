"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { ArrowRight, BadgeIndianRupee, Clock, Cpu, MapPin, MessageCircle, Phone, Printer, Store, Wrench } from "lucide-react";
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
    <div className={cn("mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        {index && <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">{index}</p>}
        <h2 className="text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink md:text-[38px]">{title}</h2>
        {sub && <p className="mt-2 text-[15px] leading-relaxed text-muted md:text-[16px]">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function OpenStatus({ className }: { className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => { setOpen(openNow()); const t = setInterval(() => setOpen(openNow()), 60000); return () => clearInterval(t); }, []);
  if (open == null) return <span className={className}>&nbsp;</span>;
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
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
    <section className="border-b border-line bg-white py-5">
      <ul className="wrap no-scrollbar flex snap-x gap-6 overflow-x-auto md:grid md:grid-cols-5 md:gap-4 md:overflow-visible">
        {VALUES.map(({ I, t, d }) => (
          <li key={t} className="flex min-w-[220px] snap-start items-center gap-3 md:min-w-0">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface text-ink">
              <I className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13.5px] font-semibold leading-tight text-ink">{t}</span>
              <span className="mt-0.5 block truncate text-[12px] text-muted">{d}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ─── categories ─────────────────────────────────────────────────────────── */

export function CategoryGrid() {
  const { products } = useCatalog();
  const totalInStock = (products ?? []).filter((p) => p.in_stock).length;
  return (
    <section className="wrap py-16 md:py-20">
      <SectionHead
        index="Collections"
        title="Shop by category"
        action={
          <Link href="/products/" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink underline-offset-4 hover:underline">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />
      <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-6">
        {CATEGORIES.map((c) => {
          const n = (products ?? []).filter((p) => p.in_stock && p.category === c.id).length;
          return (
            <Link key={c.id} href={`/products/?c=${c.id}`} className="group w-[150px] shrink-0 snap-start md:w-auto">
              <div className="flex h-full flex-col">
                <div className="grid aspect-square w-full place-items-center rounded-lg border border-transparent bg-surface transition-all duration-200 group-hover:border-ink/20 group-hover:bg-surface/80">
                  <CategoryIcon category={c.id} strokeWidth={1.35} className="h-12 w-12 text-ink transition-transform duration-250 group-hover:scale-110" />
                </div>
                <span className="mt-3 text-[15px] font-semibold leading-tight text-ink group-hover:underline underline-offset-4">{c.label}</span>
                <span className="mt-0.5 text-[12.5px] text-muted">
                  {products ? (totalInStock > 0 ? <><Count value={n} /> in stock</> : "Ask at counter") : " "}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* ─── featured stock with underlined Shopify tabs ────────────────────────── */

const TABS = [
  { id: "new", label: "Newest" },
  { id: "laptop", label: "Laptops" },
  { id: "budget", label: "Under ₹10,000" },
  { id: "acc", label: "Accessories" },
] as const;

export function FeaturedProducts() {
  const { products, error } = useCatalog();
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("new");
  const list = useMemo(() => {
    const s = (products ?? []).filter((p) => p.in_stock);
    const byNew = (a: { created_at?: string }, b: { created_at?: string }) => (b.created_at ?? "").localeCompare(a.created_at ?? "");
    const r = tab === "laptop" ? s.filter((p) => p.category === "laptop")
      : tab === "budget" ? s.filter((p) => p.price != null && p.price < 10000)
      : tab === "acc" ? s.filter((p) => ["keyboard", "mouse", "other"].includes(p.category))
      : s;
    return [...r].sort(byNew).slice(0, 8);
  }, [products, tab]);

  return (
    <section className="wrap pb-16 md:pb-20">
      <SectionHead
        index="Live Shelf"
        title="Trending on the shelf"
        sub="Tap any item for photos and specs. Buy opens WhatsApp with the item already named."
        action={
          <Link href="/products/" className={cn(buttonVariants({ variant: "outline" }), "hidden rounded-lg px-4 text-[13.5px] font-semibold sm:inline-flex")}>
            All stock <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <LayoutGroup id="featured-tabs">
        <div className="no-scrollbar mb-8 flex gap-6 overflow-x-auto border-b border-line" role="tablist" aria-label="Filter stock">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "relative shrink-0 pb-3.5 text-[14.5px] font-medium transition-colors",
                tab === t.id ? "text-ink font-semibold" : "text-muted hover:text-ink"
              )}
            >
              <span>{t.label}</span>
              {tab === t.id && (
                <motion.span
                  layoutId="shopify-tab-underline"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-ink"
                  transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                />
              )}
            </button>
          ))}
        </div>
      </LayoutGroup>

      {error && <p className="text-muted">Stock could not load. Ask us on WhatsApp.</p>}
      {!products && !error && <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">{[0, 1, 2, 3].map((k) => <ProductCardSkeleton key={k} />)}</div>}
      {products && list.length > 0 && <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>}
      {products && list.length === 0 && (
        <div className="rounded-xl border border-line bg-surface px-6 py-12 text-center">
          <p className="text-[20px] font-semibold tracking-tight text-ink">Tell us what you need</p>
          <p className="mx-auto mt-2 max-w-md text-[14.5px] text-muted">Share the laptop, PC or accessory and your budget. We’ll reply with what’s on the shelf.</p>
          <a href={waLink(`Hi ${SITE.name}, I'm looking for: `)} target="_blank" rel="noopener" className={cn(buttonVariants({ variant: "whatsapp" }), "mt-6 rounded-lg px-5")}>
            <WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp
          </a>
        </div>
      )}
    </section>
  );
}

/* ─── full-bleed photographic editorial banners ──────────────────────────── */

export function PromoBanners() {
  const custom = SERVICES.find((s) => s.id === "custom")!;
  return (
    <section className="wrap grid gap-4 pb-16 md:grid-cols-2 md:pb-20">
      <Link href="/products/?c=laptop" className="group relative min-h-[380px] overflow-hidden rounded-xl bg-ink text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/studio/banner-laptops.jpg"
          alt="Refurbished laptops collection"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/90 via-[#0d0d0d]/45 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end p-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Refurbished Collection</p>
          <h3 className="mt-2 max-w-sm text-[28px] font-semibold leading-[1.1] tracking-tight text-white md:text-[32px]">
            Inspected laptops at fair counter prices
          </h3>
          <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors group-hover:bg-surface">
            Shop Laptops <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </Link>

      <a href={waLink(custom.ask)} target="_blank" rel="noopener" className="group relative min-h-[380px] overflow-hidden rounded-xl bg-ink text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/studio/banner-custom-pc.jpg"
          alt="Custom workstation and gaming PC builds"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/90 via-[#0d0d0d]/45 to-transparent" />
        <div className="relative z-10 flex h-full flex-col justify-end p-8">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Custom Builds</p>
          <h3 className="mt-2 max-w-sm text-[28px] font-semibold leading-[1.1] tracking-tight text-white md:text-[32px]">
            Workstation &amp; gaming PCs built to your budget
          </h3>
          <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-[13.5px] font-semibold text-ink transition-colors group-hover:bg-brand-strong">
            Plan on WhatsApp <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </a>
    </section>
  );
}

/* ─── services ───────────────────────────────────────────────────────────── */

const SERVICE_ICONS = { repair: Wrench, custom: Cpu, jobwork: Printer } as const;

export function Services() {
  return (
    <section id="services" className="wrap scroll-mt-24 py-16 md:py-20">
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
              <div className="card card-hover flex h-full flex-col p-6">
                <div className="flex items-center justify-between border-b border-line pb-4">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-accent">
                    {String(idx + 1).padStart(2, "0")} · Service
                  </span>
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-surface text-ink">
                    <I className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                </div>
                <h3 className="mt-5 text-[20px] font-semibold leading-tight text-ink">{s.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{s.body}</p>
                <span className="mt-auto inline-flex items-center justify-between border-t border-line pt-4 text-[13.5px] font-semibold text-wa-ink">
                  <span className="inline-flex items-center gap-1.5"><WhatsAppIcon className="h-4 w-4" /> Describe it on WhatsApp</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </div>
            </a>
          );
        })}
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
    <section className="border-y border-line bg-surface py-10" aria-label={`Brands in stock: ${found.join(", ")}`}>
      <p className="wrap mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Brands on the shelf right now</p>
      <div className="[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <Marquee pauseOnHover className="[--duration:35s] [--gap:3.5rem]">
          {found.map((b) => <span key={b} aria-hidden="true" className="text-[28px] font-semibold tracking-tight text-ink/35 md:text-[36px]">{b}</span>)}
        </Marquee>
      </div>
    </section>
  );
}

/* ─── how buying works ───────────────────────────────────────────────────── */

export function HowItWorks() {
  const { products } = useCatalog();
  const p = products?.find((x) => x.in_stock && x.featured) ?? products?.find((x) => x.in_stock);
  const msg = p ? productMessage(p) : `Hi ${SITE.name}, I'm interested in: Dell Latitude 7490 (listed at ₹18,500). Is it available?`;
  const steps = [
    ["Tap Buy on WhatsApp", "The chat opens with the item, its listed price and ID already typed."],
    ["Ask anything, agree the price", "More photos, battery health, another spec: settle it in the chat."],
    ["Collect from the counter", `Check it in person at ${SITE.street} before you pay.`],
  ];
  return (
    <section className="border-y border-line bg-surface py-16 md:py-20">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-wa-soft px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-wa-ink">
            <MessageCircle className="h-3.5 w-3.5" /> How buying works
          </span>
          <h2 className="mt-4 text-[30px] font-semibold leading-[1.06] tracking-tight text-ink md:text-[40px]">No cart, no checkout. Just a chat with the shop.</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map(([t, d], k) => (
              <li key={t} className="rounded-xl border border-line bg-white p-5">
                <span className="font-mono text-[12px] font-semibold text-accent">{String(k + 1).padStart(2, "0")}</span>
                <p className="mt-2 text-[15.5px] font-semibold leading-snug text-ink">{t}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mx-auto w-full max-w-[310px] rounded-[28px] border border-ink bg-ink p-2.5 shadow-xl">
          <div className="overflow-hidden rounded-[20px] bg-[#efeae2]">
            <div className="flex items-center gap-3 bg-[#008069] px-4 py-3 text-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/icon-192.png" alt="" className="h-9 w-9 rounded-full" />
              <div><p className="text-[14px] font-medium">{SITE.name}</p><p className="text-[11px] text-white/75">Business account</p></div>
            </div>
            <div className="min-h-[240px] space-y-2 p-3 pb-6">
              <motion.div initial={{ opacity: 0, y: 10, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-60px" }}
                transition={{ type: "spring", bounce: 0, duration: 0.5, delay: 0.35 }}
                className="ml-auto max-w-[88%] origin-bottom-right rounded-xl rounded-tr-sm bg-[#d9fdd3] px-3 py-2 text-[13px] leading-snug text-[#111]">
                {msg}
                <span className="mt-1 block text-right text-[10.5px] text-[#667781]">Sent from the website ✓✓</span>
              </motion.div>
              <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 1.0 }}
                className="flex w-16 items-center gap-1 rounded-xl rounded-tl-sm bg-white px-3 py-3 shadow-sm" aria-label="The shop is typing">
                {[0, 1, 2].map((k) => (
                  <motion.span key={k} className="h-1.5 w-1.5 rounded-full bg-[#8696a0]" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1.2, delay: k * 0.18 }} />
                ))}
              </motion.div>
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
        <a href={SITE.mapsUrl} target="_blank" rel="noopener" className="card card-hover relative flex min-h-[260px] flex-col overflow-hidden bg-surface p-7">
          <svg className="pointer-events-none absolute inset-0 h-full w-full text-ink/[0.05]" aria-hidden="true">
            <defs><pattern id="streets" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M0 32h64M32 0v64" stroke="currentColor" strokeWidth="10" /></pattern></defs>
            <rect width="100%" height="100%" fill="url(#streets)" />
          </svg>
          <span className="absolute right-[18%] top-[34%] grid h-11 w-11 place-items-center rounded-lg bg-ink text-brand shadow-sm" aria-hidden="true"><MapPin className="h-5 w-5" /></span>
          <p className="relative font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">Visit our Jaipur store</p>
          <h2 className="relative mt-2 max-w-sm text-[32px] font-semibold leading-[1.06] text-ink md:text-[40px]">{SITE.street}, Pratap Nagar</h2>
          <p className="relative mt-2 text-[15px] text-muted">{SITE.area}</p>
          <span className="relative mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-[13.5px] font-semibold text-white">
            Get directions <ArrowRight className="h-4 w-4" />
          </span>
        </a>
        <div className="card grid divide-y divide-line overflow-hidden">
          <div className="flex items-center gap-4 p-5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-surface text-ink"><Clock className="h-5 w-5" /></span>
            <div><p className="text-[15.5px] font-semibold text-ink">{SITE.hours}</p><OpenStatus className="text-[13px] text-muted" /></div>
          </div>
          <a href={SITE.phoneHref} className="flex items-center gap-4 p-5 transition-colors hover:bg-surface">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-surface text-ink"><Phone className="h-5 w-5" /></span>
            <div><p className="text-[15.5px] font-semibold text-ink">{SITE.phone}</p><p className="text-[13px] text-muted">Call the shop</p></div>
          </a>
          <a href={waLink(`Hi ${SITE.name}, I have a question.`)} target="_blank" rel="noopener" className="flex items-center gap-4 p-5 transition-colors hover:bg-surface">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-wa-soft text-wa"><WhatsAppIcon className="h-5 w-5" /></span>
            <div><p className="text-[15.5px] font-semibold text-ink">{SITE.whatsappDisplay}</p><p className="text-[13px] text-muted">WhatsApp for prices, stock and batches</p></div>
          </a>
        </div>
      </div>
    </section>
  );
}
