"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, Gauge, ShieldCheck, Wrench, Zap } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Button from "@/components/ui/Button";

const spotlightLines = [
  {
    tag: "Energy Saver",
    title: "Rotary Screw VSD",
    spec: "15 – 100 HP · IE3/IE4 Drive",
    href: "/products/category/rotary-screw-compressors/vsd-variable-speed",
    icon: Zap,
  },
  {
    tag: "Class 0 Focus",
    title: "Oil-Free Systems",
    spec: "Pharma, Food & Clean Process",
    href: "/products/category/oil-free-compressors",
    icon: ShieldCheck,
  },
  {
    tag: "Heavy Duty",
    title: "High-Pressure & Boosters",
    spec: "PET, Mining & Testing Lines",
    href: "/products/category/high-pressure-centrifugal",
    icon: Gauge,
  },
];

const metricIcons = [ShieldCheck, CheckCircle2, Zap, Wrench];

export default function HeroSection({ foundedYear, metrics = [] }) {
  const reduce = useReducedMotion();

  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section className="relative isolate overflow-hidden bg-carbon text-white">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=2000&q=80"
          alt="Industrial air compressor manufacturing"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/92 to-carbon/60" />
        <div className="hero-glow absolute inset-0" />
        <div className="industrial-grid absolute inset-0 opacity-35" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-16 lg:px-6 lg:pt-20 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-silver backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_10px_#ef4444]" />
              <span>Since {foundedYear} · Naroda, Ahmedabad · ISO 9001:2015</span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
            >
              Industrial air compressors.
              <span className="mt-1 block bg-gradient-to-r from-white via-silver to-silver/70 bg-clip-text text-transparent">
                Built for plant uptime.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-6 max-w-2xl text-base leading-relaxed text-silver md:text-lg"
            >
              Screw, piston, oil-free, and high-pressure systems with dryers, filters, and genuine
              spares — engineered from Ahmedabad for factories across India.
            </motion.p>

            <motion.div {...fadeUp(0.18)} className="mt-8 flex flex-wrap items-center gap-3.5">
              <Button href="/products" className="group px-6 py-3">
                Explore Compressors
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href="/contact?type=quote" variant="ghost" className="px-6 py-3 backdrop-blur-sm">
                Request a Quote
              </Button>
            </motion.div>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs font-medium text-silver/90"
            >
              {["Fixed & VSD Screw", "ISO 8573-1 Air Quality", "AMC & Breakdown Support"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-crimson" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div {...fadeUp(0.16)} className="lg:col-span-5">
            <div className="glass-dark relative overflow-hidden rounded-3xl p-6 shadow-2xl md:p-7">
              <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-crimson/15 blur-3xl" />

              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-crimson">
                    Quick Line Finder
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-white">
                    Select by plant duty
                  </h2>
                </div>
                <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-silver">
                  Gujarat & India
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {spotlightLines.map((line) => {
                  const Icon = line.icon;
                  return (
                    <Link
                      key={line.title}
                      href={line.href}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-crimson/50 hover:bg-white/[0.07]"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-carbon text-crimson transition group-hover:border-crimson/40 group-hover:bg-crimson group-hover:text-white">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-display text-sm font-semibold text-white group-hover:text-crimson">
                              {line.title}
                            </p>
                            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-medium text-silver">
                              {line.tag}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-silver/80">{line.spec}</p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-silver transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-crimson" />
                    </Link>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-crimson/25 bg-crimson/10 px-4 py-3 text-xs">
                <span className="text-silver">Not sure what CFM you need?</span>
                <a
                  href="#sizing-calculator"
                  className="inline-flex items-center gap-1 font-semibold text-white transition hover:text-crimson"
                >
                  Try Sizing Tool <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-carbon-soft/70 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, idx) => {
            const Icon = metricIcons[idx % metricIcons.length];
            return (
              <div
                key={m.label}
                className="group flex items-center justify-between bg-carbon px-6 py-5 transition hover:bg-carbon-soft"
              >
                <div>
                  <p className="font-display text-2xl font-semibold tracking-tight text-white md:text-3xl">
                    {m.value}
                  </p>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-silver">
                    {m.label}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-silver/70 transition group-hover:border-crimson/40 group-hover:text-crimson">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

