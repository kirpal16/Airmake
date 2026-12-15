"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Tabs({
  items = [],
  value,
  onChange,
  variant = "segmented",
  className,
}) {
  const uid = useId();
  const reduce = useReducedMotion();

  return (
    <div
      role="tablist"
      className={cn(
        variant === "segmented" &&
          "inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 shadow-inner",
        variant === "underline" && "flex flex-wrap gap-1 border-b border-slate-200",
        className
      )}
    >
      {items.map((item) => {
        const active = value === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange?.(item.id)}
            className={cn(
              "relative px-3.5 py-2 text-sm font-semibold transition",
              variant === "segmented" &&
                cn("rounded-lg", active ? "text-ink" : "text-muted hover:text-ink"),
              variant === "underline" &&
                cn(
                  "border-b-2 -mb-px rounded-none px-3 pb-2.5",
                  active
                    ? "border-crimson text-crimson"
                    : "border-transparent text-muted hover:text-ink"
                )
            )}
          >
            {variant === "segmented" && active && !reduce ? (
              <motion.span
                layoutId={`tabs-pill-${uid}`}
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-white shadow-sm"
              />
            ) : variant === "segmented" && active ? (
              <span className="absolute inset-0 rounded-lg bg-white shadow-sm" />
            ) : null}

            <span className="relative z-10 inline-flex items-center">
              {item.label}
              {item.count != null ? (
                <span
                  className={cn(
                    "ml-2 rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
                    active ? "bg-crimson/10 text-crimson" : "bg-slate-200/80 text-muted"
                  )}
                >
                  {item.count}
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
