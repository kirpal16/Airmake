"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useTransition } from "react";
import { CheckCircle2, FolderTree, Layers, Pencil, Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  adminDeleteCategory,
  adminDeleteSubcategory,
  adminSaveCategory,
  adminSaveSubcategory,
} from "@/app/actions/admin";
import ConfirmModal from "@/components/ui/ConfirmModal";
import DataTable from "@/components/ui/DataTable";
import Field from "@/components/ui/Field";
import IconButton from "@/components/ui/IconButton";
import Input from "@/components/ui/Input";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";
import StatCard from "@/components/ui/StatCard";
import Tabs from "@/components/ui/Tabs";
import Textarea from "@/components/ui/Textarea";
import Toggle from "@/components/ui/Toggle";
import { slugify } from "@/lib/utils";

const emptyCat = {
  id: "",
  name: "",
  slug: "",
  description: "",
  meta_title: "",
  meta_description: "",
  seo_keywords: "",
  sort_order: 0,
  is_active: true,
};

const emptySub = {
  id: "",
  category_id: "",
  name: "",
  slug: "",
  description: "",
  meta_title: "",
  meta_description: "",
  sort_order: 0,
  is_active: true,
};

export default function CategoryManager({ tree = [] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [tab, setTab] = useState("hierarchy");
  const [q, setQ] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [catForm, setCatForm] = useState(emptyCat);
  const [subForm, setSubForm] = useState({
    ...emptySub,
    category_id: tree[0]?.id || "",
  });
  const [confirm, setConfirm] = useState(null);

  function refresh(msg) {
    setMessage(msg || "");
    router.refresh();
  }

  const flatRows = useMemo(() => {
    return tree.flatMap((cat) => [
      {
        id: cat.id,
        kind: "Category",
        name: cat.name,
        slug: cat.slug,
        parent: "—",
        active: cat.is_active !== false,
        isSub: false,
        raw: cat,
      },
      ...(cat.subcategories || []).map((sub) => ({
        id: sub.id,
        kind: "Subcategory",
        name: sub.name,
        slug: sub.slug,
        parent: cat.name,
        active: sub.is_active !== false,
        isSub: true,
        categoryId: cat.id,
        raw: { ...sub, category_id: cat.id },
      })),
    ]);
  }, [tree]);

  const stats = useMemo(() => {
    const totalSubs = flatRows.filter((r) => r.isSub).length;
    const activeCount = flatRows.filter((r) => r.active).length;
    return { categories: tree.length, subcategories: totalSubs, active: activeCount };
  }, [tree, flatRows]);

  const filtered = useMemo(() => {
    return flatRows.filter((r) => {
      const hay = `${r.name} ${r.slug} ${r.parent}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (typeFilter === "category" && r.isSub) return false;
      if (typeFilter === "subcategory" && !r.isSub) return false;
      if (statusFilter === "active" && !r.active) return false;
      if (statusFilter === "inactive" && r.active) return false;
      return true;
    });
  }, [flatRows, q, typeFilter, statusFilter]);

  const hasFilters = Boolean(q || typeFilter !== "all" || statusFilter !== "all");

  function editRow(row) {
    if (row.isSub) {
      setSubForm({
        id: row.raw.id,
        category_id: row.raw.category_id || row.categoryId,
        name: row.raw.name || "",
        slug: row.raw.slug || "",
        description: row.raw.description || "",
        meta_title: row.raw.meta_title || "",
        meta_description: row.raw.meta_description || "",
        sort_order: row.raw.sort_order || 0,
        is_active: row.raw.is_active !== false,
      });
      setTab("subcategory");
    } else {
      setCatForm({
        id: row.raw.id,
        name: row.raw.name || "",
        slug: row.raw.slug || "",
        description: row.raw.description || "",
        meta_title: row.raw.meta_title || "",
        meta_description: row.raw.meta_description || "",
        seo_keywords: row.raw.seo_keywords || "",
        sort_order: row.raw.sort_order || 0,
        is_active: row.raw.is_active !== false,
      });
      setTab("category");
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Categories" value={stats.categories} icon={FolderTree} />
        <StatCard label="Subcategories" value={stats.subcategories} icon={Layers} />
        <StatCard label="Active Items" value={stats.active} icon={CheckCircle2} />
      </div>

      {message ? (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {message}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { id: "hierarchy", label: "Hierarchy", count: flatRows.length },
            { id: "category", label: catForm.id ? "Edit Category" : "Add Category" },
            { id: "subcategory", label: subForm.id ? "Edit Subcategory" : "Add Subcategory" },
          ]}
        />

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setCatForm(emptyCat);
              setTab("category");
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-sm transition hover:border-crimson/40 hover:text-crimson"
          >
            <Plus className="h-3.5 w-3.5 text-crimson" />
            New Category
          </button>
          <button
            type="button"
            onClick={() => {
              setSubForm({ ...emptySub, category_id: tree[0]?.id || "" });
              setTab("subcategory");
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-crimson px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-crimson-deep"
          >
            <Plus className="h-3.5 w-3.5" />
            New Subcategory
          </button>
        </div>
      </div>

      {tab === "hierarchy" ? (
        <DataTable
          columns={[
            {
              key: "kind",
              header: "Type",
              cell: (r) => (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    r.isSub ? "bg-slate-100 text-muted" : "bg-crimson/10 text-crimson"
                  }`}
                >
                  {r.kind}
                </span>
              ),
            },
            {
              key: "name",
              header: "Name",
              cell: (r) => (
                <div>
                  <p className="font-display font-semibold text-ink">{r.name}</p>
                  <p className="text-xs text-muted">/{r.slug}</p>
                </div>
              ),
            },
            {
              key: "parent",
              header: "Parent Category",
              cell: (r) => <span className="text-xs text-muted">{r.parent}</span>,
            },
            {
              key: "active",
              header: "Status",
              cell: (r) => (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                    r.active ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-muted"
                  }`}
                >
                  {r.active ? "Active" : "Inactive"}
                </span>
              ),
            },
            {
              key: "actions",
              header: "Actions",
              cell: (r) => (
                <div className="flex items-center gap-1">
                  <IconButton
                    icon={Pencil}
                    label="Edit"
                    variant="primary"
                    size="sm"
                    onClick={() => editRow(r)}
                  />
                  <IconButton
                    icon={Trash2}
                    label="Delete"
                    variant="danger"
                    size="sm"
                    onClick={() => setConfirm(r)}
                  />
                </div>
              ),
            },
          ]}
          rows={filtered}
          empty="No categories match your filters"
          toolbar={
            <div className="flex w-full flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="grid flex-1 gap-3 sm:grid-cols-3">
                <SearchInput
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search name or slug…"
                  aria-label="Search categories"
                />
                <Select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  aria-label="Filter by type"
                >
                  <option value="all">All types</option>
                  <option value="category">Categories only</option>
                  <option value="subcategory">Subcategories only</option>
                </Select>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label="Filter by status"
                >
                  <option value="all">All statuses</option>
                  <option value="active">Active only</option>
                  <option value="inactive">Inactive only</option>
                </Select>
              </div>
              <div className="flex items-center justify-between gap-3 lg:justify-end">
                <span className="text-xs text-muted">
                  <span className="font-display font-semibold text-ink">{filtered.length}</span>{" "}
                  {filtered.length === 1 ? "item" : "items"}
                </span>
                {hasFilters ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQ("");
                      setTypeFilter("all");
                      setStatusFilter("all");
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
      ) : null}

      {tab === "category" ? (
        <form
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData();
            Object.entries(catForm).forEach(([k, v]) => {
              if (k === "is_active") return;
              if (v !== "" && v != null) fd.set(k, String(v));
            });
            fd.set("is_active", catForm.is_active ? "true" : "false");
            startTransition(async () => {
              const res = await adminSaveCategory(fd);
              if (res.ok) {
                setCatForm(emptyCat);
                setTab("hierarchy");
              }
              refresh(res.ok ? (catForm.id ? "Category updated" : "Category saved") : res.error);
            });
          }}
        >
          <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                Top-Level Category
              </p>
              <h2 className="mt-0.5 font-display text-lg font-semibold text-ink">
                {catForm.id ? "Edit category" : "Create category"}
              </h2>
            </div>
            {catForm.id ? (
              <button
                type="button"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-muted transition hover:text-ink"
                onClick={() => setCatForm(emptyCat)}
              >
                Clear Form
              </button>
            ) : null}
          </div>

          <div className="space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" required>
                <Input
                  value={catForm.name}
                  onChange={(e) =>
                    setCatForm((s) => ({
                      ...s,
                      name: e.target.value,
                      slug: s.id ? s.slug : slugify(e.target.value),
                    }))
                  }
                  placeholder="e.g. Rotary Screw Compressors"
                  required
                />
              </Field>
              <Field label="Slug">
                <Input
                  value={catForm.slug}
                  onChange={(e) => setCatForm((s) => ({ ...s, slug: e.target.value }))}
                  placeholder="rotary-screw-compressors"
                />
              </Field>
            </div>
            <Field label="Description">
              <Textarea
                rows={3}
                value={catForm.description}
                onChange={(e) => setCatForm((s) => ({ ...s, description: e.target.value }))}
                placeholder="Category overview shown on landing pages..."
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Meta title">
                <Input
                  value={catForm.meta_title}
                  onChange={(e) => setCatForm((s) => ({ ...s, meta_title: e.target.value }))}
                />
              </Field>
              <Field label="SEO keywords">
                <Input
                  value={catForm.seo_keywords}
                  onChange={(e) => setCatForm((s) => ({ ...s, seo_keywords: e.target.value }))}
                />
              </Field>
            </div>
            <Field label="Meta description">
              <Input
                value={catForm.meta_description}
                onChange={(e) => setCatForm((s) => ({ ...s, meta_description: e.target.value }))}
              />
            </Field>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <Toggle
                checked={catForm.is_active}
                onChange={(v) => setCatForm((s) => ({ ...s, is_active: v }))}
                label="Active (visible in navigation & catalog)"
              />
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setTab("hierarchy")}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-muted transition hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={pending}
                  className="rounded-xl bg-crimson px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-deep disabled:opacity-60"
                >
                  {pending ? "Saving…" : catForm.id ? "Update Category" : "Save Category"}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : null}

      {tab === "subcategory" ? (
        <form
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData();
            Object.entries(subForm).forEach(([k, v]) => {
              if (k === "is_active") return;
              if (v !== "" && v != null) fd.set(k, String(v));
            });
            fd.set("is_active", subForm.is_active ? "true" : "false");
            startTransition(async () => {
              const res = await adminSaveSubcategory(fd);
              if (res.ok) {
                setSubForm({ ...emptySub, category_id: tree[0]?.id || "" });
                setTab("hierarchy");
              }
              refresh(
                res.ok
                  ? subForm.id
                    ? "Subcategory updated"
                    : "Subcategory saved"
                  : res.error
              );
            });
          }}
        >
          <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                Child Classification
              </p>
              <h2 className="mt-0.5 font-display text-lg font-semibold text-ink">
                {subForm.id ? "Edit subcategory" : "Create subcategory"}
              </h2>
            </div>
            {subForm.id ? (
              <button
                type="button"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-muted transition hover:text-ink"
                onClick={() => setSubForm({ ...emptySub, category_id: tree[0]?.id || "" })}
              >
                Clear Form
              </button>
            ) : null}
          </div>

          <div className="space-y-4 p-6">
            <Field label="Parent category" required>
              <Select
                value={subForm.category_id}
                onChange={(e) => setSubForm((s) => ({ ...s, category_id: e.target.value }))}
              >
                {tree.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" required>
                <Input
                  value={subForm.name}
                  onChange={(e) =>
                    setSubForm((s) => ({
                      ...s,
                      name: e.target.value,
                      slug: s.id ? s.slug : slugify(e.target.value),
                    }))
                  }
                  placeholder="e.g. VSD / Variable Speed"
                  required
                />
              </Field>
              <Field label="Slug">
                <Input
                  value={subForm.slug}
                  onChange={(e) => setSubForm((s) => ({ ...s, slug: e.target.value }))}
                  placeholder="vsd-variable-speed"
                />
              </Field>
            </div>
            <Field label="Description">
              <Textarea
                rows={3}
                value={subForm.description}
                onChange={(e) => setSubForm((s) => ({ ...s, description: e.target.value }))}
                placeholder="Subcategory description..."
              />
            </Field>
            <Field label="Meta title">
              <Input
                value={subForm.meta_title}
                onChange={(e) => setSubForm((s) => ({ ...s, meta_title: e.target.value }))}
              />
            </Field>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
              <Toggle
                checked={subForm.is_active}
                onChange={(v) => setSubForm((s) => ({ ...s, is_active: v }))}
                label="Active (visible in navigation & catalog)"
              />
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setTab("hierarchy")}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-muted transition hover:text-ink"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={pending}
                  className="rounded-xl bg-crimson px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-deep disabled:opacity-60"
                >
                  {pending ? "Saving…" : subForm.id ? "Update Subcategory" : "Save Subcategory"}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : null}

      <ConfirmModal
        open={Boolean(confirm)}
        title={confirm?.isSub ? "Delete subcategory?" : "Delete category?"}
        description={
          confirm
            ? `Delete “${confirm.name}”? Items with products assigned cannot be deleted.`
            : ""
        }
        confirmLabel="Delete"
        loading={pending}
        onCancel={() => setConfirm(null)}
        onConfirm={() => {
          if (!confirm) return;
          startTransition(async () => {
            const res = confirm.isSub
              ? await adminDeleteSubcategory(confirm.id)
              : await adminDeleteCategory(confirm.id);
            setConfirm(null);
            refresh(res.ok ? "Deleted" : res.error);
          });
        }}
      />
    </div>
  );
}
