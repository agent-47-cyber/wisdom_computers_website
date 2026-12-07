import Link from "next/link";
import { SITE, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { buttonVariants } from "@/components/ui/button";
import { InstallButton } from "@/components/pwa/InstallPrompt";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-8">
      {/* Top White Marketplace WhatsApp Strip */}
      <div className="wrap pb-6">
        <div className="flex flex-col gap-5 rounded-xl border border-line bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
          <div>
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-brand">
              Direct Counter
            </p>
            <p className="mt-1.5 max-w-xl text-[24px] font-bold leading-[1.15] tracking-tight text-ink md:text-[32px]">
              Price, stock or next batch? <span className="text-brand">Ask on WhatsApp.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={waLink(`Hi ${SITE.name}, I have a question.`)}
              target="_blank"
              rel="noopener"
              className={buttonVariants({ variant: "whatsapp", size: "lg" }) + " rounded-lg px-5 font-semibold"}
            >
              <WhatsAppIcon className="h-5 w-5" /> Chat now <ArrowRight className="h-4 w-4" />
            </a>
            <InstallButton
              appName="Wisdom Computers"
              label="Add to phone"
              size="lg"
              className="rounded-lg border-line bg-surface text-ink hover:bg-white"
            />
          </div>
        </div>
      </div>

      {/* #111827 4-column Marketplace Directory */}
      <div className="bg-ink text-white">
        <div className="wrap py-12">
          <div className="grid gap-10 pb-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <p className="text-[18px] font-bold tracking-tight text-white">{SITE.name}</p>
              <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-white/65">
                {SITE.tagline}: refurbished and new computers, repairs, printing and computer classes in Pratap Nagar, Jaipur.
              </p>
            </div>
            <div>
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
                Shop
              </p>
              <ul className="space-y-2.5 text-[13.5px] text-white/75">
                <li><Link className="transition-colors hover:text-white" href="/products/?c=laptop">Laptops</Link></li>
                <li><Link className="transition-colors hover:text-white" href="/products/?c=desktop">Desktops and custom PCs</Link></li>
                <li><Link className="transition-colors hover:text-white" href="/products/?c=monitor">Monitors</Link></li>
                <li><Link className="transition-colors hover:text-white" href="/products/?c=other">Accessories</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
                Services
              </p>
              <ul className="space-y-2.5 text-[13.5px] text-white/75">
                <li><Link className="transition-colors hover:text-white" href="/courses/">Computer courses</Link></li>
                <li><Link className="transition-colors hover:text-white" href="/#services">Repairs</Link></li>
                <li><Link className="transition-colors hover:text-white" href="/#services">Printing and online forms</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white/50">
                Visit
              </p>
              <address className="space-y-1.5 text-[13.5px] not-italic text-white/75">
                <p>{SITE.street}</p>
                <p>{SITE.area}</p>
                <p className="pt-2 text-white/90">{SITE.hours}</p>
                <p>
                  Call{" "}
                  <a className="text-white underline-offset-4 hover:underline" href={SITE.phoneHref}>
                    {SITE.phone}
                  </a>
                </p>
                <p>
                  WhatsApp{" "}
                  <a
                    className="text-white underline-offset-4 hover:underline"
                    href={waLink(`Hi ${SITE.name}, I have a question.`)}
                    target="_blank"
                    rel="noopener"
                  >
                    {SITE.whatsappDisplay}
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-white/12 pt-6 text-[12.5px] text-white/55 sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} {SITE.name}, {SITE.city}</p>
            <Link href="/admin/" className="transition-colors hover:text-white">Staff login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
