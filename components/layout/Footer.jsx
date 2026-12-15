import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import Logo from "@/components/layout/Logo";

function SocialIcon({ name }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: "h-4 w-4",
    "aria-hidden": true,
  };

  if (name === "linkedin") {
    return (
      <svg {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg {...props}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  if (name === "instagram") {
    return (
      <svg {...props}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (name === "youtube") {
    return (
      <svg {...props}>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <polygon points="10 15 15 12 10 9 10 15" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return null;
}

export default function Footer({ categories = [] }) {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-white/10 bg-carbon text-silver">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson/60 to-transparent" />
      <div className="hero-glow pointer-events-none absolute inset-0 opacity-60" />

      <div className="industrial-grid relative">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-9 lg:grid-cols-12 lg:px-6">
          <div className="space-y-3.5 lg:col-span-4">
            <Logo light />
            <p className="max-w-sm text-xs leading-relaxed text-silver/80">
              {siteConfig.tagline}. Industrial air compressors manufactured and supported from
              Naroda, Ahmedabad since {siteConfig.foundedYear}.
            </p>

            <div className="flex flex-wrap gap-1.5">
              {siteConfig.certifications.map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-silver"
                >
                  <ShieldCheck className="h-3 w-3 text-crimson" />
                  {c}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 pt-0.5">
              {Object.entries(siteConfig.social).map(([key, href]) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={key}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-silver transition hover:-translate-y-0.5 hover:border-crimson/50 hover:bg-crimson hover:text-white"
                >
                  <SocialIcon name={key} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 lg:col-span-5 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
                Quick links
              </h3>
              <ul className="mt-3 space-y-2 text-xs">
                {[
                  ["About Us", "/about"],
                  ["Products", "/products"],
                  ["Dealers", "/dealers"],
                  ["Service & AMC", "/service"],
                  ["Contact", "/contact"],
                  ["Careers", "/careers"],
                ].map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group inline-flex items-center text-silver/85 transition hover:text-white"
                    >
                      <ArrowRight className="h-3 w-0 shrink-0 text-crimson opacity-0 transition-all duration-200 group-hover:mr-1.5 group-hover:w-3 group-hover:opacity-100" />
                      <span>{label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
                Categories
              </h3>
              <ul className="mt-3 space-y-2 text-xs">
                {categories.map((cat) => (
                  <li key={cat.slug}>
                    <Link
                      href={`/products/category/${cat.slug}`}
                      className="group inline-flex items-center text-silver/85 transition hover:text-white"
                    >
                      <ArrowRight className="h-3 w-0 shrink-0 text-crimson opacity-0 transition-all duration-200 group-hover:mr-1.5 group-hover:w-3 group-hover:opacity-100" />
                      <span>{cat.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="glass-dark rounded-xl p-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-white">
                Head office
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed">
                <li className="flex gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson" />
                  <span className="text-silver/90">
                    {siteConfig.contact.addressShort}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-crimson" />
                  <div className="flex flex-wrap gap-x-2.5 gap-y-0.5">
                    {siteConfig.contact.phones.map((p) => (
                      <a
                        key={p.href}
                        href={p.href}
                        className="font-medium text-white transition hover:text-crimson"
                      >
                        {p.label}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-crimson" />
                  <div className="flex flex-wrap gap-x-2.5 gap-y-0.5">
                    {siteConfig.contact.emails.map((e) => (
                      <a
                        key={e.href}
                        href={e.href}
                        className="text-silver/90 transition hover:text-white"
                      >
                        {e.label}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-center gap-2 border-t border-white/10 pt-2 text-[11px] text-silver/75">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-crimson" />
                  <span>{siteConfig.contact.workingHours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-carbon-soft/60">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 py-3.5 text-xs text-silver/70 sm:flex-row sm:items-center lg:px-6">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-silver/60">
            Engineered in Ahmedabad, Gujarat · Serving India
          </p>
        </div>
      </div>
    </footer>
  );
}
