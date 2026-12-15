"use client";

import { cn } from "@/lib/utils";

export default function Toggle({
  checked = false,
  onChange,
  label,
  disabled = false,
  name,
  className,
}) {
  return (
    <label
      className={cn(
        "inline-flex cursor-pointer items-center gap-3 select-none",
        disabled && "cursor-not-allowed opacity-60",
        className
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        name={name}
        onClick={() => onChange?.(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition",
          checked ? "bg-crimson" : "bg-slate-300"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition",
            checked && "translate-x-5"
          )}
        />
      </button>
      {label ? <span className="text-sm font-medium text-ink">{label}</span> : null}
    </label>
  );
}
