import { AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

const tones = {
  warning: {
    wrap: "border-amber-200 bg-amber-50 text-amber-950",
    icon: AlertTriangle,
    iconClass: "text-amber-600",
  },
  success: {
    wrap: "border-emerald-200 bg-emerald-50 text-emerald-950",
    icon: CheckCircle2,
    iconClass: "text-emerald-600",
  },
  info: {
    wrap: "border-slate-200 bg-slate-50 text-ink",
    icon: Info,
    iconClass: "text-crimson",
  },
  danger: {
    wrap: "border-crimson/25 bg-crimson/5 text-ink",
    icon: AlertTriangle,
    iconClass: "text-crimson",
  },
};

export default function AlertBanner({
  tone = "warning",
  children,
  className,
  title,
}) {
  const cfg = tones[tone] || tones.warning;
  const Icon = cfg.icon;

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-xl border px-4 py-3 text-sm",
        cfg.wrap,
        className
      )}
    >
      <Icon className={cn("mt-0.5 h-4 w-4 shrink-0", cfg.iconClass)} />
      <div className="min-w-0 flex-1">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div className={cn(title && "mt-0.5", "leading-relaxed")}>{children}</div>
      </div>
    </div>
  );
}
