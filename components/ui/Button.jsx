import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-crimson text-white hover:bg-crimson-deep shadow-[0_10px_30px_-12px_rgba(239,68,68,0.8)]",
  secondary:
    "bg-white text-ink border border-silver/40 hover:border-crimson/50 hover:text-crimson",
  ghost:
    "bg-transparent text-white border border-white/20 hover:bg-white/10",
  dark: "bg-carbon text-white hover:bg-carbon-soft",
};

export default function Button({
  href,
  children,
  className,
  variant = "primary",
  type = "button",
  ...props
}) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crimson",
    variants[variant],
    className
  );

  if (href) {
    const { type: _type, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
