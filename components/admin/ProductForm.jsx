"use client";

import Link from "next/link";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Plus, SlidersHorizontal, Trash2 } from "lucide-react";
import { adminSaveProduct } from "@/app/actions/admin";
import Field from "@/components/ui/Field";
import FileUpload from "@/components/ui/FileUpload";
import Input from "@/components/ui/Input";
import RangeSlider from "@/components/ui/RangeSlider";
import Select from "@/components/ui/Select";
import Tabs from "@/components/ui/Tabs";
import Textarea from "@/components/ui/Textarea";
import Toggle from "@/components/ui/Toggle";
import { formatUnitRange } from "@/lib/productSpecs";
import { cn, slugify } from "@/lib/utils";

const DEFAULT_SPEC_KEYS = [
  "Power Range (HP)",
  "Working Pressure (Bar/PSI)",
  "Air Delivery (CFM)",
  "Motor Type",
  "Cooling Type",
  "Noise Level dB(A)",
  "Dimensions",
];

function strField(v) {
  return v != null && v !== "" ? String(v) : "";
}

export default function ProductForm({ product = null, categories = [] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [tab, setTab] = useState("general");
  const [error, setError] = useState("");
  const [name, setName] = useState(product?.name || "");
  const [slug, setSlug] = useState(product?.slug || "");
  const [categoryId, setCategoryId] = useState(product?.category_id || categories[0]?.id || "");
  const [subcategoryId, setSubcategoryId] = useState(product?.subcategory_id || "");
  const [oilFree, setOilFree] = useState(Boolean(product?.oil_free));
  const [hpMin, setHpMin] = useState(strField(product?.hp_min));
  const [hpMax, setHpMax] = useState(strField(product?.hp_max));
  const [pressureMin, setPressureMin] = useState(strField(product?.pressure_bar_min));
  const [pressureMax, setPressureMax] = useState(strField(product?.pressure_bar_max));
  const [cfmMin, setCfmMin] = useState(strField(product?.cfm_min));
  const [cfmMax, setCfmMax] = useState(strField(product?.cfm_max));
  const [shortDescription, setShortDescription] = useState(product?.short_description || "");
  const [fullDescription, setFullDescription] = useState(product?.full_description || "");
  const [features, setFeatures] = useState((product?.features || []).join("\n"));
  const [isFeatured, setIsFeatured] = useState(Boolean(product?.is_featured));
  const [isActive, setIsActive] = useState(product?.is_active !== false);
  const [metaTitle, setMetaTitle] = useState(product?.meta_title || "");
  const [metaDescription, setMetaDescription] = useState(product?.meta_description || "");
  const initialSpecs = product?.specs && typeof product.specs === "object" ? product.specs : {};
  const [specRows, setSpecRows] = useState(() => {
    const keys = Object.keys(initialSpecs);
    if (keys.length) return keys.map((k) => ({ key: k, value: String(initialSpecs[k] ?? "") }));
    return DEFAULT_SPEC_KEYS.map((key) => ({ key, value: "" }));
  });

  const subs = useMemo(
    () => categories.find((c) => c.id === categoryId)?.subcategories || [],
    [categories, categoryId]
  );

  function syncSpec(specKey, specMatch, unit, nextMin, nextMax) {
    const label = formatUnitRange(nextMin, nextMax, unit) || "";
    setSpecRows((rows) => {
      const next = [...rows];
      const idx = next.findIndex((r) => specMatch.test(r.key));
      if (idx >= 0) next[idx] = { ...next[idx], key: specKey, value: label };
      else if (label) next.unshift({ key: specKey, value: label });
      return next;
    });
  }

  function onSubmit(e) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    if (product?.id) fd.set("id", product.id);
    fd.set("name", name);
    fd.set("slug", slug || slugify(name));
    fd.set("category_id", categoryId);
    fd.set("subcategory_id", subcategoryId || "");
    fd.set("oil_free", oilFree ? "true" : "false");
    fd.set("hp_min", hpMin);
    fd.set("hp_max", hpMax);
    fd.set("pressure_bar_min", pressureMin);
    fd.set("pressure_bar_max", pressureMax);
    fd.set("cfm_min", cfmMin);
    fd.set("cfm_max", cfmMax);
    fd.set("short_description", shortDescription);
    fd.set("full_description", fullDescription);
    fd.set("features", features);
    fd.set("is_featured", isFeatured ? "true" : "false");
    fd.set("is_active", isActive ? "true" : "false");
    fd.set("meta_title", metaTitle);
    fd.set("meta_description", metaDescription);
    const specs = {};
    specRows.forEach((row) => {
      if (row.key.trim()) specs[row.key.trim()] = row.value;
    });
    fd.set("specs", JSON.stringify(specs));

    startTransition(async () => {
      const res = await adminSaveProduct(fd);
      if (!res.ok) {
        setError(res.error || "Save failed");
        return;
      }
      router.push("/admin/products");
      router.refresh();
    });
  }

  const rangeConfigs = [
    {
      title: "Power (HP)",
      fromLabel: "From HP",
      toLabel: "To HP",
      minVal: hpMin,
      maxVal: hpMax,
      setMin: setHpMin,
      setMax: setHpMax,
      sliderMin: 0,
      sliderMax: 300,
      step: 1,
      unit: "HP",
      specKey: "Power Range (HP)",
      specMatch: /power range|power \(hp/i,
      placeholders: ["e.g. 10", "e.g. 150"],
    },
    {
      title: "Working Pressure (Bar)",
      fromLabel: "From Bar",
      toLabel: "To Bar",
      minVal: pressureMin,
      maxVal: pressureMax,
      setMin: setPressureMin,
      setMax: setPressureMax,
      sliderMin: 0,
      sliderMax: 45,
      step: 0.5,
      unit: "Bar",
      specKey: "Working Pressure (Bar/PSI)",
      specMatch: /working pressure/i,
      placeholders: ["e.g. 7", "e.g. 10"],
    },
    {
      title: "Air Delivery (CFM)",
      fromLabel: "From CFM",
      toLabel: "To CFM",
      minVal: cfmMin,
      maxVal: cfmMax,
      setMin: setCfmMin,
      setMax: setCfmMax,
      sliderMin: 0,
      sliderMax: 1500,
      step: 5,
      unit: "CFM",
      specKey: "Air Delivery (CFM)",
      specMatch: /air delivery|cfm/i,
      placeholders: ["e.g. 24", "e.g. 110"],
    },
  ];

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {error ? (
        <p className="rounded-xl border border-crimson/25 bg-crimson/5 px-4 py-3 text-sm font-medium text-crimson">
          {error}
        </p>
      ) : null}

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "general", label: "General & Ranges" },
          { id: "specs", label: "Specs & Features", count: specRows.length },
          { id: "media", label: "Media & SEO" },
        ]}
      />

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className={cn("space-y-6", tab !== "general" && "hidden")}>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                Identity &amp; Placement
              </p>
              <h2 className="mt-1 font-display text-lg font-semibold text-ink">Basic Info</h2>
              <div className="mt-4 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Product name" required>
                    <Input
                      placeholder="e.g. AM-Screw VSD 30"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (!product) setSlug(slugify(e.target.value));
                      }}
                      required
                    />
                  </Field>
                  <Field label="SEO slug">
                    <Input
                      placeholder="seo-slug"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                    />
                  </Field>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Category" required>
                    <Select
                      value={categoryId}
                      onChange={(e) => {
                        setCategoryId(e.target.value);
                        setSubcategoryId("");
                      }}
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </Select>
                  </Field>
                  <Field label="Subcategory">
                    <Select value={subcategoryId} onChange={(e) => setSubcategoryId(e.target.value)}>
                      <option value="">None — category only</option>
                      {subs.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </Select>
                  </Field>
                </div>

                <Field label="Short description">
                  <Textarea
                    rows={2}
                    placeholder="Concise summary shown on catalog cards..."
                    value={shortDescription}
                    onChange={(e) => setShortDescription(e.target.value)}
                  />
                </Field>
                <Field label="Full description">
                  <Textarea
                    rows={4}
                    placeholder="Detailed engineering overview shown on the product page..."
                    value={fullDescription}
                    onChange={(e) => setFullDescription(e.target.value)}
                  />
                </Field>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm md:p-6">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Operating Envelope
                </p>
                <h2 className="mt-1 font-display text-lg font-semibold text-ink">
                  Product Ranges (Slider or Exact Input)
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Drag the min/max handles or type values directly. Updates sync automatically with
                  Technical Specs.
                </p>
              </div>

              <div className="mt-5 space-y-4">
                {rangeConfigs.map((r) => (
                  <RangeSlider
                    key={r.specKey}
                    title={r.title}
                    unit={r.unit}
                    min={r.sliderMin}
                    max={r.sliderMax}
                    step={r.step}
                    minValue={r.minVal}
                    maxValue={r.maxVal}
                    fromLabel={r.fromLabel}
                    toLabel={r.toLabel}
                    placeholders={r.placeholders}
                    onChange={(nextMin, nextMax) => {
                      r.setMin(nextMin);
                      r.setMax(nextMax);
                      syncSpec(r.specKey, r.specMatch, r.unit, nextMin, nextMax);
                    }}
                  />
                ))}
              </div>
            </section>
          </div>

          <div className={cn("space-y-6", tab !== "specs" && "hidden")}>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                    Data Sheet Table
                  </p>
                  <h2 className="mt-1 font-display text-lg font-semibold text-ink">
                    Technical Specifications
                  </h2>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-crimson/30 bg-crimson/5 px-3 py-1.5 text-xs font-semibold text-crimson transition hover:bg-crimson hover:text-white"
                  onClick={() => setSpecRows((rows) => [...rows, { key: "", value: "" }])}
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Row
                </button>
              </div>

              <div className="mt-4 space-y-2.5">
                {specRows.map((row, index) => (
                  <div key={index} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto] sm:items-center">
                    <Input
                      placeholder="Spec Key"
                      value={row.key}
                      onChange={(e) =>
                        setSpecRows((rows) =>
                          rows.map((r, i) => (i === index ? { ...r, key: e.target.value } : r))
                        )
                      }
                    />
                    <Input
                      placeholder="Spec Value"
                      value={row.value}
                      onChange={(e) =>
                        setSpecRows((rows) =>
                          rows.map((r, i) => (i === index ? { ...r, value: e.target.value } : r))
                        )
                      }
                    />
                    <button
                      type="button"
                      aria-label="Remove spec row"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-muted transition hover:border-crimson/40 hover:bg-crimson/5 hover:text-crimson"
                      onClick={() => setSpecRows((rows) => rows.filter((_, i) => i !== index))}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <Field label="Key Features & Benefits" hint="One feature per line">
                  <Textarea
                    rows={5}
                    placeholder="IE3 VSD motor&#10;Compact footprint&#10;Low noise enclosure"
                    value={features}
                    onChange={(e) => setFeatures(e.target.value)}
                  />
                </Field>
              </div>
            </section>
          </div>

          <div className={cn("space-y-6", tab !== "media" && "hidden")}>
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                Assets
              </p>
              <h2 className="mt-1 font-display text-lg font-semibold text-ink">
                Media &amp; Datasheet
              </h2>
              <div className="mt-4 space-y-4">
                {product?.image_url ? (
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image_url}
                      alt={product.name || "Product preview"}
                      className="h-44 w-full object-cover"
                    />
                  </div>
                ) : null}
                <FileUpload
                  name="primary_image"
                  accept="image/*"
                  label="Primary image"
                  hint="JPG / PNG / WebP · max 5MB"
                />
                <FileUpload
                  name="datasheet"
                  accept="application/pdf"
                  label="Datasheet PDF"
                  hint="PDF · max 10MB"
                />
                {product?.datasheet_url ? (
                  <a
                    href={product.datasheet_url}
                    className="inline-block text-xs font-semibold text-crimson hover:underline"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View current datasheet PDF →
                  </a>
                ) : null}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                Search Optimization
              </p>
              <h2 className="mt-1 font-display text-lg font-semibold text-ink">SEO Metadata</h2>
              <div className="mt-4 space-y-4">
                <Field label={`Meta title (${metaTitle.length}/60)`}>
                  <Input
                    value={metaTitle}
                    onChange={(e) => setMetaTitle(e.target.value)}
                    placeholder="Meta title"
                  />
                </Field>
                <Field label={`Meta description (${metaDescription.length}/160)`}>
                  <Textarea
                    rows={3}
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value)}
                    placeholder="Meta description"
                  />
                </Field>
              </div>
            </section>
          </div>
        </div>

        <div className="space-y-5 lg:col-span-4 lg:sticky lg:top-6">
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
            <div className="space-y-4 p-5">
              <h2 className="font-display text-lg font-semibold text-ink">Publish &amp; Status</h2>
              <div className="space-y-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                <Toggle checked={isActive} onChange={setIsActive} label="Active (visible on site)" />
                <Toggle checked={isFeatured} onChange={setIsFeatured} label="Featured on Home Page" />
                <Toggle checked={oilFree} onChange={setOilFree} label="Oil-Free Technology" />
              </div>

              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-xs">
                <p className="font-semibold uppercase tracking-wider text-muted">Range Summary</p>
                <div className="mt-2 space-y-1.5">
                  <div className="flex justify-between">
                    <span className="text-muted">Power</span>
                    <span className="font-semibold text-ink">
                      {formatUnitRange(hpMin, hpMax, "HP") || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Pressure</span>
                    <span className="font-semibold text-ink">
                      {formatUnitRange(pressureMin, pressureMax, "Bar") || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">Air Delivery</span>
                    <span className="font-semibold text-ink">
                      {formatUnitRange(cfmMin, cfmMax, "CFM") || "—"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={pending}
                  className="w-full rounded-xl bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-deep disabled:opacity-60"
                >
                  {pending ? "Saving…" : product ? "Update Product" : "Create Product"}
                </button>
                <Link
                  href="/admin/products"
                  className="w-full rounded-xl border border-slate-200 bg-white px-5 py-2 text-center text-xs font-semibold text-muted transition hover:border-slate-300 hover:text-ink"
                >
                  Cancel
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}
