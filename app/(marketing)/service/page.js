import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Gauge,
  MessageCircle,
  Phone,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";
import ActionForm from "@/components/forms/FormStatus";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import PageHero from "@/components/ui/PageHero";
import PageSection from "@/components/ui/PageSection";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { submitServiceRequest } from "@/app/actions/publicForms";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Service & AMC — Air Compressor Maintenance Ahmedabad",
  description:
    "Airmake AMC plans, genuine spare parts, and breakdown service for industrial air compressors in Ahmedabad and Gujarat.",
  alternates: { canonical: "/service" },
};

const amcPlans = [
  {
    name: "Essential AMC",
    subtitle: "Baseline reliability",
    description: "Scheduled inspections, filter checks, and priority phone support for steady-duty units.",
    points: ["Periodic health checks", "Air & oil filter inspection", "Priority phone diagnostics"],
    icon: ShieldCheck,
    featured: false,
  },
  {
    name: "Performance AMC",
    subtitle: "Most Popular",
    description: "Preventive maintenance visits, lubricant guidance, and uptime focus for daily production.",
    points: ["Scheduled preventive visits", "Genuine lubricant & kit plan", "Dew-point & pressure audit"],
    icon: Gauge,
    featured: true,
  },
  {
    name: "Critical AMC",
    subtitle: "24/7 plant focus",
    description: "Faster breakdown SLA orientation for continuous-duty plants and critical process lines.",
    points: ["Priority field dispatch", "Emergency breakdown response", "Dedicated service records"],
    icon: Zap,
    featured: false,
  },
];

export default function ServicePage() {
  const primaryPhone = siteConfig.contact.phones[0];

  return (
    <div>
      <PageHero size="lg">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-silver">
            <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_8px_#ef4444]" />
            Service &amp; AMC · Ahmedabad &amp; Gujarat
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl">
            Maintenance &amp; breakdown
            <span className="mt-1 block bg-gradient-to-r from-white via-silver to-silver/70 bg-clip-text text-transparent">
              support for uptime.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver md:text-lg">
            Annual Maintenance Contracts, genuine spares, and rapid field response for Airmake
            compressor installations across Gujarat.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {primaryPhone ? (
              <a
                href={primaryPhone.href}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-crimson/50 hover:bg-white/10"
              >
                <Phone className="h-3.5 w-3.5 text-crimson" />
                Helpline: {primaryPhone.label}
              </a>
            ) : null}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-crimson/40 bg-crimson/15 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-crimson"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Support
            </a>
          </div>
        </div>
      </PageHero>

      <PageSection padding="xl">
        <SectionHeading
          eyebrow="AMC Plans"
          title="Structured maintenance for every duty cycle"
          description="Choose an Annual Maintenance Contract tailored to your operating hours and plant criticality."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {amcPlans.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <Reveal key={plan.name} delay={i * 0.05}>
                <div
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
                    plan.featured
                      ? "border-crimson/50 bg-carbon text-white shadow-2xl"
                      : "border-slate-200 bg-white text-ink hover:border-crimson/40"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          plan.featured
                            ? "bg-crimson text-white"
                            : "bg-slate-100 text-ink"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                          plan.featured
                            ? "bg-crimson/20 text-crimson border border-crimson/40"
                            : "bg-slate-100 text-muted"
                        }`}
                      >
                        {plan.subtitle}
                      </span>
                    </div>

                    <h3
                      className={`mt-5 font-display text-xl font-semibold ${
                        plan.featured ? "text-white" : "text-ink"
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        plan.featured ? "text-silver/85" : "text-muted"
                      }`}
                    >
                      {plan.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-current/10 pt-4 text-xs">
                      {plan.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-crimson" />
                          <span className={plan.featured ? "text-silver" : "text-ink/85"}>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#service-request"
                    className={`mt-6 inline-flex items-center gap-1.5 text-xs font-semibold transition ${
                      plan.featured
                        ? "text-crimson hover:text-white"
                        : "text-crimson hover:text-crimson-deep"
                    }`}
                  >
                    Inquire about {plan.name}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-carbon text-crimson">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-semibold text-ink">
                Looking for replacement filters, separators, or compressor oil?
              </p>
              <p className="text-xs text-muted">
                Keep warranty and airend life intact with OEM-grade consumables.
              </p>
            </div>
          </div>
          <Link
            href="/products/category/spare-parts-lubricants"
            className="inline-flex items-center gap-1.5 rounded-xl bg-carbon px-4 py-2 text-xs font-semibold text-white transition hover:bg-crimson"
          >
            Browse Genuine Spares
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </PageSection>

      <PageSection id="service-request" tone="muted" padding="xl" className="section-surface-dots">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-carbon p-6 text-white shadow-2xl md:p-8">
              <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-crimson/30 bg-crimson/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                  <Wrench className="h-3.5 w-3.5" />
                  Field Service Desk
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  Fast breakdown &amp; AMC dispatch
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-silver/85">
                  Share your compressor model and symptom so our Ahmedabad service engineer can
                  diagnose or schedule a site visit quickly.
                </p>

                <div className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs">
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-crimson">
                    Keep Ready for Faster Dispatch
                  </p>
                  {[
                    "Compressor model & HP rating",
                    "Serial number & running hours",
                    "Fault code, temperature, or pressure drop",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-silver">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-crimson" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-xs">
                  {siteConfig.contact.phones.map((p) => (
                    <a
                      key={p.href}
                      href={p.href}
                      className="flex items-center gap-2.5 font-semibold text-white transition hover:text-crimson"
                    >
                      <Phone className="h-4 w-4 text-crimson" />
                      {p.label}
                    </a>
                  ))}
                  <p className="flex items-center gap-2.5 text-silver/75">
                    <Clock className="h-4 w-4 text-crimson" />
                    {siteConfig.contact.workingHours}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
              <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
              <div className="border-b border-slate-100 px-6 py-5 md:px-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
                  Service Ticket
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                  Service / breakdown request
                </h3>
              </div>

              <ActionForm
                action={submitServiceRequest}
                submitLabel="Submit Service Request"
                className="space-y-4 p-6 md:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Your name" required>
                    <Input name="customer_name" required placeholder="Your name" />
                  </Field>
                  <Field label="Company">
                    <Input name="company_name" placeholder="Company" />
                  </Field>
                  <Field label="Email" required>
                    <Input name="email" type="email" required placeholder="Email" />
                  </Field>
                  <Field label="Phone">
                    <Input name="phone" placeholder="Phone" />
                  </Field>
                  <Field label="Compressor model">
                    <Input name="compressor_model" placeholder="e.g. AM-Screw VSD 30" />
                  </Field>
                  <Field label="Serial number">
                    <Input name="serial_number" placeholder="Serial number" />
                  </Field>
                </div>
                <Field label="Service type">
                  <Select name="service_type">
                    <option>Breakdown</option>
                    <option>AMC Inquiry</option>
                    <option>Spare Parts</option>
                    <option>Installation</option>
                  </Select>
                </Field>
                <Field label="Issue description">
                  <Textarea
                    name="issue_description"
                    rows={4}
                    placeholder="Describe the issue, alarm code, or AMC requirement..."
                  />
                </Field>
              </ActionForm>
            </div>
          </Reveal>
        </div>
      </PageSection>
    </div>
  );
}
