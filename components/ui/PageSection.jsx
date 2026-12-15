import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export default function PageSection({
  tone = "plain",
  padding = "md",
  width = "7xl",
  className,
  containerClassName,
  children,
  as: Tag = "section",
  ...props
}) {
  return (
    <Tag
      {...props}
      className={cn(
        tone === "muted" && "bg-slate-100",
        tone === "carbon" && "bg-carbon text-white",
        padding === "sm" && "py-10",
        padding === "md" && "py-12",
        padding === "lg" && "py-14",
        padding === "xl" && "py-16",
        className
      )}
    >
      <Container width={width} className={containerClassName}>
        {children}
      </Container>
    </Tag>
  );
}
