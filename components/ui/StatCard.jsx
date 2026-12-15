import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StatCard({ label, value, href, icon: Icon, className }) {
  const classes = cn(
    "group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition",
    href && "hover:-translate-y-0.5 hover:border-crimson/40 hover:shadow-lg",
    className
  );

  const body = (
    <>
      <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-crimson transition-transform duration-300 group-hover:scale-x-100" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-muted">
            {label}
          </p>
          <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            {value}
          </p>
        </div>
        {Icon ? (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-ink transition group-hover:bg-crimson group-hover:text-white">
            <Icon className="h-5 w-5" />
          </div>
        ) : href ? (
          <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-crimson" />
        ) : null}
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {body}
      </Link>
    );
  }

  return <div className={classes}>{body}</div>;
}
