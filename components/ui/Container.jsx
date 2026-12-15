import { cn } from "@/lib/utils";

const widths = {
  "7xl": "max-w-7xl",
  "3xl": "max-w-3xl",
  "5xl": "max-w-5xl",
  full: "max-w-none",
};

export default function Container({
  width = "7xl",
  className,
  children,
  as: Tag = "div",
}) {
  return (
    <Tag className={cn("mx-auto w-full px-4 lg:px-6", widths[width] || widths["7xl"], className)}>
      {children}
    </Tag>
  );
}
