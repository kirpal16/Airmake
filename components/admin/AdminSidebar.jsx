"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Briefcase,
  Building2,
  ExternalLink,
  FolderTree,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Package,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/contacts", label: "Contacts", icon: MessageSquare },
  { href: "/admin/careers", label: "Careers", icon: Briefcase },
  { href: "/admin/dealers", label: "Dealers", icon: Building2 },
  { href: "/admin/services", label: "Services", icon: Wrench },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function signOut() {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    router.replace("/admin/login");
    router.refresh();
  }

  const sidebarContent = (onNavigate) => (
    <div className="flex h-full flex-col bg-carbon text-silver">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-carbon-soft">
            <svg viewBox="0 0 48 48" className="h-6 w-6" aria-hidden>
              <path
                d="M12 30c4-10 8-16 12-16s8 6 12 16"
                stroke="#EF4444"
                strokeWidth="2.6"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="24" cy="30" r="3" fill="#E2E8F0" />
            </svg>
          </span>
          <div>
            <p className="font-display text-base font-semibold leading-none text-white">Airmake</p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-crimson">
              Admin Console
            </p>
          </div>
        </div>
        {onNavigate ? (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation"
            className="rounded-lg border border-white/15 p-1.5 text-silver lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {links.map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition",
                active ? "text-white" : "text-silver/85 hover:bg-white/5 hover:text-white"
              )}
            >
              {active && !reduce ? (
                <motion.span
                  layoutId="admin-sidebar-active"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-xl bg-crimson shadow-[0_8px_20px_-6px_rgba(239,68,68,0.65)]"
                />
              ) : active ? (
                <span className="absolute inset-0 rounded-xl bg-crimson" />
              ) : null}
              <Icon className="relative z-10 h-4 w-4 shrink-0" />
              <span className="relative z-10">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-white/10 p-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-medium text-silver/80 transition hover:bg-white/5 hover:text-white"
        >
          <span>View Live Site</span>
          <ExternalLink className="h-3.5 w-3.5 text-crimson" />
        </Link>
        <button
          type="button"
          onClick={signOut}
          className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-silver/85 transition hover:bg-white/5 hover:text-white"
        >
          <LogOut className="h-4 w-4 text-crimson" />
          Sign out
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-white/10 lg:block">
        {sidebarContent(undefined)}
      </aside>

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open admin menu"
        className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-carbon text-white shadow-xl ring-1 ring-white/15 lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            className="fixed inset-0 z-50 flex bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={reduce ? false : { x: -260 }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: -260 }}
              transition={{ type: "spring", stiffness: 360, damping: 34 }}
              className="h-full w-64 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {sidebarContent(() => setMobileOpen(false))}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
