"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Slider({
  items = [],
  renderItem,
  children,
  autoPlay = false,
  interval = 5500,
  className,
  showArrows = true,
  showDots = true,
  loop = true,
}) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const count = items.length;

  useEffect(() => {
    if (!autoPlay || reduce || count < 2) return undefined;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, interval);
    return () => clearInterval(id);
  }, [autoPlay, reduce, count, interval]);

  if (!count) return null;

  function prev() {
    setIndex((i) => (loop ? (i - 1 + count) % count : Math.max(0, i - 1)));
  }

  function next() {
    setIndex((i) => (loop ? (i + 1) % count : Math.min(count - 1, i + 1)));
  }

  const item = items[index];
  const api = { index, item, prev, next, setIndex, count, items };

  if (typeof children === "function") {
    return <div className={cn("relative", className)}>{children(api)}</div>;
  }

  return (
    <div className={cn("relative", className)}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={reduce ? false : { opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduce ? undefined : { opacity: 0, x: -12 }}
          transition={{ duration: 0.28 }}
        >
          {renderItem ? renderItem(item, index, api) : item}
        </motion.div>
      </AnimatePresence>

      {showArrows && count > 1 ? (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous"
            className="absolute top-1/2 left-3 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-carbon/70 p-2 text-white backdrop-blur hover:bg-carbon"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next"
            className="absolute top-1/2 right-3 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-carbon/70 p-2 text-white backdrop-blur hover:bg-carbon"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      ) : null}

      {showDots && count > 1 ? (
        <div className="mt-4 flex justify-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-2 w-2 rounded-full transition",
                i === index ? "bg-crimson" : "bg-slate-300 hover:bg-slate-400"
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
