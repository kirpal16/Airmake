"use client";

import { forwardRef } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const Checkbox = forwardRef(function Checkbox(
  {
    className,
    label,
    checked,
    defaultChecked,
    onChange,
    disabled = false,
    name,
    value,
    dark = false,
    ...props
  },
  ref
) {
  return (
    <label
      className={cn(
        "inline-flex cursor-pointer items-start gap-2.5 select-none",
        disabled && "cursor-not-allowed opacity-60",
        className
      )}
    >
      <span className="relative mt-0.5 inline-flex h-[18px] w-[18px] shrink-0">
        <input
          ref={ref}
          type="checkbox"
          name={name}
          value={value}
          checked={checked}
          defaultChecked={defaultChecked}
          disabled={disabled}
          onChange={onChange}
          className="peer absolute inset-0 z-10 cursor-pointer opacity-0 disabled:cursor-not-allowed"
          {...props}
        />
        <span
          className={cn(
            "flex h-full w-full items-center justify-center rounded border transition",
            "peer-focus-visible:ring-2 peer-focus-visible:ring-crimson/35",
            "peer-checked:border-crimson peer-checked:bg-crimson",
            dark
              ? "border-white/25 bg-carbon"
              : "border-slate-300 bg-white shadow-sm"
          )}
        />
        <Check
          className="pointer-events-none absolute inset-0 m-auto h-3 w-3 text-white opacity-0 peer-checked:opacity-100"
          strokeWidth={3}
        />
      </span>
      {label ? (
        <span className={cn("text-sm font-medium", dark ? "text-white" : "text-ink")}>
          {label}
        </span>
      ) : null}
    </label>
  );
});

export default Checkbox;
