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
      className={cn(
        "group relative flex flex-col rounded-xl border border-line bg-white p-3 transition-all duration-200 hover:border-ink/25 hover:shadow-[0_10px_24px_-14px_rgb(17_24_39/.16)]",
        selected && "ring-2 ring-brand",
        !p.in_stock && "opacity-70"
      )}
    >
      {/* Full-card quick view trigger */}
      <button onClick={() => open(p.id)} className="absolute inset-0 z-0 rounded-xl" aria-label={`View ${p.name}`} />

      {/* Crisp #F7F8FA marketplace image well */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface">
        <ProductArt
          src={p.images[0]}
          category={p.category}
          className="h-full w-full !rounded-none [&_img]:transition-transform [&_img]:duration-300 group-hover:[&_img]:scale-[1.04]"
        />

        <div className="pointer-events-none absolute left-2 top-2 flex gap-1.5">
          {p.in_stock ? (
            p.condition && (
              <span className="rounded-md border border-line bg-white/95 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-ink backdrop-blur-sm">
                {p.condition}
              </span>
            )
          ) : (
            <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-white">
              Sold
            </span>
          )}
        </div>
      </div>

      <HeartButton id={p.id} name={p.name} className="absolute right-4.5 top-4.5 z-10" />

      {/* Marketplace merchandising details */}
      <div className="pointer-events-none relative flex flex-1 flex-col pt-3">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-muted">
          {categoryLabel(p.category)}
        </p>
        <h3 className="mt-1 line-clamp-2 text-[14.5px] font-semibold leading-snug tracking-tight text-ink">
          {p.name}
        </h3>
        {p.specs && <p className="mt-0.5 line-clamp-1 text-[12px] text-muted">{p.specs}</p>}

        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between gap-2">
            <Price
              value={p.price}
              className={cn(
                "font-bold tracking-tight tabular-nums text-ink",
                p.price == null ? "text-[12.5px] font-medium text-muted" : "text-[16.5px]"
              )}
            />
            <span
              className={cn(
                "inline-flex items-center gap-1 text-[11px] font-semibold",
                p.in_stock ? "text-wa-ink" : "text-muted"
              )}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", p.in_stock ? "bg-wa" : "bg-muted")} />
              {p.in_stock ? "In stock" : "Sold"}
            </span>
          </div>

          <div className="pointer-events-auto relative z-10 mt-2.5 flex gap-1.5">
            <button
              type="button"
              onClick={() => open(p.id)}
              className="h-8.5 flex-1 rounded-lg border border-line bg-surface px-2.5 text-[12px] font-semibold text-ink transition-colors hover:border-ink/25 hover:bg-white"
            >
              Specs
            </button>
            {p.in_stock && (
              <a
                href={waLink(productMessage(p))}
                target="_blank"
                rel="noopener"
                aria-label={`Buy ${p.name} on WhatsApp`}
                className={cn(
                  buttonVariants({ variant: "whatsapp", size: "sm" }),
                  "h-8.5 flex-1 rounded-lg px-2.5 text-[12px] font-semibold"
                )}
              >
                <WhatsAppIcon className="h-3.5 w-3.5" /> Buy
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden="true" className="rounded-xl border border-line bg-white p-3">
      <div className="aspect-[4/3] animate-pulse rounded-lg bg-surface" />
      <div className="space-y-2 pt-3">
        <div className="h-3 w-16 animate-pulse rounded bg-surface" />
        <div className="h-4 w-3/4 animate-pulse rounded bg-surface" />
        <div className="h-4 w-20 animate-pulse rounded bg-surface" />
      </div>
    </div>
  );
}
