import { cn } from "@/lib/utils";

export default function EmptyState({
  title,
  description,
  actions,
  variant = "dashed",
  className,
  icon: Icon,
}) {
  return (
    <div
      className={cn(
        "rounded-2xl p-10 text-center",
        variant === "dashed" && "border border-dashed border-slate-300 bg-slate-50/50",
        variant === "card" && "panel-card",
        variant === "inline" && "border-0 bg-transparent p-6",
        className
      )}
    >
      {Icon ? (
        <Icon className="mx-auto mb-3 h-8 w-8 text-muted" strokeWidth={1.5} />
      ) : null}
      {title ? (
        <p className="font-display text-lg font-semibold text-ink">{title}</p>
      ) : null}
      {description ? (
        <p className="mt-2 text-sm text-muted">{description}</p>
      ) : null}
      {actions ? <div className="mt-5 flex flex-wrap justify-center gap-3">{actions}</div> : null}
    </div>
  );
}
