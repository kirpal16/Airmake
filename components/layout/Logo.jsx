import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

export default function Logo({ light = false, header = false, href = "/", className = "" }) {
  if (header) {
    return (
      <Link
        href={href}
        className={cn("group inline-flex items-center", className)}
        aria-label={siteConfig.name}
      >
        <Image
          src="/logo-header.png"
          alt="Airmake — Compress your worries with us"
          width={2140}
          height={390}
          priority
          className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-12"
        />
      </Link>
    );
  }

  const src = light ? "/logo-dark.png" : "/logo.jpg";

  return (
    <Link
      href={href}
      className={cn("group inline-flex items-center", className)}
      aria-label={siteConfig.name}
    >
      <span
        className={cn(
          "inline-flex items-center justify-center overflow-hidden rounded-xl px-2.5 py-1 transition duration-300",
          light
            ? "bg-white shadow-sm ring-1 ring-white/20 group-hover:ring-crimson/60 group-hover:shadow-[0_0_18px_-4px_rgba(239,68,68,0.5)]"
            : "bg-white ring-1 ring-slate-200 group-hover:ring-crimson/40"
        )}
      >
        <Image
          src={src}
          alt="Airmake — Compress your worries with us"
          width={180}
          height={124}
          priority
          className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-9"
        />
      </span>
    </Link>
  );
}
