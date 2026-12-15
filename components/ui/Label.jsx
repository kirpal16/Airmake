import { cn } from "@/lib/utils";

export default function Label({ children, className, dark = false, required, htmlFor }) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em]",
        dark ? "text-silver" : "text-muted",
        className
      )}
    >
      {children}
      {required ? <span className="ml-1 text-crimson">*</span> : null}
    </label>
  );
}
