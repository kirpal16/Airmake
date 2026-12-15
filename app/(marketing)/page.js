import Link from "next/link";
import {
  ArrowRight,
  Cog,
  Droplets,
  Gauge,
  MessageSquare,
  Phone,
  Quote,
  ShieldCheck,
  Star,
  Wind,
  Wrench,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import HeroSection from "@/components/home/HeroSection";
import IndustryShowcase from "@/components/home/IndustryShowcase";
import CtaBanner from "@/components/home/CtaBanner";
import SizingCalculator from "@/components/home/SizingCalculator";
import FaqAccordion from "@/components/home/FaqAccordion";
import FeaturedProductSlider from "@/components/home/FeaturedProductSlider";
import HighlightCarousel from "@/components/home/HighlightCarousel";
import JsonLd from "@/components/seo/JsonLd";
import { getNavCategories } from "@/lib/categoryTree";
import { getActiveProducts } from "@/lib/products";
import { siteConfig } from "@/lib/siteConfig";
import { faqJsonLd } from "@/lib/seo";

export const revalidate = 3600;

const faqs = [
  {
    q: "Where is Airmake based?",
    a: `Airmake is based at ${siteConfig.contact.addressShort}. We manufacture and supply industrial air compressors across Ahmedabad, Gujarat, and India.`,
  },
  {
    q: "Do you supply screw air compressors in Ahmedabad?",
    a: "Yes. We supply rotary screw air compressors including fixed speed and VSD models for factories, CNC shops, and process plants in Ahmedabad and across Gujarat.",
  },
  {
    q: "What industries do you serve?",
    a: "Pharmaceuticals, automotive, food & beverage, textiles, CNC/manufacturing, mining, and oil & gas — with oil-free options for critical clean-air applications.",
  },
  {
    q: "Do you offer AMC and breakdown service?",
    a: "Yes. We provide Annual Maintenance Contracts, genuine spare parts, and breakdown response for Airmake compressor installations in Ahmedabad and nearby regions.",
  },
];

const metrics = [
  { value: String(siteConfig.foundedYear), label: "Founded in Ahmedabad" },
  { value: "ISO", label: "9001:2015 quality focus" },
  { value: "VSD", label: "Energy-saving screw range" },
  { value: "24/7", label: "AMC-oriented support" },
];

const testimonials = [
  {
    quote: "Stable plant air for our CNC cell — responsive local support from Airmake.",
    by: "Manufacturing Unit",
    location: "Vatva, Ahmedabad",
    equipment: "Rotary Screw System",
  },
  {
    quote: "VSD recommendation paid for itself in energy savings within months.",
    by: "Packaging Plant",
    location: "Sanand, Gujarat",
    equipment: "VSD Screw 30 HP",
  },
  {
    quote: "Oil-free package with dryer support for our clean process line.",
    by: "Pharma Utility",
    location: "Ahmedabad",
    equipment: "Oil-Free + Dryer",
  },
];

const categoryIcons = {
  "rotary-screw-compressors": Cog,
  "reciprocating-piston-compressors": Wind,
  "oil-free-compressors": ShieldCheck,
  "high-pressure-centrifugal": Gauge,
  "air-dryers-line-filters": Droplets,
  "spare-parts-lubricants": Wrench,
};

export default async function HomePage() {
  const [categories, products] = await Promise.all([
    getNavCategories(),
    getActiveProducts({ featuredOnly: true }),
  ]);
  const featured =
    products.length >= 2
      ? products
      : (await getActiveProducts()).slice(0, 6);

  const primaryPhone = siteConfig.contact.phones[0];

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />

      <HeroSection foundedYear={siteConfig.foundedYear} metrics={metrics} />

      <section className="section-surface-dots bg-slate-100 py-16 md:py-22">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading
            eyebrow="Product showcase"
            title="Featured compressors"
            description="Swipe through hero models — specs, categories, and quote CTAs without leaving the page."
          />
          <FeaturedProductSlider products={featured} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6 md:py-22">
        <SectionHeading
          eyebrow="Product categories"
          title="Every line, organized by hierarchy"
          description="Category and subcategory landings built for Ahmedabad, Gujarat, and India search intent."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => {
            const Icon = categoryIcons[cat.slug] || Cog;
            const subs = (cat.subcategories || []).slice(0, 3);
            return (
              <Reveal key={cat.slug} delay={i * 0.04}>
                <Link
                  href={`/products/category/${cat.slug}`}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-crimson/40 hover:shadow-xl"
                >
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

                    <h3 className="mt-5 font-display text-xl font-semibold text-ink transition group-hover:text-crimson">
                      {cat.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                      {cat.description}
                    </p>

                    {subs.length ? (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {subs.map((sub) => (
                          <span
                            key={sub.slug}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                          >
                            {sub.name}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-crimson">
                    View range
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-carbon py-16 text-white md:py-22">
        <div className="industrial-grid pointer-events-none absolute inset-0 opacity-25" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading
            light
            eyebrow="Why plants choose Airmake"
            title="Five things you’ll notice on site"
            description="Energy, air quality, uptime, treatment, and service — the daily realities of compressed air."
          />
          <HighlightCarousel />
        </div>
      </section>

      <section id="sizing-calculator" className="section-surface-dots bg-slate-100 py-16 md:py-22">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading
            eyebrow="Sizing calculator"
            title="Estimate the right machine for your duty"
            description="CFM / m³/min, pressure, and duty cycle — instant guidance, then a one-click quote."
          />
          <SizingCalculator />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6 md:py-22">
        <SectionHeading
          eyebrow="Industries"
          title="Serving Gujarat’s manufacturing belt"
          description="Tailored compressed air packages engineered for sector-specific pressure, purity, and uptime demands."
        />
        <IndustryShowcase />
      </section>

      <section className="bg-slate-100 py-16 md:py-22">
        <div className="mx-auto max-w-7xl px-4 lg:px-6">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by industrial buyers"
            description="Feedback from plants and OEMs across Ahmedabad and Gujarat."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.location + i} delay={i * 0.05}>
                <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 text-crimson" aria-label="5 out of 5 stars">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} className="h-3.5 w-3.5 fill-crimson" />
                        ))}
                      </div>
                      <Quote className="h-5 w-5 text-slate-200" />
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-ink md:text-base">
                      “{t.quote}”
                    </p>
                  </div>

                  <footer className="mt-6 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-sm font-semibold text-ink">{t.by}</p>
                      <p className="text-xs text-muted">{t.location}</p>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                      {t.equipment}
                    </span>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-6 md:py-22">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="FAQ"
              title="Air compressor questions — Ahmedabad & Gujarat"
              description="Common questions on sizing, local support, oil-free compliance, and AMC coverage."
            />
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-crimson/10 text-crimson">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-ink">
                    Still have technical questions?
                  </p>
                  <p className="text-xs text-muted">Speak directly with our Ahmedabad sales team.</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button href="/contact" className="text-xs">
                  Contact Engineering
                </Button>
                {primaryPhone ? (
                  <Button href={primaryPhone.href} variant="secondary" className="text-xs">
                    <Phone className="h-3.5 w-3.5 text-crimson" />
                    {primaryPhone.label}
                  </Button>
                ) : null}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
