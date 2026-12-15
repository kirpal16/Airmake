import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Headphones,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import ActionForm from "@/components/forms/FormStatus";
import ContactFields from "@/components/ui/ContactFields";
import ContactNAP from "@/components/ui/ContactNAP";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import PageHero from "@/components/ui/PageHero";
import PageSection from "@/components/ui/PageSection";
import Reveal from "@/components/ui/Reveal";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { submitContact } from "@/app/actions/publicForms";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Contact Us — Air Compressor Quote Ahmedabad",
  description:
    "Contact Airmake in Naroda, Ahmedabad for sales quotes, technical support, and spare parts. Call 82000 08502 or email sales@airmake.in.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    title: "Sales & Sizing",
    detail: "New screw, piston & oil-free compressor quotations.",
    actionLabel: "sales@airmake.in",
    href: "mailto:sales@airmake.in",
    icon: Sparkles,
  },
  {
    title: "Service & AMC",
    detail: "Annual Maintenance Contracts & breakdown support.",
    actionLabel: "Explore Service & AMC",
    href: "/service",
    icon: Headphones,
  },
  {
    title: "Genuine Spares",
    detail: "Filters, separators, lubricants & preventive kits.",
    actionLabel: "info@airmake.in",
    href: "mailto:info@airmake.in",
    icon: Wrench,
  },
];

export default async function ContactPage({ searchParams }) {
  const sp = await searchParams;
  const type = sp?.type === "quote" ? "Sales / Product Quote" : sp?.type || "General Inquiry";
  const product = sp?.product || "";
  const primaryPhone = siteConfig.contact.phones[0];
  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=310+Sahitya+Icon+Naroda+Dehgam+Road+Ahmedabad+382330";

  return (
    <div>
      <PageHero size="lg">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-silver">
            <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_8px_#ef4444]" />
            Contact Airmake · Naroda, Ahmedabad
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl">
            Talk to our engineering
            <span className="mt-1 block bg-gradient-to-r from-white via-silver to-silver/70 bg-clip-text text-transparent">
              &amp; sales team.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver md:text-lg">
            Sales quotes, CFM sizing guidance, AMC inquiries, and genuine spare parts from our
            Naroda head office.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {primaryPhone ? (
              <a
                href={primaryPhone.href}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-crimson/50 hover:bg-white/10"
              >
                <Phone className="h-3.5 w-3.5 text-crimson" />
                {primaryPhone.label}
              </a>
            ) : null}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-crimson/40 bg-crimson/15 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-crimson"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp Quick Chat
            </a>
            <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs text-silver">
              <Clock className="h-3.5 w-3.5 text-crimson" />
              {siteConfig.contact.workingHours}
            </span>
          </div>
        </div>
      </PageHero>

      <PageSection padding="md" className="border-b border-slate-200 bg-white">
        <div className="grid gap-4 md:grid-cols-3">
          {channels.map((ch, i) => {
            const Icon = ch.icon;
            const isInternal = ch.href.startsWith("/");
            const Comp = isInternal ? Link : "a";
            return (
              <Reveal key={ch.title} delay={i * 0.05}>
                <Comp
                  href={ch.href}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:-translate-y-0.5 hover:border-crimson/40 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-carbon text-crimson transition group-hover:bg-crimson group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-base font-semibold text-ink">{ch.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-muted">{ch.detail}</p>
                    <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-crimson">
                      {ch.actionLabel}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Comp>
              </Reveal>
            );
          })}
        </div>
      </PageSection>

      <PageSection tone="muted" padding="xl" className="section-surface-dots">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
              <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
              <div className="border-b border-slate-100 px-6 py-5 md:px-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
                      Direct Inquiry
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
                      Send us your requirement
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Same-day business response
                  </span>
                </div>
              </div>

              <ActionForm
                action={submitContact}
                submitLabel="Send Inquiry"
                className="space-y-4 p-6 md:p-8"
              >
                <ContactFields />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Inquiry type">
                    <Select name="inquiry_type" defaultValue={type}>
                      <option>Sales / Product Quote</option>
                      <option>Technical Support</option>
                      <option>Spare Parts</option>
                      <option>General Inquiry</option>
                    </Select>
                  </Field>
                  <Field label="Product interest">
                    <Input
                      name="product_interest"
                      defaultValue={product}
                      placeholder="Model, HP or CFM"
                    />
                  </Field>
                </div>
                <Field label="Message">
                  <Textarea
                    name="message"
                    rows={5}
                    placeholder="Share your required CFM, pressure (Bar/PSI), duty cycle, or service need..."
                  />
                </Field>
              </ActionForm>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-carbon p-6 text-white shadow-2xl md:p-7">
              <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" />
              <div className="relative">
                <ContactNAP tone="dark" showActions title="Ahmedabad Head Office" />
              </div>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-carbon-soft p-6 text-white shadow-xl">
              <div className="industrial-grid pointer-events-none absolute inset-0 opacity-40" />
              <div className="relative flex flex-col justify-between gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-silver">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-crimson" />
                      Naroda Industrial Zone
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white">
                      Visit Airmake HQ
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-silver/85">
                      {siteConfig.contact.addressShort}
                    </p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-crimson/40 bg-crimson/15 text-crimson">
                    <MapPin className="h-5 w-5" />
                  </div>
                </div>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-crimson/50 hover:bg-crimson"
                >
                  Open Directions in Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </PageSection>
    </div>
  );
}
