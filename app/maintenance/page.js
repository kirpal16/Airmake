import { Phone, Wrench } from "lucide-react";
import Logo from "@/components/layout/Logo";
import { siteConfig } from "@/lib/siteConfig";

export const metadata = {
  title: "Site under maintenance",
  description: "Airmake is updating the website. We will be back soon.",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  const phones = siteConfig.contact.phones;
  const email = siteConfig.contact.emails[0];

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-carbon text-white">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-40" />

      <main className="relative mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <Logo light href="/maintenance" />

        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-silver">
          <span className="h-2 w-2 animate-pulse rounded-full bg-crimson shadow-[0_0_8px_#ef4444]" />
          Scheduled update
        </div>

        <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-5xl">
          Site under maintenance
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-silver md:text-lg">
          We are updating Airmake. The site will be back soon.
        </p>

        <div className="mt-8 w-full rounded-3xl border border-white/10 bg-carbon-soft/80 p-6 text-left shadow-2xl">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-crimson/40 bg-crimson/15 text-crimson">
              <Wrench className="h-5 w-5" />
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-white">Need a quote or service?</p>
              <p className="mt-1 text-sm text-silver/85">
                Our Ahmedabad team is still available while the website is being updated.
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {phones.map((phone) => (
              <a
                key={phone.href}
                href={phone.href}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-crimson/50 hover:bg-white/10"
              >
                <Phone className="h-3.5 w-3.5 text-crimson" />
                {phone.label}
              </a>
            ))}
            {email ? (
              <a
                href={email.href}
                className="inline-flex items-center gap-2 rounded-xl border border-crimson/40 bg-crimson/15 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-crimson"
              >
                {email.label}
              </a>
            ) : null}
          </div>
          <p className="mt-4 text-xs text-silver/70">{siteConfig.contact.workingHours}</p>
        </div>
      </main>
    </div>
  );
}
