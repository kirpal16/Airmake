import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Chip({
  href,
  children,
  active = false,
  size = "md",
  variant = "neutral",
  className,
  onClick,
}) {
  const classes = cn(
    "inline-flex items-center border transition",
    size === "sm" && "rounded-md px-2 py-0.5 text-[10px] uppercase tracking-wider",
    size === "md" && "rounded-full px-3 py-1.5 text-xs font-medium",
    variant === "neutral" &&
      (active
        ? "border-crimson bg-crimson text-white"
        : "border-slate-200 bg-white text-ink hover:border-crimson/40 hover:text-crimson"),
    variant === "accent" && "border-crimson/40 text-crimson",
    variant === "status" && "rounded-md border-slate-200 bg-slate-50 text-muted",
    variant === "dark" &&
      "border-white/15 bg-transparent text-silver hover:border-white/30 hover:text-white",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={classes}>
        {children}
      </button>
    );
  }

  return <span className={classes}>{children}</span>;
}
