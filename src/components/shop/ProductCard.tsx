"use client";
import { categoryLabel, productMessage, waLink } from "@/lib/site";
import type { Product } from "@/lib/data";
import { useQuickView } from "@/lib/store";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Price } from "@/components/ui/price";
import { buttonVariants } from "@/components/ui/button";
import { ProductArt } from "@/components/shop/ProductArt";
import HeartButton from "@/components/shop/HeartButton";
import { cn } from "@/lib/utils";

export default function ProductCard({ p, selected = false }: { p: Product; selected?: boolean }) {
  const open = useQuickView((s) => s.open);
  return (
    <article
      aria-current={selected ? "true" : undefined}
      className={cn("group relative flex flex-col", !p.in_stock && "opacity-65")}
    >
      {/* Full-card quick view trigger */}
      <button onClick={() => open(p.id)} className="absolute inset-0 z-0 rounded-xl" aria-label={`View ${p.name}`} />

      {/* Shopify Prestige/Dawn 4:5 studio photography container */}
      <div className={cn("relative aspect-[4/5] overflow-hidden rounded-lg bg-surface transition-all duration-200", selected && "ring-2 ring-brand")}>
        <ProductArt
          src={p.images[0]}
          category={p.category}
          className="h-full w-full !rounded-none [&_img]:transition-transform [&_img]:duration-300 group-hover:[&_img]:scale-[1.04]"
        />

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex gap-1.5">
          {p.in_stock ? (
            p.condition && (
              <span className="rounded bg-white/95 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-ink shadow-xs backdrop-blur-sm">
                {p.condition}
              </span>
            )
          ) : (
            <span className="rounded bg-ink px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-white">
              Sold
            </span>
          )}
        </div>

        {/* Always reachable in thumb zone on mobile; smooth slide-up on desktop hover */}
        <div className="pointer-events-auto relative z-10 flex gap-1.5 px-2.5 pb-2.5 transition-all duration-200 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 absolute inset-x-0 bottom-0">
          <button
            type="button"
            onClick={() => open(p.id)}
            className="h-9 flex-1 rounded-md bg-white/95 px-3 text-[12.5px] font-semibold text-ink shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
          >
            Specs
          </button>
          {p.in_stock && (
            <a
              href={waLink(productMessage(p))}
              target="_blank"
              rel="noopener"
              aria-label={`Buy ${p.name} on WhatsApp`}
              className={cn(buttonVariants({ variant: "whatsapp", size: "sm" }), "h-9 flex-1 rounded-md px-3 text-[12.5px] font-semibold shadow-sm")}
            >
              <WhatsAppIcon className="h-3.5 w-3.5" /> Buy
            </a>
          )}
        </div>
      </div>

      <HeartButton id={p.id} name={p.name} className="absolute right-2.5 top-2.5 z-10" />

      {/* Clean merchandising typography */}
      <div className="pointer-events-none relative flex flex-1 flex-col pt-3">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-muted">{categoryLabel(p.category)}</p>
        <h3 className="mt-1 line-clamp-2 text-[15px] font-medium leading-snug tracking-tight text-ink">{p.name}</h3>
        {p.specs && <p className="mt-0.5 line-clamp-1 text-[12.5px] text-muted">{p.specs}</p>}
        <div className="mt-1.5">
          <Price
            value={p.price}
            className={cn("font-semibold tracking-tight text-ink", p.price == null ? "text-[13px] font-medium text-muted" : "text-[16px]")}
          />
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="aspect-[4/5] animate-pulse rounded-lg bg-surface" />
      <div className="space-y-2 pt-3">
        <div className="h-3 w-16 animate-pulse rounded bg-surface" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-surface" />
        <div className="h-4 w-20 animate-pulse rounded bg-surface" />
      </div>
    </div>
  );
}
