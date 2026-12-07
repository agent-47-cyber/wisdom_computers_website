"use client";
import { useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { Check, GraduationCap, Wrench } from "lucide-react";
import { SITE, waLink } from "@/lib/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const COURSE_TRACKS = [
  { id: "Govt Exam Prep", courses: "RS-CIT · Hindi & English Typing", sub: "LDC, Patwari, SSC, court & Rajasthan govt jobs" },
  { id: "Accounts & Billing", courses: "Tally Prime with GST · Advanced Excel", sub: "Shop billing, GST returns, office accounts" },
  { id: "Office & Basics", courses: "DCA · Advanced MS Office", sub: "Students, beginners & back-office jobs" },
  { id: "Coding & Design", courses: "C / C++ Programming · AutoCAD", sub: "College students, diploma & drafting work" },
] as const;

const BATCH_SLOTS = ["Morning", "Afternoon", "Evening", "Crash Course"] as const;

const SERVICE_TYPES = [
  {
    id: "Laptop / PC Repair",
    options: ["Slow / Hanging", "Broken Screen", "Battery / Charging", "Keyboard / Hinge", "Windows / Software", "Onsite Visit"],
  },
  {
    id: "Sales & Accessories",
    options: ["Refurbished Laptop", "New Laptop / Desktop", "Custom PC Assembly", "Keyboard / Mouse / Charger", "Monitor / SSD / RAM"],
  },
  {
    id: "Printing & Forms",
    options: ["Color / B&W Print", "Toner Refill", "Govt / Exam Form", "Hindi / English Typing"],
  },
] as const;

export default function WorkshopTools() {
  const [mode, setMode] = useState<"course" | "counter">("course");

  // Course finder state
  const [trackId, setTrackId] = useState<(typeof COURSE_TRACKS)[number]["id"]>("Govt Exam Prep");
  const [slot, setSlot] = useState<(typeof BATCH_SLOTS)[number]>("Morning");
  const activeTrack = COURSE_TRACKS.find((t) => t.id === trackId)!;

  // Counter service state
  const [serviceId, setServiceId] = useState<(typeof SERVICE_TYPES)[number]["id"]>("Laptop / PC Repair");
  const activeService = SERVICE_TYPES.find((s) => s.id === serviceId)!;
  const [picked, setPicked] = useState<string[]>(["Slow / Hanging"]);

  function switchService(id: (typeof SERVICE_TYPES)[number]["id"]) {
    setServiceId(id);
    const next = SERVICE_TYPES.find((s) => s.id === id)!;
    setPicked([next.options[0]]);
  }

  function togglePick(item: string) {
    setPicked((prev) => (prev.includes(item) ? (prev.length > 1 ? prev.filter((x) => x !== item) : prev) : [...prev, item]));
  }

  const courseMessage = `Hi ${SITE.name}, I want to enquire about computer classes.\n• Track: ${activeTrack.id} (${activeTrack.courses})\n• Preferred batch: ${slot}\nPlease share the fee and next batch start date.`;

  const counterMessage = `Hi ${SITE.name}, I need help with ${serviceId}.\n• Requirement: ${picked.join(", ")}\nPlease share details / estimate.`;

  return (
    <section id="workshop-tools" className="wrap scroll-mt-24 pb-5">
      <div className="overflow-hidden rounded-xl border border-line bg-white">
        <div className="flex flex-col gap-4 bg-brand px-5 py-4 text-white sm:flex-row sm:items-center sm:justify-between md:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/90">Quick Counter Desk</p>
            <h2 className="mt-0.5 text-[20px] font-bold leading-tight tracking-tight text-white md:text-[24px]">
              Find a course batch or message the counter in 10 seconds.
            </h2>
          </div>

          <LayoutGroup id="workshop-mode">
            <div className="inline-flex w-fit shrink-0 rounded-lg bg-black/15 p-1 backdrop-blur-xs" role="tablist" aria-label="Quick desk tool">
              {[
                { id: "course" as const, label: "Course & Batch Finder", Icon: GraduationCap },
                { id: "counter" as const, label: "Repair · Sales · Forms", Icon: Wrench },
              ].map(({ id, label, Icon }) => (
                <button
                  key={id}
                  role="tab"
                  aria-selected={mode === id}
                  onClick={() => setMode(id)}
                  className={cn(
                    "relative inline-flex h-9 items-center gap-2 rounded-md px-3.5 text-[13px] font-semibold transition-colors",
                    mode === id ? "text-ink" : "text-white/90 hover:text-white"
                  )}
                >
                  {mode === id && (
                    <motion.span
                      layoutId="ws-pill"
                      className="absolute inset-0 rounded-md bg-white shadow-xs"
                      transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                    />
                  )}
                  <Icon className="relative h-4 w-4" />
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <div className="grid gap-6 p-5 md:p-6 lg:grid-cols-[1.25fr_0.95fr]">
        {/* Left interactive controls */}
        {mode === "course" ? (
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-muted">1. What are you preparing for?</p>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {COURSE_TRACKS.map((t) => {
                  const on = trackId === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTrackId(t.id)}
                      aria-pressed={on}
                      className={cn(
                        "flex flex-col rounded-xl border p-4 text-left transition-[background-color,border-color,transform] duration-150 active:scale-[0.98]",
                        on
                          ? "border-ink bg-ink text-white"
                          : "border-line bg-surface/70 text-ink hover:border-ink/25 hover:bg-surface"
                      )}
                    >
                      <span className="flex items-center justify-between text-[15.5px] font-medium">
                        {t.id}
                        {on && <Check className="h-4 w-4 text-brand" />}
                      </span>
                      <span className={cn("mt-1 text-[12.5px] font-medium", on ? "text-brand" : "text-accent")}>{t.courses}</span>
                      <span className={cn("mt-0.5 text-[12.5px]", on ? "text-white/65" : "text-muted")}>{t.sub}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-muted">2. Preferred batch timing</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BATCH_SLOTS.map((s) => {
                  const on = slot === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSlot(s)}
                      aria-pressed={on}
                      className={cn(
                        "h-10 rounded-xl border px-4 text-[13.5px] font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.97]",
                        on ? "border-brand bg-brand text-ink" : "border-line bg-card text-ink hover:border-ink/25 hover:bg-surface"
                      )}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-muted">1. Choose service</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {SERVICE_TYPES.map((s) => {
                  const on = serviceId === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => switchService(s.id)}
                      aria-pressed={on}
                      className={cn(
                        "h-11 rounded-xl border px-3 text-[13.5px] font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.97]",
                        on ? "border-ink bg-ink text-white" : "border-line bg-surface/70 text-ink hover:border-ink/25 hover:bg-surface"
                      )}
                    >
                      {s.id}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-muted">2. Tap what you need (pick one or more)</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeService.options.map((item) => {
                  const on = picked.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => togglePick(item)}
                      aria-pressed={on}
                      className={cn(
                        "inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-[13.5px] font-medium transition-[background-color,border-color,transform] duration-150 active:scale-[0.97]",
                        on ? "border-brand bg-brand text-ink" : "border-line bg-card text-ink hover:border-ink/25 hover:bg-surface"
                      )}
                    >
                      {on && <Check className="h-3.5 w-3.5" />}
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="rounded-xl border border-line bg-surface p-4 text-[13.5px] leading-relaxed text-muted">
              Walk in at <strong className="font-medium text-ink">{SITE.street}</strong> ({SITE.hours}) — in-store pickup, onsite service &amp; delivery available. UPI / Google Pay, Debit Card &amp; NFC accepted.
            </p>
          </div>
        )}

        {/* Right: Obsidian Workshop Counter Slip */}
        <div className="flex flex-col justify-between rounded-2xl border border-ink bg-ink p-6 text-white">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand">
                Wisdom Counter Slip · {mode === "course" ? "Classes" : "Desk"}
              </span>
              <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/80">
                WhatsApp Ready
              </span>
            </div>

            <div className="ticket-rule my-4" aria-hidden="true" />

            <div className="space-y-3">
              {mode === "course" ? (
                <>
                  <Row label="Track" value={activeTrack.id} />
                  <Row label="Courses" value={activeTrack.courses} accent />
                  <Row label="Batch" value={slot} />
                </>
              ) : (
                <>
                  <Row label="Desk" value={serviceId} />
                  <Row label="Need" value={picked.join(" · ")} accent />
                  <Row label="Center" value="Kumbha Marg, Pratap Nagar" />
                </>
              )}
            </div>

            <div className="mt-4 rounded-xl bg-white/[0.05] p-3 ring-1 ring-white/10">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/50">Message preview</p>
              <p className="mt-1 line-clamp-2 font-mono text-[11.5px] leading-relaxed text-white/80">
                {mode === "course" ? courseMessage : counterMessage}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5">
            <a
              href={waLink(mode === "course" ? courseMessage : counterMessage)}
              target="_blank"
              rel="noopener"
              className={cn(buttonVariants({ variant: "whatsapp", size: "lg" }), "w-full rounded-lg")}
            >
              <WhatsAppIcon className="h-5 w-5" />
              {mode === "course" ? "Ask fee & batch on WhatsApp" : "Send to counter on WhatsApp"}
            </a>
            <p className="text-center font-mono text-[11.5px] text-white/60">
              {SITE.whatsappDisplay} · Call {SITE.phone}
            </p>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value, accent = false }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-2.5 last:border-0 last:pb-0">
      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/50">{label}</span>
      <span className={cn("text-right text-[14px] font-medium", accent ? "text-brand" : "text-white")}>{value}</span>
    </div>
  );
}
