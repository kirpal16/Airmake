import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Cog,
  Cpu,
  MapPin,
  ShieldCheck,
  Truck,
  Wrench,
} from "lucide-react";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import PageSection from "@/components/ui/PageSection";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import CtaBanner from "@/components/home/CtaBanner";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "About Us — Air Compressor Manufacturer Ahmedabad",
  description:
    "Airmake was founded in 2023 in Naroda, Ahmedabad. Learn our story, milestones, quality standards, and industrial reach across Gujarat and India.",
  alternates: { canonical: "/about" },
};

const pillars = [
  {
    title: "Manufacturing discipline",
    description:
      "Assembly, testing, and documentation aligned to ISO-minded quality processes for consistent plant reliability.",
    icon: Cog,
  },
  {
    title: "R&D & application support",
    description:
      "Sizing guidance for CFM, pressure, and duty cycle — including VSD energy-saving strategies for variable loads.",
    icon: Cpu,
  },
  {
    title: "Service-ready network",
    description:
      "Structured AMC, preventive maintenance, genuine spares, and dealer support across Gujarat industrial hubs.",
    icon: Wrench,
  },
];

const standardDetails = {
  "ISO 9001:2015": {
    icon: Award,
    summary: "Quality management focus across assembly, inspection, and customer support.",
  },
  "CE Compliant": {
    icon: CheckCircle2,
    summary: "Safety-minded industrial design built for demanding factory environments.",
  },
  "ISO 8573-1 Air Quality Focus": {
    icon: ShieldCheck,
    summary: "Clean, dry compressed air options for pharma, food, and precision manufacturing.",
  },
};

const footprint = [
  {
    title: "Ahmedabad HQ",
    detail: "Naroda–Dehgam Road operations, assembly & application engineering support.",
    badge: "Head Office",
    icon: MapPin,
  },
  {
    title: "Gujarat Reach",
    detail: "Authorized dealers and field service across Vatva, Sanand, Vadodara, Rajkot & Surat.",
    badge: "Statewide Network",
    icon: Building2,
  },
  {
    title: "India Delivery",
    detail: "Compressors, dryers, line filters, and genuine spares dispatched nationwide.",
    badge: "Pan-India Supply",
    icon: Truck,
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero size="lg">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-silver">
              <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_8px_#ef4444]" />
              About Airmake · Founded {siteConfig.foundedYear} in Ahmedabad
            </div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl">
              Precision compressed air.
              <span className="mt-1 block bg-gradient-to-r from-white via-silver to-silver/70 bg-clip-text text-transparent">
                Engineered for India.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-silver md:text-lg">
              From our head office at {siteConfig.contact.addressShort}, we engineer screw, piston,
              oil-free, and high-pressure solutions with dryers, filters, and genuine spares.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button href="/products" className="group px-6 py-3">
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button href="/contact?type=quote" variant="ghost" className="px-6 py-3">
                Talk to Engineering
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-dark relative overflow-hidden rounded-3xl p-6 shadow-2xl md:p-7">
              <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-crimson/15 blur-3xl" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-crimson">
                At a Glance
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold text-white">
                Built on uptime &amp; local support
              </h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  ["Founded", `${siteConfig.foundedYear} · Ahmedabad`],
                  ["Core Range", "Screw, Piston & Oil-Free"],
                  ["Quality Focus", "ISO 9001:2015 & CE"],
                  ["Coverage", "Gujarat & Pan-India"],
                ].map(([label, val]) => (
                  <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-silver/70">
                      {label}
                    </p>
                    <p className="mt-1 font-display text-sm font-semibold text-white">{val}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </PageHero>

      <PageSection padding="xl">
        <SectionHeading
          eyebrow="Company story"
          title="Industrial focus from Naroda–Dehgam Road"
          description="Airmake started in 2023 to deliver high-uptime air compressor packages with local application engineering for Gujarat’s manufacturing hubs and pan-India customers."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 0.05}>
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-crimson/40 hover:shadow-xl">
                  <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-crimson transition-transform duration-300 group-hover:scale-x-100" />
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-ink transition group-hover:bg-crimson group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-display text-xs font-semibold text-crimson">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </PageSection>

      <PageSection tone="muted" padding="xl" className="section-surface-dots">
        <SectionHeading
          eyebrow="Milestones"
          title="Our journey since 2023"
          description="Steady expansion in compressor engineering, dealer reach, and lifecycle service across Gujarat and India."
        />
        <ol className="relative space-y-6 border-l-2 border-crimson/30 pl-6 md:pl-8">
          {siteConfig.milestones.map((m, i) => (
            <Reveal key={`${m.year}-${m.title}`} delay={i * 0.05}>
              <li className="relative">
                <span className="absolute -left-[2.05rem] top-5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-crimson shadow-[0_0_12px_rgba(239,68,68,0.6)] md:-left-[2.55rem]" />
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-crimson/30 hover:shadow-md">
                  <span className="inline-block rounded-full bg-crimson/10 px-3 py-1 font-display text-xs font-semibold uppercase tracking-wider text-crimson">
                    {m.year}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{m.description}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </PageSection>

      <PageSection padding="xl">
        <SectionHeading
          eyebrow="Quality & Standards"
          title="Standards we design around"
          description="ISO 9001:2015 focus, CE-minded compliance, and ISO 8573-1 air quality awareness for oil-free applications."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {siteConfig.certifications.map((cert, i) => {
            const info = standardDetails[cert] || {
              icon: ShieldCheck,
              summary: "Engineered to industrial quality and safety benchmarks.",
            };
            const Icon = info.icon;
            return (
              <Reveal key={cert} delay={i * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-crimson/40 hover:shadow-lg">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-crimson/10 text-crimson">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-ink">{cert}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{info.summary}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </PageSection>

      <PageSection tone="carbon" padding="xl" className="relative overflow-hidden">
        <div className="industrial-grid pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative">
          <SectionHeading
            light
            eyebrow="Regional Footprint"
            title="Built in Ahmedabad. Supporting plants nationwide."
            description="Local engineering and rapid service across Gujarat, backed by pan-India equipment dispatch."
          />
          <div className="grid gap-5 md:grid-cols-3">
            {footprint.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 0.05}>
                  <div className="glass-dark flex h-full flex-col justify-between rounded-2xl p-6 transition hover:border-crimson/40">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-crimson">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-silver">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-silver/85">{item.detail}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </PageSection>

      <CtaBanner />
    </div>
  );
}
