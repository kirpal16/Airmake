export default function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "left",
}) {
  return (
    <div className={`mb-10 max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow ? (
        <p
          className={`mb-3 text-xs font-semibold uppercase tracking-[0.2em] ${
            light ? "text-crimson" : "text-crimson"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-display text-3xl font-semibold tracking-tight md:text-4xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-base leading-relaxed md:text-lg ${light ? "text-silver" : "text-muted"}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
