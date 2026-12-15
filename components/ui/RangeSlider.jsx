"use client";

import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";

export default function RangeSlider({
  title,
  unit = "",
  min = 0,
  max = 100,
  step = 1,
  minValue = "",
  maxValue = "",
  onChange,
  fromLabel = "From",
  toLabel = "To",
  placeholders = ["Min", "Max"],
}) {
  const numMin = minValue !== "" && !Number.isNaN(Number(minValue)) ? Number(minValue) : min;
  const numMax = maxValue !== "" && !Number.isNaN(Number(maxValue)) ? Number(maxValue) : min;

  const effectiveMax = Math.max(max, numMax, numMin);
  const clampedLow = Math.max(min, Math.min(numMin, effectiveMax));
  const clampedHigh = Math.max(clampedLow, Math.min(numMax, effectiveMax));

  const span = effectiveMax - min || 1;
  const leftPct = ((clampedLow - min) / span) * 100;
  const rightPct = ((clampedHigh - min) / span) * 100;

  const hasValue = minValue !== "" || maxValue !== "";
  const badgeText = hasValue
    ? minValue !== "" && maxValue !== ""
      ? `${minValue} – ${maxValue} ${unit}`.trim()
      : `${minValue || maxValue} ${unit}`.trim()
    : `Not set`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">{title}</p>
        <span
          className={`rounded-full px-2.5 py-0.5 font-display text-xs font-semibold ${
            hasValue ? "bg-crimson/10 text-crimson" : "bg-slate-100 text-muted"
          }`}
        >
          {badgeText}
        </span>
      </div>

      <div className="relative mt-5 mb-3 flex h-6 items-center">
        <div className="h-1.5 w-full rounded-full bg-slate-200" />
        <div
          className="absolute h-1.5 rounded-full bg-crimson"
          style={{
            left: `${leftPct}%`,
            width: `${Math.max(0, rightPct - leftPct)}%`,
          }}
        />
        <input
          type="range"
          min={min}
          max={effectiveMax}
          step={step}
          value={clampedLow}
          aria-label={`${title} minimum`}
          onChange={(e) => {
            const nextMin = Math.min(Number(e.target.value), clampedHigh);
            const nextMaxStr = maxValue === "" ? String(clampedHigh) : maxValue;
            onChange(String(nextMin), nextMaxStr);
          }}
          className="range-thumb-input absolute inset-0 z-20 w-full"
        />
        <input
          type="range"
          min={min}
          max={effectiveMax}
          step={step}
          value={clampedHigh}
          aria-label={`${title} maximum`}
          onChange={(e) => {
            const nextMax = Math.max(Number(e.target.value), clampedLow);
            const nextMinStr = minValue === "" ? String(clampedLow) : minValue;
            onChange(nextMinStr, String(nextMax));
          }}
          className="range-thumb-input absolute inset-0 z-30 w-full"
        />
      </div>

      <div className="mb-4 flex justify-between text-[10px] font-medium text-muted">
        <span>
          {min} {unit}
        </span>
        <span>
          {Math.round(effectiveMax / 2)} {unit}
        </span>
        <span>
          {effectiveMax} {unit}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
        <Field label={fromLabel}>
          <Input
            type="number"
            min="0"
            step="any"
            placeholder={placeholders[0]}
            value={minValue}
            onChange={(e) => onChange(e.target.value, maxValue)}
          />
        </Field>
        <p className="hidden pb-2.5 text-center text-xs font-semibold uppercase tracking-wider text-muted sm:block">
          to
        </p>
        <Field label={toLabel}>
          <Input
            type="number"
            min="0"
            step="any"
            placeholder={placeholders[1]}
            value={maxValue}
            onChange={(e) => onChange(minValue, e.target.value)}
          />
        </Field>
      </div>
    </div>
  );
}
