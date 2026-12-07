"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useCatalog } from "@/lib/store";
import { COURSE_GROUPS, courseGroup, SITE, waLink, type CourseGroup } from "@/lib/site";
import CourseCard from "@/components/shop/CourseCard";
import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

const COURSE_FALLBACKS = [
  {
    name: "RS-CIT & Hindi/English Typing",
    desc: "Govt-recognized RS-CIT certification and daily typing speed practice for LDC, Patwari & court exams.",
    msg: `Hi ${SITE.name}, I want to enquire about RS-CIT and Typing batch timings & fees.`,
  },
  {
    name: "Tally Prime with GST",
    desc: "Practical billing, inventory, vouchers, and GST return filing on real business workflows.",
    msg: `Hi ${SITE.name}, I want to enquire about Tally Prime with GST batch timings & fees.`,
  },
  {
    name: "DCA, Advanced Excel & C/C++",
    desc: "Job-ready spreadsheets, MS Office, and programming fundamentals from morning to evening.",
    msg: `Hi ${SITE.name}, I want to enquire about DCA / Advanced Excel / C++ classes.`,
  },
] as const;

/** Course grid with animated group tabs. `limit` trims the list on the home page. */
export default function CourseExplorer({ limit }: { limit?: number }) {
  const { courses, error } = useCatalog();
  const [group, setGroup] = useState<CourseGroup>("all");
  const list = useMemo(
    () => (courses ?? []).filter((c) => group === "all" || courseGroup(c.name) === group).slice(0, limit),
    [courses, group, limit]
  );

  return (
    <>
      <LayoutGroup>
        <div
          className="no-scrollbar mb-6 flex gap-6 overflow-x-auto border-b border-line"
          role="tablist"
          aria-label="Course type"
        >
          {COURSE_GROUPS.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={group === g.id}
              onClick={() => setGroup(g.id)}
              className={cn(
                "relative shrink-0 pb-3 text-[13.5px] font-semibold transition-colors duration-150",
                group === g.id ? "text-ink" : "text-muted hover:text-ink"
              )}
            >
              <span className="relative">{g.label}</span>
              {group === g.id && (
                <motion.span
                  layoutId="course-pill"
                  className="absolute inset-x-0 bottom-0 h-[2.5px] bg-brand"
                  transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                />
              )}
            </button>
          ))}
        </div>
      </LayoutGroup>

      {!courses && !error && (
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-72 animate-pulse rounded-xl border border-line bg-surface" aria-hidden="true" />
          ))}
        </div>
      )}

      {courses && list.length > 0 && (
        <motion.div layout className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((c, i) => (
              <motion.div
                key={c.id}
                id={c.id}
                layout
                className="scroll-mt-24"
                initial={{ opacity: 0, scale: 0.97, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.97, filter: "blur(4px)", transition: { duration: 0.15 } }}
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              >
                <CourseCard c={c} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {(error || (courses && list.length === 0)) && (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {COURSE_FALLBACKS.map((c) => (
            <a
              key={c.name}
              href={waLink(c.msg)}
              target="_blank"
              rel="noopener"
              className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-5 transition-all hover:border-wa/50 hover:bg-white hover:shadow-xs"
            >
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-brand">
                  Morning – Evening Batches
                </span>
                <h3 className="mt-2 text-[17px] font-bold text-ink">{c.name}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{c.desc}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-wa-ink">
                <WhatsAppIcon className="h-3.5 w-3.5" /> Ask fee &amp; batch on WhatsApp ↗
              </span>
            </a>
          ))}
        </div>
      )}
    </>
  );
}
