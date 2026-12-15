"use client";

import { cn } from "@/lib/utils";

export default function RadioGroup({
  name,
  options = [],
  value,
  defaultValue,
  onChange,
  disabled = false,
  dark = false,
  className,
  orientation = "vertical",
}) {
  return (
    <div
      role="radiogroup"
      className={cn(
        "flex gap-3",
        orientation === "vertical" ? "flex-col" : "flex-row flex-wrap",
        className
      )}
    >
      {options.map((opt) => {
        const optValue = typeof opt === "string" ? opt : opt.value;
        const optLabel = typeof opt === "string" ? opt : opt.label;
        const optDisabled = typeof opt === "object" && opt.disabled;
        const isControlled = value !== undefined;

        return (
          <label
            key={String(optValue)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-2.5 select-none",
              (disabled || optDisabled) && "cursor-not-allowed opacity-60"
            )}
          >
            <span className="relative inline-flex h-[18px] w-[18px] shrink-0">
              <input
                type="radio"
                name={name}
                value={optValue}
                checked={isControlled ? value === optValue : undefined}
                defaultChecked={!isControlled ? defaultValue === optValue : undefined}
                disabled={disabled || optDisabled}
                onChange={(e) => onChange?.(e.target.value, e)}
                className="peer absolute inset-0 z-10 cursor-pointer opacity-0 disabled:cursor-not-allowed"
              />
              <span
                className={cn(
                  "flex h-full w-full items-center justify-center rounded-full border transition",
                  "peer-focus-visible:ring-2 peer-focus-visible:ring-crimson/35",
                  "peer-checked:border-crimson",
                  dark ? "border-white/25 bg-carbon" : "border-slate-300 bg-white shadow-sm"
                )}
              />
              <span className="pointer-events-none absolute inset-0 m-auto h-2 w-2 scale-0 rounded-full bg-crimson transition peer-checked:scale-100" />
            </span>
            <span className={cn("text-sm font-medium", dark ? "text-white" : "text-ink")}>
              {optLabel}
            </span>
          </label>
        );
      })}
    </div>
  );
}
