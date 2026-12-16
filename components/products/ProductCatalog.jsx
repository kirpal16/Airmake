"use client";

import { useMemo, useState } from "react";
import {
  Cog,
  Droplets,
  Gauge,
  LayoutGrid,
  List,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Wind,
  Wrench,
} from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import EmptyState from "@/components/ui/EmptyState";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";
import { matchesHpFilter } from "@/lib/productSpecs";
import { cn } from "@/lib/utils";

const categoryIcons = {
  "rotary-screw-compressors": Cog,
  "reciprocating-piston-compressors": Wind,
  "oil-free-compressors": ShieldCheck,
  "high-pressure-centrifugal": Gauge,
  "air-dryers-line-filters": Droplets,
  "spare-parts-lubricants": Wrench,
};

export default function ProductCatalog({
  products = [],
  categories = [],
  initialCategory = "",
  initialSubcategory = "",
  lockCategory = false,
}) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const [subcategory, setSubcategory] = useState(initialSubcategory);
  const [oilFree, setOilFree] = useState("all");
  const [hpMin, setHpMin] = useState("");
  const [hpMax, setHpMax] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [view, setView] = useState("grid");

  const selectedCat = categories.find((c) => c.slug === category);
  const subs = selectedCat?.subcategories || [];

  const categoryCounts = useMemo(() => {
    const map = {};
    for (const p of products) {
      const slug = p.category?.slug;
      if (slug) map[slug] = (map[slug] || 0) + 1;
    }
    return map;
  }, [products]);

  const filtered = useMemo(() => {
    const list = products.filter((p) => {
      const specsText =
        p.specs && typeof p.specs === "object" ? Object.values(p.specs).join(" ") : "";
      const hay =
        `${p.name} ${p.short_description || ""} ${p.category?.name || ""} ${p.subcategory?.name || ""} ${specsText}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (category && p.category?.slug !== category) return false;
      if (subcategory && p.subcategory?.slug !== subcategory) return false;
      if (oilFree === "yes" && !p.oil_free) return false;
      if (oilFree === "no" && p.oil_free) return false;
      if (!matchesHpFilter(p, hpMin, hpMax)) return false;
      return true;
    });

    if (sortBy === "name-asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === "hp-asc") {
      return [...list].sort(
        (a, b) => (Number(a.hp_min) || 0) - (Number(b.hp_min) || 0)
      );
    }
    if (sortBy === "featured") {
      return [...list].sort((a, b) => Number(Boolean(b.is_featured)) - Number(Boolean(a.is_featured)));
    }
    return list;
  }, [products, q, category, subcategory, oilFree, hpMin, hpMax, sortBy]);

  const hasFilters = Boolean(
    q ||
      (!lockCategory && category) ||
      (!initialSubcategory && subcategory) ||
      oilFree !== "all" ||
      hpMin ||
      hpMax
  );

  function resetFilters() {
    setQ("");
    if (!lockCategory) setCategory(initialCategory);
    if (!initialSubcategory) setSubcategory("");
    setOilFree("all");
    setHpMin("");
    setHpMax("");
  }

  return (
    <div className="space-y-6">
      {!lockCategory && categories.length ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              Browse by Category
            </p>
            <span className="text-xs text-muted">
              {categories.length} product lines
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory("");
                setSubcategory("");
              }}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition",
                !category
                  ? "border-crimson bg-crimson text-white shadow-sm"
                  : "border-slate-200 bg-slate-50 text-ink hover:border-crimson/40 hover:bg-white"
              )}
            >
              <span>All Products</span>
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px]",
                  !category ? "bg-white/20 text-white" : "bg-slate-200 text-muted"
                )}
              >
                {products.length}
              </span>
            </button>

            {categories.map((cat) => {
              const Icon = categoryIcons[cat.slug] || Cog;
              const active = category === cat.slug;
              const count = categoryCounts[cat.slug] || 0;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    setCategory(cat.slug);
                    setSubcategory("");
                  }}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition",
                    active
                      ? "border-crimson bg-crimson text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-ink hover:border-crimson/40 hover:bg-white"
                  )}
                >
                  <Icon className={cn("h-3.5 w-3.5", active ? "text-white" : "text-crimson")} />
                  <span>{cat.name}</span>
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px]",
                      active ? "bg-white/20 text-white" : "bg-slate-200 text-muted"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {subs.length ? (
            <div className="mt-4 border-t border-slate-100 pt-3.5">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                {selectedCat?.name} — Subcategories
              </p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSubcategory("")}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition",
                    !subcategory
                      ? "border-carbon bg-carbon text-white"
                      : "border-slate-200 bg-white text-muted hover:border-crimson/40 hover:text-ink"
                  )}
                >
                  All
                </button>
                {subs.map((sub) => {
                  const active = subcategory === sub.slug;
                  return (
                    <button
                      key={sub.slug}
                      type="button"
                      onClick={() => setSubcategory(active ? "" : sub.slug)}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium transition",
                        active
                          ? "border-carbon bg-carbon text-white"
                          : "border-slate-200 bg-white text-muted hover:border-crimson/40 hover:text-ink"
                      )}
                    >
                      {sub.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      ) : null}

      {lockCategory && subs.length && !initialSubcategory ? (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
            Subcategory:
          </span>
          <button
            type="button"
            onClick={() => setSubcategory("")}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition",
              !subcategory
                ? "border-crimson bg-crimson text-white"
                : "border-slate-200 bg-slate-50 text-ink hover:border-crimson/40"
            )}
          >
            All
          </button>
          {subs.map((sub) => {
            const active = subcategory === sub.slug;
            return (
              <button
                key={sub.slug}
                type="button"
                onClick={() => setSubcategory(active ? "" : sub.slug)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition",
                  active
                    ? "border-crimson bg-crimson text-white"
                    : "border-slate-200 bg-slate-50 text-ink hover:border-crimson/40"
                )}
              >
                {sub.name}
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <Field label="Search" className="sm:col-span-2 lg:col-span-4">
            <SearchInput
              placeholder="Search model, HP, CFM…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="Search products"
            />
          </Field>

          <Field label="HP Range" className="lg:col-span-3">
            <div className="grid grid-cols-2 gap-2">
              <Input
                type="number"
                min="0"
                placeholder="Min HP"
                value={hpMin}
                onChange={(e) => setHpMin(e.target.value)}
                aria-label="Minimum HP"
              />
              <Input
                type="number"
                min="0"
                placeholder="Max HP"
                value={hpMax}
                onChange={(e) => setHpMax(e.target.value)}
                aria-label="Maximum HP"
              />
            </div>
          </Field>

          <Field label="Lubrication" className="lg:col-span-3">
            <Select
              value={oilFree}
              onChange={(e) => setOilFree(e.target.value)}
              aria-label="Filter by lubrication"
            >
              <option value="all">All lubrication types</option>
              <option value="yes">Oil-free only</option>
              <option value="no">Oil-lubricated only</option>
            </Select>
          </Field>

          <Field label="Sort" className="lg:col-span-2">
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured first</option>
              <option value="hp-asc">HP range</option>
              <option value="name-asc">Name (A–Z)</option>
            </Select>
          </Field>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
          <div className="flex items-center gap-2 text-xs text-muted">
            <SlidersHorizontal className="h-3.5 w-3.5 text-crimson" />
            <span>
              Showing{" "}
              <span className="font-display font-semibold text-ink">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "model" : "models"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {hasFilters ? (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:border-crimson/50 hover:text-crimson"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            ) : null}

            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Grid view"
                className={cn(
                  "rounded-md p-1.5 transition",
                  view === "grid" ? "bg-white text-crimson shadow-sm" : "text-muted hover:text-ink"
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="List view"
                className={cn(
                  "rounded-md p-1.5 transition",
                  view === "list" ? "bg-white text-crimson shadow-sm" : "text-muted hover:text-ink"
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {filtered.length ? (
        view === "list" ? (
          <div className="space-y-4">
            {filtered.map((product) => (
              <ProductCard key={product.id || product.slug} product={product} view="list" />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard key={product.id || product.slug} product={product} view="grid" />
            ))}
          </div>
        )
      ) : (
        <EmptyState
          title="No products match your filters"
          description="Try resetting filters or contact our Ahmedabad sales team for a custom configuration."
        />
      )}
    </div>
  );
}
