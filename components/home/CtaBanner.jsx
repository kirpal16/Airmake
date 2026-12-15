import { ArrowRight, Phone, ShieldCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import { siteConfig } from "@/lib/siteConfig";

export default function CtaBanner() {
  const primaryPhone = siteConfig.contact.phones[0];

  return (
    <section className="relative overflow-hidden bg-carbon py-16 text-white md:py-20">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-6">
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-white/10 bg-carbon-soft/90 p-8 shadow-2xl backdrop-blur md:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-crimson/30 bg-crimson/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-crimson">
              <ShieldCheck className="h-3.5 w-3.5" />
              Plant Air Audit & Quote
            </div>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Need help sizing a compressor or planning an AMC?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-silver">
              Share your CFM, pressure, and duty cycle with our Ahmedabad engineering team for a
              tailored recommendation and fast quotation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 lg:shrink-0">
            <Button href="/contact?type=quote" className="group px-6 py-3">
              Request a Quote
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            {primaryPhone ? (
              <Button href={primaryPhone.href} variant="ghost" className="px-5 py-3">
                <Phone className="h-4 w-4 text-crimson" />
                {primaryPhone.label}
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

