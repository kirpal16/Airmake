import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

export default function PageHero({
  eyebrow,
  title,
  description,
  children,
  size = "md",
  className,
}) {
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden bg-carbon text-white",
        size === "lg" ? "py-16 md:py-20" : "py-14 md:py-16",
        className
      )}
    >
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-30" />

      <Container className="relative">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-crimson">
            {eyebrow}
          </p>
        ) : null}
        <h1
          className={cn(
            "font-display font-semibold tracking-tight",
            eyebrow ? "mt-3" : "",
            size === "lg" ? "text-4xl md:text-5xl lg:text-6xl" : "text-4xl md:text-5xl"
          )}
        >
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver md:text-lg">
            {description}
          </p>
        ) : null}
        {children}
      </Container>
    </section>
  );
}
