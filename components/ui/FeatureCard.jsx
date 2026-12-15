import Link from "next/link";
import { cn } from "@/lib/utils";

export default function FeatureCard({
  title,
  description,
  index,
  href,
  tone = "light",
  className,
  children,
}) {
  const inner = (
    <>
      {index != null ? (
        <p
          className={cn(
            "font-display text-sm font-semibold",
            tone === "dark" ? "text-crimson" : "text-crimson"
          )}
        >
          {String(index).padStart(2, "0")}
        </p>
      ) : null}
      <h3
        className={cn(
          "font-display text-lg font-semibold",
          index != null && "mt-2",
          tone === "dark" ? "text-white" : "text-ink"
        )}
      >
        {title}
      </h3>
      {description ? (
        <p
          className={cn(
            "mt-2 text-sm leading-relaxed",
            tone === "dark" ? "text-silver" : "text-muted"
          )}
        >
          {description}
        </p>
      ) : null}
      {children}
    </>
  );

  const classes = cn(
    "rounded-2xl border p-6 transition",
    tone === "light" && "border-slate-200 bg-white hover:border-crimson/30",
    tone === "dark" && "border-white/10 bg-carbon-soft hover:border-white/20",
    tone === "panel" && "panel-card",
    href && "block hover:-translate-y-0.5",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return <div className={classes}>{inner}</div>;
}
