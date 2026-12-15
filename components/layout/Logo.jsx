import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";

export default function Logo({ light = false }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={siteConfig.name}>
      <span className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-carbon shadow-inner transition duration-300 group-hover:border-crimson/60 group-hover:shadow-[0_0_18px_-4px_rgba(239,68,68,0.55)]">
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-crimson/10 opacity-70 transition group-hover:opacity-100" />
        <svg viewBox="0 0 48 48" className="relative h-7 w-7 transition-transform duration-300 group-hover:scale-105" aria-hidden>
          <path
            d="M12 30c4-10 8-16 12-16s8 6 12 16"
            stroke="#EF4444"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="24" cy="30" r="3" fill="#E2E8F0" />
          <path d="M16 34h16" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-semibold tracking-tight transition-colors ${
            light ? "text-white" : "text-ink"
          } group-hover:text-crimson`}
        >
          {siteConfig.name}
        </span>
        <span
          className={`mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.2em] sm:inline ${
            light ? "text-silver/80" : "text-muted"
          }`}
        >
          Compressors
        </span>
      </span>
    </Link>
  );
}
