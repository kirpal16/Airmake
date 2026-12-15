import { Building2, CheckCircle2, Handshake, ShieldCheck, Truck, Wrench } from "lucide-react";
import ActionForm from "@/components/forms/FormStatus";
import DealerLocator from "@/components/dealers/DealerLocator";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import PageHero from "@/components/ui/PageHero";
import PageSection from "@/components/ui/PageSection";
import Reveal from "@/components/ui/Reveal";
import Textarea from "@/components/ui/Textarea";
import { submitDealerApplication } from "@/app/actions/publicForms";
import { getDealers } from "@/lib/products";
import { siteConfig } from "@/lib/siteConfig";

export const revalidate = 3600;

export const metadata = {
  title: "Authorized Dealers — Gujarat & India",
  description:
    "Find Airmake authorized air compressor dealers by city and state. Become an authorized dealer in Gujarat and across India.",
  alternates: { canonical: "/dealers" },
};

const partnerBenefits = [
  {
    title: "Factory-direct pricing",
    detail: "Competitive dealer margins on screw, piston, oil-free, and dryer lines.",
    icon: Handshake,
  },
  {
    title: "Application & sizing backing",
    detail: "Pre-sales CFM & VSD engineering support from our Ahmedabad team.",
    icon: ShieldCheck,
  },
  {
    title: "Genuine spares & AMC support",
    detail: "Priority dispatch of filters, lubricants, and preventive maintenance kits.",
    icon: Wrench,
  },
  {
    title: "Growing industrial demand",
    detail: "Serve manufacturing, pharma, CNC, and packaging belts in your territory.",
    icon: Truck,
  },
];

export default async function DealersPage() {
  const dealers = await getDealers();

  return (
    <div>
      <PageHero size="lg">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-silver">
            <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_8px_#ef4444]" />
            Authorized Network · Gujarat &amp; India
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl">
            Authorized dealers.
            <span className="mt-1 block bg-gradient-to-r from-white via-silver to-silver/70 bg-clip-text text-transparent">
              Verified local support.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver md:text-lg">
            Locate verified Airmake partners for sales, genuine spares, and service across Gujarat
            and India. Filters update instantly.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs font-medium text-silver">
            {[
              `${dealers.length} Verified Partners`,
              "Sales & Commissioning",
              "Genuine Spares Stock",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-crimson" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </PageHero>

      <PageSection padding="lg">
        <DealerLocator dealers={dealers} />
      </PageSection>

      <PageSection tone="muted" padding="xl" className="section-surface-dots">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-carbon p-6 text-white shadow-2xl md:p-8">
              <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-crimson/30 bg-crimson/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                  <Building2 className="h-3.5 w-3.5" />
                  Dealer Partnership
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  Become an authorized Airmake dealer
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-silver/85">
                  Partner with Airmake to supply industrial air compressors, dryers, and genuine
                  spares across your regional industrial belt.
                </p>

                <div className="mt-6 space-y-3.5">
                  {partnerBenefits.map((b) => {
                    const Icon = b.icon;
                    return (
                      <div
                        key={b.title}
                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-crimson/15 text-crimson">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-display text-sm font-semibold text-white">{b.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-silver/80">{b.detail}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-6 border-t border-white/10 pt-4 text-xs text-silver/75">
                  Questions? Call{" "}
                  <a
                    href={siteConfig.contact.phones[0]?.href}
                    className="font-semibold text-white hover:text-crimson"
                  >
                    {siteConfig.contact.phones[0]?.label}
                  </a>{" "}
                  or email{" "}
                  <a
                    href="mailto:sales@airmake.in"
                    className="font-semibold text-white hover:text-crimson"
                  >
                    sales@airmake.in
                  </a>
                  .
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
              <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
              <div className="border-b border-slate-100 px-6 py-5 md:px-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
                  Partner Application
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
                  Apply for dealership
                </h3>
              </div>

              <ActionForm
                action={submitDealerApplication}
                submitLabel="Submit Application"
                className="space-y-4 p-6 md:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Company name" required>
                    <Input name="company_name" required placeholder="Company name" />
                  </Field>
                  <Field label="Contact person">
                    <Input name="contact_person" placeholder="Contact person" />
                  </Field>
                  <Field label="Email" required>
                    <Input name="email" type="email" required placeholder="Email" />
                  </Field>
                  <Field label="Phone">
                    <Input name="phone" placeholder="Phone" />
                  </Field>
                  <Field label="City">
                    <Input name="city" placeholder="City" />
                  </Field>
                  <Field label="State">
                    <Input name="state" placeholder="State" defaultValue="Gujarat" />
                  </Field>
                  <Field label="Years in business" className="sm:col-span-2">
                    <Input name="years_in_business" type="number" placeholder="Years in business" />
                  </Field>
                </div>
                <Field label="Message">
                  <Textarea
                    name="message"
                    rows={4}
                    placeholder="Tell us about your market coverage, team size, and existing industrial lines..."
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
