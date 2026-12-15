import { cn } from "@/lib/utils";

const tones = {
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  neutral: "bg-slate-100 text-slate-600 border-slate-200",
  accent: "bg-crimson/10 text-crimson border-crimson/20",
  danger: "bg-red-50 text-red-700 border-red-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
};

export default function StatusBadge({ label, tone = "neutral", className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        tones[tone] || tones.neutral,
        className
      )}
    >
      {label}
    </span>
  );
}
