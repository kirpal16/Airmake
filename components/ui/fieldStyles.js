import { cn } from "@/lib/utils";

export const fieldControlClass = ({ dark = false, className, fullWidth = true } = {}) =>
  cn(
    "field-input rounded-lg border px-3.5 py-2.5 text-sm transition outline-none",
    fullWidth && "w-full",
    "placeholder:text-muted/70 disabled:cursor-not-allowed disabled:opacity-60",
    "focus-visible:ring-2 focus-visible:ring-crimson/35 focus-visible:border-crimson",
    dark
      ? "border-white/15 bg-carbon text-white placeholder:text-silver/50"
      : "border-slate-200 bg-white text-ink shadow-sm hover:border-slate-300",
    className
  );
