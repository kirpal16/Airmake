import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProductBreadcrumbs({ items = [], tone = "light" }) {
  const dark = tone === "dark";

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("mb-5 text-xs font-medium", dark ? "text-silver/80" : "text-muted")}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.href}-${item.name}`} className="flex items-center gap-1.5">
              {index > 0 ? (
                <ChevronRight
                  className={cn("h-3.5 w-3.5", dark ? "text-white/25" : "text-slate-300")}
                />
              ) : null}
              {last || !item.href ? (
                <span className={cn(last && (dark ? "font-semibold text-white" : "font-semibold text-ink"))}>
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "transition",
                    dark ? "hover:text-crimson" : "hover:text-crimson"
                  )}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
