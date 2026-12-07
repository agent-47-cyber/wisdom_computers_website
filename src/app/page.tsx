import Link from "next/link";
import SiteShell from "@/components/layout/SiteShell";
import HeroBento from "@/components/home/HeroBento";
import WorkshopTools from "@/components/home/WorkshopTools";
import { BrandStrip, CategoryGrid, FeaturedProducts, HowItWorks, PromoBanners, SectionHead, Services, ValueStrip, Visit } from "@/components/home/sections";
import CourseExplorer from "@/components/shop/CourseExplorer";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  return (
    <SiteShell className="pb-0">
      <HeroBento />
      <ValueStrip />
      <CategoryGrid />
      <FeaturedProducts />
      <WorkshopTools />
      <PromoBanners />
      <BrandStrip />

      <section className="wrap py-16 md:py-20">
        {/* Editorial Shopify Training Feature Split */}
        <div className="mb-10 grid items-center gap-8 overflow-hidden rounded-xl border border-line bg-surface lg:grid-cols-12">
          <div className="aspect-[16/10] w-full overflow-hidden lg:col-span-5 lg:aspect-auto lg:h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/studio/banner-classes.jpg"
              alt="Computer training center workstation"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="p-6 md:p-10 lg:col-span-7">
            <SectionHead
              index="Training Center"
              title="Computer classes"
              sub="RS-CIT, Tally with GST, Hindi and English typing, Excel, MS Office, DCA and AutoCAD. Morning to evening batches."
              action={
                <Link href="/courses/" className={cn(buttonVariants({ variant: "outline" }), "hidden rounded-lg px-4 text-[13.5px] font-semibold sm:inline-flex")}>
                  All courses <ArrowRight className="h-4 w-4" />
                </Link>
              }
              className="mb-0"
            />
          </div>
        </div>

        <CourseExplorer limit={6} />
      </section>

      <HowItWorks />
      <Services />
      <Visit />
    </SiteShell>
  );
}
