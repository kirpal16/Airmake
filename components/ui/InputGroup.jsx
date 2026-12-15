import { cn } from "@/lib/utils";

/**
 * Groups a primary control + trailing control (e.g. number + unit select)
 * without w-full collision / overlap.
 */
export default function InputGroup({ children, className, dark = false }) {
  return (
    <div
      className={cn(
        "input-group flex min-w-0 items-stretch gap-2",
        dark && "input-group-dark",
        className
      )}
    >
      {children}
    </div>
  );
}

export function InputGroupMain({ children, className }) {
  return <div className={cn("min-w-0 flex-1", className)}>{children}</div>;
}

export function InputGroupAddon({ children, className }) {
  return <div className={cn("w-[7.25rem] shrink-0", className)}>{children}</div>;
}
