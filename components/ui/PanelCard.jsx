import { cn } from "@/lib/utils";

export default function PanelCard({
  children,
  className,
  padding = "lg",
  dashed = false,
  as: Tag = "div",
  ...props
}) {
  return (
    <Tag
      className={cn(
        "panel-card",
        padding === "sm" && "p-4",
        padding === "md" && "p-5 md:p-6",
        padding === "lg" && "p-6 md:p-8",
        padding === "none" && "p-0",
        dashed && "border-dashed",
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
