import Link from "next/link";
import { SITE, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { buttonVariants } from "@/components/ui/button";
import { InstallButton } from "@/components/pwa/InstallPrompt";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink text-white">
      <div className="wrap py-14">
        {/* Top Shopify Plus CTA Band */}
        <div className="flex flex-col gap-6 border-b border-white/12 pb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Direct Counter</p>
            <p className="mt-2 max-w-xl text-[30px] font-semibold leading-[1.06] tracking-tight md:text-[42px]">
              Price, stock or next batch? <span className="text-brand">Ask on WhatsApp.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={waLink(`Hi ${SITE.name}, I have a question.`)}
              target="_blank"
              rel="noopener"
              className={buttonVariants({ variant: "brand", size: "lg" }) + " rounded-lg px-5 font-semibold"}
            >
              <WhatsAppIcon className="h-5 w-5" /> Chat now <ArrowRight className="h-4 w-4" />
            </a>
            <InstallButton
              appName="Wisdom Computers"
              label="Add to phone"
              size="lg"
              className="rounded-lg border-white/20 bg-white/10 text-white hover:bg-white/15"
            />
          </div>
        </div>

        {/* 4-column Shopify directory */}
        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="text-[18px] font-semibold tracking-tight text-white">{SITE.name}</p>
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-white/65">
              {SITE.tagline}: refurbished and new computers, repairs, printing and computer classes in Pratap Nagar, Jaipur.
            </p>
          </div>
          <div>
            <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">Shop</p>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li><Link className="transition-colors hover:text-white" href="/products/?c=laptop">Laptops</Link></li>
              <li><Link className="transition-colors hover:text-white" href="/products/?c=desktop">Desktops and custom PCs</Link></li>
              <li><Link className="transition-colors hover:text-white" href="/products/?c=monitor">Monitors</Link></li>
              <li><Link className="transition-colors hover:text-white" href="/products/?c=other">Accessories</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">Services</p>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li><Link className="transition-colors hover:text-white" href="/courses/">Computer courses</Link></li>
              <li><Link className="transition-colors hover:text-white" href="/#services">Repairs</Link></li>
              <li><Link className="transition-colors hover:text-white" href="/#services">Printing and online forms</Link></li>
            </ul>
          </div>
          <div>
            <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">Visit</p>
            <address className="space-y-1.5 text-[14px] not-italic text-white/75">
              <p>{SITE.street}</p>
              <p>{SITE.area}</p>
              <p className="pt-2 text-white/90">{SITE.hours}</p>
              <p>Call <a className="text-white underline-offset-4 hover:underline" href={SITE.phoneHref}>{SITE.phone}</a></p>
              <p>WhatsApp <a className="text-white underline-offset-4 hover:underline" href={waLink(`Hi ${SITE.name}, I have a question.`)} target="_blank" rel="noopener">{SITE.whatsappDisplay}</a></p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/12 pt-6 text-[13px] text-white/55 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {SITE.name}, {SITE.city}</p>
          <Link href="/admin/" className="transition-colors hover:text-white">Staff login</Link>
        </div>
      </div>
    </footer>
  );
}
