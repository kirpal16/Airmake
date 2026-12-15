import { SlidersHorizontal } from "lucide-react";
import PanelCard from "@/components/ui/PanelCard";
import { cn } from "@/lib/utils";

export default function FilterPanel({
  title = "Filters",
  icon: Icon = SlidersHorizontal,
  columns = 4,
  children,
  className,
  bodyClassName,
}) {
  const colClass =
    columns === 2
      ? "md:grid-cols-2"
      : columns === 3
        ? "md:grid-cols-3"
        : "md:grid-cols-2 lg:grid-cols-4";

  return (
    <PanelCard padding="none" className={cn("mb-8 overflow-hidden", className)}>
      <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-4 py-3 md:px-5">
        <Icon className="h-4 w-4 text-crimson" />
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          {title}
        </p>
      </div>
      <div className={cn("grid gap-4 p-4 md:p-5", colClass, bodyClassName)}>
        {children}
      </div>
    </PanelCard>
  );
}
