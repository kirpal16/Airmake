import Label from "@/components/ui/Label";
import { cn } from "@/lib/utils";

export default function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  dark = false,
  className,
  children,
}) {
  return (
    <div className={cn("w-full", className)}>
      {label ? (
        <Label htmlFor={htmlFor} required={required} dark={dark}>
          {label}
        </Label>
      ) : null}
      {children}
      {hint && !error ? (
        <p className={cn("mt-1.5 text-xs", dark ? "text-silver/70" : "text-muted")}>{hint}</p>
      ) : null}
      {error ? <p className="mt-1.5 text-xs text-crimson">{error}</p> : null}
    </div>
  );
}
