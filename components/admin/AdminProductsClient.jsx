"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Eye, Package, Pencil, RotateCcw, ShieldCheck, Star } from "lucide-react";
import DeleteProductButton from "@/components/admin/DeleteProductButton";
import DataTable from "@/components/ui/DataTable";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";
import StatCard from "@/components/ui/StatCard";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatCfmRange, formatHpRange, formatPressureRange } from "@/lib/productSpecs";

export default function AdminProductsClient({ products = [] }) {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("all");

  const categories = useMemo(
    () =>
      [
        ...new Set(products.map((p) => p.category?.name).filter(Boolean)),
      ].sort(),
    [products]
  );

  const stats = useMemo(() => {
    return {
      total: products.length,
      active: products.filter((p) => p.is_active !== false).length,
      featured: products.filter((p) => p.is_featured).length,
      oilFree: products.filter((p) => p.oil_free).length,
    };
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const hay = `${p.name} ${p.slug} ${p.category?.name || ""} ${p.subcategory?.name || ""}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (category && p.category?.name !== category) return false;
      if (status === "active" && p.is_active === false) return false;
      if (status === "draft" && p.is_active !== false) return false;
      if (status === "featured" && !p.is_featured) return false;
      return true;
    });
  }, [products, q, category, status]);

  const hasFilters = Boolean(q || category || status !== "all");

  const columns = [
    {
      key: "name",
      header: "Product",
      cell: (p) => (
        <div className="flex items-center gap-3">
          {p.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.image_url}
              alt=""
              className="h-11 w-11 shrink-0 rounded-xl border border-slate-200 object-cover"
            />
          ) : (
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-muted">
              <Package className="h-4 w-4" />
            </div>
          )}
          <div>
            <p className="font-display font-semibold text-ink">{p.name}</p>
            <p className="text-xs text-muted">/{p.slug}</p>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      cell: (p) => (
        <div className="text-xs">
          <p className="font-medium text-ink">{p.category?.name || "—"}</p>
          {p.subcategory?.name ? (
            <p className="mt-0.5 text-muted">{p.subcategory.name}</p>
          ) : null}
        </div>
      ),
    },
    {
      key: "ranges",
      header: "Operating Ranges",
      cell: (p) => {
        const hp = formatHpRange(p);
        const bar = formatPressureRange(p);
        const cfm = formatCfmRange(p);
        return (
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-ink">
              <span className="text-muted">HP </span>
              {hp || "—"}
            </span>
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-ink">
              <span className="text-muted">Bar </span>
              {bar || "—"}
            </span>
            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-ink">
              <span className="text-muted">CFM </span>
              {cfm || "—"}
            </span>
          </div>
        );
      },
    },
    {
      key: "status",
      header: "Status",
      cell: (p) => (
        <span className="inline-flex flex-wrap gap-1">
          <StatusBadge
            label={p.is_active !== false ? "Active" : "Draft"}
            tone={p.is_active !== false ? "success" : "neutral"}
          />
          {p.is_featured ? <StatusBadge label="Featured" tone="accent" /> : null}
          {p.oil_free ? <StatusBadge label="Oil-Free" tone="warning" /> : null}
        </span>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      cell: (p) => (
        <div className="flex items-center gap-1">
          <Link
            href={`/admin/products/${p.id}/edit`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-crimson transition hover:bg-crimson/10"
            aria-label="Edit"
            title="Edit"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/products/${p.slug}`}
            target="_blank"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-muted transition hover:bg-slate-100 hover:text-ink"
            aria-label="View live"
            title="View live"
          >
            <Eye className="h-3.5 w-3.5" />
          </Link>
          <DeleteProductButton id={p.id} name={p.name} />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Products" value={stats.total} icon={Package} />
        <StatCard label="Active Listings" value={stats.active} icon={CheckCircle2} />
        <StatCard label="Featured Models" value={stats.featured} icon={Star} />
        <StatCard label="Oil-Free Models" value={stats.oilFree} icon={ShieldCheck} />
      </div>

      <DataTable
        columns={columns}
        rows={filtered}
        empty="No products match your current filters"
        toolbar={
          <div className="flex w-full flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="grid flex-1 gap-3 sm:grid-cols-3">
              <SearchInput
                placeholder="Search product name or slug…"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                aria-label="Search admin products"
              />
              <Select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
              <Select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="all">All statuses</option>
                <option value="active">Active only</option>
                <option value="draft">Drafts only</option>
                <option value="featured">Featured only</option>
              </Select>
            </div>
            <div className="flex items-center justify-between gap-3 lg:justify-end">
              <span className="text-xs text-muted">
                <span className="font-display font-semibold text-ink">{filtered.length}</span> of{" "}
                {products.length} products
              </span>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setQ("");
                    setCategory("");
                    setStatus("all");
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:border-crimson/50 hover:text-crimson"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              ) : null}
            </div>
          </div>
        }
      />
    </div>
  );
}
