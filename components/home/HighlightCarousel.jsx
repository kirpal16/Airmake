"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Cpu, Droplets, ShieldCheck, Wrench, Zap } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const highlights = [
  {
    title: "VSD energy savings",
    metric: "Up to 35%",
    metricLabel: "Lower energy draw",
    body: "Match motor speed to real-time air demand and cut power waste on variable plant loads — built for Gujarat manufacturing lines.",
    points: ["IE3 / IE4 VSD motors", "Lower kWh per CFM", "Stable pressure band"],
    cta: { label: "Explore VSD Screw Range", href: "/products/category/rotary-screw-compressors/vsd-variable-speed" },
    icon: Zap,
  },
  {
    title: "Oil-free clean air",
    metric: "Class 0",
    metricLabel: "ISO 8573-1 focus",
    body: "Oil-free compressor packages for pharmaceuticals, food & beverage, and sensitive process lines requiring zero oil carryover.",
    points: ["Contamination-sensitive lines", "Scroll & screw options", "Local Ahmedabad support"],
    cta: { label: "Explore Oil-Free Models", href: "/products/category/oil-free-compressors" },
    icon: ShieldCheck,
  },
  {
    title: "High uptime packages",
    metric: "24/7",
    metricLabel: "Continuous duty build",
    body: "Heavy-duty rotary screw and piston platforms engineered for continuous factory operation with fast-access service doors.",
    points: ["Heavy-duty airends", "Compact footprints", "Service-ready layout"],
    cta: { label: "View Screw Compressors", href: "/products/category/rotary-screw-compressors" },
    icon: Cpu,
  },
  {
    title: "Dryers & filtration",
    metric: "3°C Dew Point",
    metricLabel: "Clean & dry air",
    body: "Complete your compressed-air room with refrigerated/desiccant dryers, precision line filters, and ASME-grade receivers.",
    points: ["Protect CNC & actuators", "Stable dew point", "Low pressure drop"],
    cta: { label: "Browse Dryers & Filters", href: "/products/category/air-dryers-line-filters" },
    icon: Droplets,
  },
  {
    title: "AMC & breakdown response",
    metric: "Fast",
    metricLabel: "Gujarat field support",
    body: "Structured Annual Maintenance Contracts, genuine lubricants, and rapid field response across Ahmedabad and Gujarat industrial belts.",
    points: ["Preventive scheduled visits", "Genuine spare parts", "Priority breakdown dispatch"],
    cta: { label: "Explore Service & AMC", href: "/service" },
    icon: Wrench,
  },
];

export default function HighlightCarousel() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const item = highlights[index];
  const ActiveIcon = item.icon;

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-carbon-soft/80 text-white shadow-2xl">
      <div className="grid lg:grid-cols-[310px_1fr]">
        <div className="border-b border-white/10 bg-carbon/60 lg:border-r lg:border-b-0">
          {highlights.map((h, i) => {
            const Icon = h.icon;
            const active = i === index;
            return (
              <button
                key={h.title}
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  "relative flex w-full items-center gap-3.5 border-b border-white/5 px-5 py-4.5 text-left transition last:border-b-0",
                  active ? "text-white" : "text-silver hover:bg-white/[0.04] hover:text-white"
                )}
              >
                {active && !reduce ? (
                  <motion.span
                    layoutId="highlight-active-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 border-l-2 border-crimson bg-white/[0.08]"
                  />
                ) : active ? (
                  <span className="absolute inset-0 border-l-2 border-crimson bg-white/[0.08]" />
                ) : null}

                <span
                  className={cn(
                    "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition",
                    active
                      ? "border-crimson/50 bg-crimson text-white"
                      : "border-white/10 bg-white/5 text-silver"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <div className="relative z-10 min-w-0">
                  <span className="block font-display text-[11px] font-semibold uppercase tracking-wider text-crimson">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="block truncate text-sm font-semibold">{h.title}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="relative flex flex-col justify-between p-6 md:p-10 lg:p-12">
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-crimson/10 blur-3xl" />

          <AnimatePresence mode="wait">
            <motion.div
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="relative"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
                  <ActiveIcon className="h-3.5 w-3.5" />
                  Pillar {String(index + 1).padStart(2, "0")} /{" "}
                  {String(highlights.length).padStart(2, "0")}
                </div>
                <div className="rounded-2xl border border-white/10 bg-carbon/80 px-4 py-2 text-right">
                  <p className="font-display text-lg font-semibold text-white">{item.metric}</p>
                  <p className="text-[10px] uppercase tracking-wider text-silver/80">
                    {item.metricLabel}
                  </p>
                </div>
              </div>

              <h3 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-4xl">
                {item.title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver">{item.body}</p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-3">
                {item.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-silver"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link
                  href={item.cta.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-crimson"
                >
                  {item.cta.label}
                  <ArrowRight className="h-4 w-4 text-crimson" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
