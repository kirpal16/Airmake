import { cn } from "@/lib/utils";

const variants = {
  ghost: "text-muted hover:bg-slate-100 hover:text-ink",
  danger: "text-crimson hover:bg-crimson/10",
  primary: "text-crimson hover:bg-crimson/10",
  dark: "text-silver hover:bg-white/10 hover:text-white",
};

export default function IconButton({
  icon: Icon,
  label,
  variant = "ghost",
  size = "md",
  className,
  type = "button",
  ...props
}) {
  const sizeClass = size === "sm" ? "h-8 w-8" : "h-9 w-9";
  const iconSize = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex items-center justify-center rounded-lg transition disabled:opacity-50",
        sizeClass,
        variants[variant],
        className
      )}
      {...props}
    >
      <Icon className={iconSize} />
    </button>
  );
}
