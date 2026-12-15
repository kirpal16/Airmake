"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Accordion({
  items = [],
  type = "single",
  defaultOpen = 0,
  className,
  itemClassName,
}) {
  const [openIds, setOpenIds] = useState(() => {
    if (type === "multiple") {
      return defaultOpen == null ? [] : Array.isArray(defaultOpen) ? defaultOpen : [defaultOpen];
    }
    return defaultOpen == null ? null : defaultOpen;
  });

  function isOpen(index, id) {
    const key = id ?? index;
    if (type === "multiple") {
      return Array.isArray(openIds) && openIds.includes(key);
    }
    return openIds === key;
  }

  function toggle(index, id) {
    const key = id ?? index;
    if (type === "multiple") {
      setOpenIds((prev) => {
        const list = Array.isArray(prev) ? prev : [];
        return list.includes(key) ? list.filter((x) => x !== key) : [...list, key];
      });
      return;
    }
    setOpenIds((prev) => (prev === key ? null : key));
  }

  return (
    <div
      className={cn(
        "divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white",
        className
      )}
    >
      {items.map((item, index) => {
        const id = item.id ?? index;
        const open = isOpen(index, id);
        return (
          <div key={String(id)} className={itemClassName}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              onClick={() => toggle(index, id)}
              aria-expanded={open}
            >
              <span className="font-display text-base font-semibold text-ink md:text-lg">
                {item.title}
              </span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-crimson transition",
                  open && "rotate-180"
                )}
              />
            </button>
            {open ? (
              <div className="px-5 pb-5 text-sm leading-relaxed text-muted md:text-base">
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
