"use client";

import {
  Children,
  forwardRef,
  isValidElement,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

function parseOptions(children) {
  const options = [];
  Children.forEach(children, (child) => {
    if (!isValidElement(child)) return;
    const value =
      child.props.value != null
        ? String(child.props.value)
        : String(child.props.children ?? "");
    const label =
      typeof child.props.children === "string"
        ? child.props.children
        : Array.isArray(child.props.children)
          ? child.props.children.join("")
          : String(child.props.children ?? value);
    options.push({
      value,
      label,
      disabled: Boolean(child.props.disabled),
    });
  });
  return options;
}

const Select = forwardRef(function Select(
  {
    className,
    dark = false,
    fullWidth = true,
    children,
    value,
    defaultValue,
    onChange,
    name,
    disabled = false,
    id,
    "aria-label": ariaLabel,
  },
  ref
) {
  const options = useMemo(() => parseOptions(children), [children]);
  const isControlled = value !== undefined;
  const [internal, setInternal] = useState(() =>
    defaultValue != null ? String(defaultValue) : options[0]?.value ?? ""
  );
  const selectedValue = isControlled ? String(value ?? "") : internal;
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [menuStyle, setMenuStyle] = useState({ top: 0, left: 0, width: 0 });
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);
  const listId = useId();
  const reduce = useReducedMotion();

  const selected = options.find((o) => o.value === selectedValue) || options[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!open || !buttonRef.current) return undefined;

    function place() {
      if (!buttonRef.current) return;
      const rect = buttonRef.current.getBoundingClientRect();
      const menuHeight = Math.min(Math.max(options.length, 1) * 44 + 16, 240);
      const spaceBelow = window.innerHeight - rect.bottom - 12;
      const openUp = spaceBelow < menuHeight && rect.top > spaceBelow;
      setMenuStyle({
        top: openUp ? Math.max(8, rect.top - menuHeight - 6) : rect.bottom + 6,
        left: rect.left,
        width: Math.max(rect.width, 120),
      });
    }

    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, options.length]);

  useEffect(() => {
    if (!open) return undefined;

    function onPointerDown(e) {
      const t = e.target;
      if (rootRef.current?.contains(t) || menuRef.current?.contains(t)) return;
      setOpen(false);
    }

    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }

    // pointerdown in capture on document — but ignore events inside menu
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function commit(next) {
    const valueNext = String(next);
    if (!isControlled) setInternal(valueNext);
    onChange?.({
      target: { value: valueNext, name: name || "" },
      currentTarget: { value: valueNext, name: name || "" },
    });
    setOpen(false);
  }

  return (
    <div
      ref={rootRef}
      className={cn("relative", fullWidth ? "w-full" : "w-auto", className)}
    >
      {name ? (
        <input ref={ref} type="hidden" name={name} value={selectedValue} readOnly />
      ) : null}
      <button
        ref={buttonRef}
        type="button"
        id={id}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        onClick={() => {
          if (!disabled) setOpen((v) => !v);
        }}
        className={cn(
          "flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-sm transition outline-none",
          "focus-visible:border-crimson focus-visible:ring-2 focus-visible:ring-crimson/35",
          disabled && "cursor-not-allowed opacity-60",
          dark
            ? "border-white/15 bg-carbon text-white hover:border-white/25"
            : "border-slate-200 bg-white text-ink shadow-sm hover:border-slate-300",
          open && "border-crimson ring-2 ring-crimson/25"
        )}
      >
        <span className="min-w-0 truncate">{selected?.label || "Select…"}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition duration-200",
            open && "rotate-180",
            dark ? "text-silver" : "text-muted"
          )}
        />
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.ul
                  key="select-menu"
                  ref={menuRef}
                  id={listId}
                  role="listbox"
                  initial={reduce ? false : { opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduce ? undefined : { opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: "fixed",
                    top: menuStyle.top,
                    left: menuStyle.left,
                    width: menuStyle.width,
                    zIndex: 200,
                  }}
                  className={cn(
                    "max-h-60 overflow-auto rounded-xl border py-1.5 shadow-2xl",
                    dark
                      ? "border-white/15 bg-[#0B0F19] text-white"
                      : "border-slate-200 bg-white text-ink"
                  )}
                  onPointerDown={(e) => e.stopPropagation()}
                >
                  {options.map((opt) => {
                    const active = opt.value === selectedValue;
                    return (
                      <li
                        key={`${opt.value}-${opt.label}`}
                        role="option"
                        aria-selected={active}
                      >
                        <button
                          type="button"
                          disabled={opt.disabled}
                          onPointerDown={(e) => {
                            // Commit on pointerdown so value updates even if
                            // the menu unmounts before click fires.
                            e.preventDefault();
                            e.stopPropagation();
                            if (!opt.disabled) commit(opt.value);
                          }}
                          className={cn(
                            "flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-sm transition",
                            opt.disabled && "cursor-not-allowed opacity-40",
                            active
                              ? "bg-crimson text-white"
                              : dark
                                ? "hover:bg-white/10"
                                : "hover:bg-crimson/5 hover:text-crimson"
                          )}
                        >
                          <span className="min-w-0 truncate font-medium">
                            {opt.label}
                          </span>
                          {active ? (
                            <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.5} />
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </div>
  );
});

export default Select;
