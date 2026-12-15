"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Cog,
  Droplets,
  Gauge,
  Menu,
  Phone,
  ShieldCheck,
  Wind,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import Logo from "@/components/layout/Logo";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const categoryIcons = {
  "rotary-screw-compressors": Cog,
  "reciprocating-piston-compressors": Wind,
  "oil-free-compressors": ShieldCheck,
  "high-pressure-centrifugal": Gauge,
  "air-dryers-line-filters": Droplets,
  "spare-parts-lubricants": Wrench,
};

function isPathActive(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar({ categories = [] }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  const [mobileCompany, setMobileCompany] = useState(false);

  const primaryPhone = siteConfig.contact.phones[0];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMegaOpen(false);
    setCompanyOpen(false);
    setMobileProducts(false);
    setMobileCompany(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeAll();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function closeAll() {
    setOpen(false);
    setMegaOpen(false);
    setCompanyOpen(false);
    setMobileProducts(false);
    setMobileCompany(false);
  }

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled
          ? "border-white/10 bg-carbon/95 shadow-[0_12px_36px_-18px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          : "border-white/5 bg-carbon/80 backdrop-blur-md"
      )}
    >
      <div className="relative mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 lg:px-6">
        <div className="min-w-0 shrink" onClick={closeAll}>
          <Logo light />
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {siteConfig.nav.map((item) => {
            const childActive = item.children?.some((c) => isPathActive(pathname, c.href));
            const isActive = item.dropdown
              ? childActive
              : isPathActive(pathname, item.href);

            if (item.mega) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => {
                    setMegaOpen(true);
                    setCompanyOpen(false);
                  }}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <Link
                    href={item.href}
                    onClick={closeAll}
                    className={cn(
                      "relative inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition",
                      isActive ? "text-white" : "text-silver hover:text-white"
                    )}
                    aria-expanded={megaOpen}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        megaOpen && "rotate-180 text-crimson"
                      )}
                    />
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute right-3.5 -bottom-0.5 left-3.5 h-0.5 rounded-full bg-crimson"
                      />
                    ) : null}
                  </Link>

                  <AnimatePresence>
                    {megaOpen ? (
                      <motion.div
                        initial={reduce ? false : { opacity: 0, y: 8, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduce ? undefined : { opacity: 0, y: 6, scale: 0.985 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-1/2 top-full z-50 w-[min(760px,90vw)] -translate-x-1/2 pt-2.5"
                      >
                        <div className="overflow-hidden rounded-2xl border border-white/15 bg-carbon-soft shadow-[0_24px_56px_-12px_rgba(0,0,0,0.95)]">
                          <div className="flex items-center justify-between border-b border-white/10 bg-carbon px-4 py-2.5">
                            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-silver">
                              Browse by category &amp; subcategory
                            </p>
                            <Link
                              href="/products"
                              onClick={closeAll}
                              className="group inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-crimson transition hover:text-white"
                            >
                              View all products
                              <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                            </Link>
                          </div>

                          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
                            {categories.map((cat, idx) => {
                              const Icon = categoryIcons[cat.slug] || Cog;
                              return (
                                <div
                                  key={cat.slug}
                                  className={cn(
                                    "border-white/5 p-3.5 transition hover:bg-white/[0.03]",
                                    idx % 3 !== 2 && "lg:border-r",
                                    idx < categories.length - (categories.length % 3 || 3) &&
                                      "border-b"
                                  )}
                                >
                                  <Link
                                    href={`/products/category/${cat.slug}`}
                                    onClick={closeAll}
                                    className="group flex items-center gap-2 font-display text-[13px] font-semibold text-white transition hover:text-crimson"
                                  >
                                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/5 text-crimson transition group-hover:border-crimson/50 group-hover:bg-crimson group-hover:text-white">
                                      <Icon className="h-3.5 w-3.5" />
                                    </span>
                                    <span className="leading-tight">{cat.name}</span>
                                  </Link>
                                  <ul className="mt-2 space-y-0.5 pl-8">
                                    {(cat.subcategories || []).map((sub) => (
                                      <li key={sub.slug}>
                                        <Link
                                          href={`/products/category/${cat.slug}/${sub.slug}`}
                                          onClick={closeAll}
                                          className="group/sub flex items-center justify-between rounded px-1.5 py-0.5 text-xs text-silver/85 transition hover:bg-white/5 hover:text-white"
                                        >
                                          <span>{sub.name}</span>
                                          <ArrowRight className="h-3 w-3 -translate-x-1 opacity-0 text-crimson transition group-hover/sub:translate-x-0 group-hover/sub:opacity-100" />
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              );
                            })}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-carbon px-4 py-2.5 text-xs">
                            <span className="text-[11px] text-silver/80">
                              Need help choosing CFM or pressure?
                            </span>
                            <div className="flex items-center gap-3">
                              <Link
                                href="/#sizing-calculator"
                                onClick={closeAll}
                                className="text-[11px] font-semibold text-white transition hover:text-crimson"
                              >
                                Sizing Calculator
                              </Link>
                              <Link
                                href="/contact?type=quote"
                                onClick={closeAll}
                                className="inline-flex items-center gap-1 rounded-md bg-crimson px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-crimson-deep"
                              >
                                Request Quote <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            }

            if (item.dropdown && item.children?.length) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => {
                    setCompanyOpen(true);
                    setMegaOpen(false);
                  }}
                  onMouseLeave={() => setCompanyOpen(false)}
                >
                  <button
                    type="button"
                    className={cn(
                      "relative inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition",
                      isActive ? "text-white" : "text-silver hover:text-white"
                    )}
                    aria-expanded={companyOpen}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-3.5 w-3.5 transition-transform duration-200",
                        companyOpen && "rotate-180 text-crimson"
                      )}
                    />
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute right-3.5 -bottom-0.5 left-3.5 h-0.5 rounded-full bg-crimson"
                      />
                    ) : null}
                  </button>

                  <AnimatePresence>
                    {companyOpen ? (
                      <motion.div
                        initial={reduce ? false : { opacity: 0, y: 8, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reduce ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full z-50 w-64 pt-2.5"
                      >
                        <div className="overflow-hidden rounded-xl border border-white/15 bg-carbon-soft py-1.5 shadow-2xl">
                          {item.children.map((child) => {
                            const active = isPathActive(pathname, child.href);
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={closeAll}
                                className={cn(
                                  "block px-4 py-2.5 transition",
                                  active
                                    ? "bg-crimson/15 text-white"
                                    : "text-silver hover:bg-white/5 hover:text-white"
                                )}
                              >
                                <span className="block text-sm font-semibold">{child.label}</span>
                                {child.description ? (
                                  <span className="mt-0.5 block text-[11px] text-silver/70">
                                    {child.description}
                                  </span>
                                ) : null}
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeAll}
                className={cn(
                  "relative px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition",
                  isActive ? "text-white" : "text-silver hover:text-white"
                )}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute right-3.5 -bottom-0.5 left-3.5 h-0.5 rounded-full bg-crimson"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          {primaryPhone ? (
            <a
              href={primaryPhone.href}
              aria-label={`Call ${primaryPhone.label}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-silver transition hover:border-crimson/50 hover:text-white"
            >
              <Phone className="h-4 w-4 text-crimson" />
            </a>
          ) : null}
          <Button href="/contact?type=quote" className="group !py-2">
            Get a Quote
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          {primaryPhone ? (
            <a
              href={primaryPhone.href}
              aria-label={`Call ${primaryPhone.label}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-crimson"
            >
              <Phone className="h-4 w-4" />
            </a>
          ) : null}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition hover:border-crimson/50"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-in drawer */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu backdrop"
              className="fixed inset-0 z-[60] bg-carbon/70 backdrop-blur-sm lg:hidden"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              onClick={closeAll}
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="fixed top-0 right-0 z-[70] flex h-[100dvh] w-[min(100vw,22rem)] flex-col border-l border-white/10 bg-carbon shadow-2xl lg:hidden"
              initial={reduce ? false : { x: "100%" }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
            >
              <div className="flex h-14 shrink-0 items-center justify-between border-b border-white/10 px-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-silver">
                  Menu
                </p>
                <button
                  type="button"
                  onClick={closeAll}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white"
                  aria-label="Close menu"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
                <div className="space-y-1.5">
                  {siteConfig.nav.map((item) => {
                    if (item.mega) {
                      return (
                        <div
                          key={item.href}
                          className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                        >
                          <button
                            type="button"
                            className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                            onClick={() => {
                              setMobileProducts((v) => !v);
                              setMobileCompany(false);
                            }}
                          >
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                              {item.label}
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-crimson transition-transform duration-200",
                                mobileProducts && "rotate-180"
                              )}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {mobileProducts ? (
                              <motion.div
                                initial={reduce ? false : { height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={reduce ? undefined : { height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden border-t border-white/10"
                              >
                                <div className="space-y-3 px-3 py-3">
                                  <Link
                                    href="/products"
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-crimson/15 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-crimson"
                                    onClick={closeAll}
                                  >
                                    All products <ArrowRight className="h-3.5 w-3.5" />
                                  </Link>
                                  {categories.map((cat) => {
                                    const Icon = categoryIcons[cat.slug] || Cog;
                                    return (
                                      <div key={cat.slug}>
                                        <Link
                                          href={`/products/category/${cat.slug}`}
                                          className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium text-white"
                                          onClick={closeAll}
                                        >
                                          <Icon className="h-3.5 w-3.5 text-crimson" />
                                          {cat.name}
                                        </Link>
                                        <div className="mt-0.5 space-y-0.5 pl-7">
                                          {(cat.subcategories || []).map((sub) => (
                                            <Link
                                              key={sub.slug}
                                              href={`/products/category/${cat.slug}/${sub.slug}`}
                                              className="block rounded-md px-2 py-1 text-xs text-silver/80"
                                              onClick={closeAll}
                                            >
                                              {sub.name}
                                            </Link>
                                          ))}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    if (item.dropdown && item.children?.length) {
                      return (
                        <div
                          key={item.label}
                          className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]"
                        >
                          <button
                            type="button"
                            className="flex w-full items-center justify-between px-4 py-3.5 text-left"
                            onClick={() => {
                              setMobileCompany((v) => !v);
                              setMobileProducts(false);
                            }}
                          >
                            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white">
                              {item.label}
                            </span>
                            <ChevronDown
                              className={cn(
                                "h-4 w-4 text-crimson transition-transform duration-200",
                                mobileCompany && "rotate-180"
                              )}
                            />
                          </button>
                          <AnimatePresence initial={false}>
                            {mobileCompany ? (
                              <motion.div
                                initial={reduce ? false : { height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={reduce ? undefined : { height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden border-t border-white/10"
                              >
                                <div className="space-y-0.5 px-2 py-2">
                                  {item.children.map((child) => (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      onClick={closeAll}
                                      className={cn(
                                        "block rounded-xl px-3 py-3 transition",
                                        isPathActive(pathname, child.href)
                                          ? "bg-crimson/15 text-white"
                                          : "text-silver hover:bg-white/5 hover:text-white"
                                      )}
                                    >
                                      <span className="block text-sm font-semibold">
                                        {child.label}
                                      </span>
                                      {child.description ? (
                                        <span className="mt-0.5 block text-[11px] text-silver/70">
                                          {child.description}
                                        </span>
                                      ) : null}
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            ) : null}
                          </AnimatePresence>
                        </div>
                      );
                    }

                    const active = isPathActive(pathname, item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className={cn(
                          "flex items-center justify-between rounded-2xl border px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] transition",
                          active
                            ? "border-crimson/40 bg-crimson/15 text-white"
                            : "border-white/10 bg-white/[0.03] text-silver hover:border-white/20 hover:text-white"
                        )}
                      >
                        {item.label}
                        {active ? <span className="h-1.5 w-1.5 rounded-full bg-crimson" /> : null}
                      </Link>
                    );
                  })}
                </div>
              </nav>

              <div className="shrink-0 space-y-2.5 border-t border-white/10 bg-carbon-soft px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                {primaryPhone ? (
                  <Button href={primaryPhone.href} variant="ghost" className="w-full justify-center">
                    <Phone className="h-4 w-4 text-crimson" />
                    Call {primaryPhone.label}
                  </Button>
                ) : null}
                <Button href="/contact?type=quote" className="w-full justify-center" onClick={closeAll}>
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
