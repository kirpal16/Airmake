"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, RotateCcw, Wrench } from "lucide-react";
import { adminUpdateServiceStatus } from "@/app/actions/admin";
import DataTable from "@/components/ui/DataTable";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";
import StatCard from "@/components/ui/StatCard";

export default function ServicesAdmin({ rows = [] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [pending, startTransition] = useTransition();

  const stats = useMemo(() => {
    return {
      total: rows.length,
      open: rows.filter((r) => r.status === "Open" || r.status === "In Progress").length,
      resolved: rows.filter((r) => r.status === "Resolved" || r.status === "Closed").length,
    };
  }, [rows]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const hay = `${r.customer_name} ${r.email} ${r.service_type} ${r.compressor_model} ${r.issue_description}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (status && r.status !== status) return false;
      return true;
    });
  }, [rows, q, status]);

  const hasFilters = Boolean(q || status);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Tickets" value={stats.total} icon={Wrench} />
        <StatCard label="Open / Active" value={stats.open} icon={Clock} />
        <StatCard label="Resolved / Closed" value={stats.resolved} icon={CheckCircle2} />
      </div>

      <DataTable
        columns={[
          {
            key: "customer_name",
            header: "Customer",
            cell: (row) => (
              <div>
                <p className="font-display font-semibold text-ink">{row.customer_name}</p>
                <p className="text-xs text-muted">{row.email}</p>
              </div>
            ),
          },
          {
            key: "service_type",
            header: "Ticket",
            cell: (row) => (
              <div>
                <p className="font-medium text-ink">{row.service_type}</p>
                <p className="text-xs text-muted">{row.compressor_model || "—"}</p>
              </div>
            ),
          },
          {
            key: "issue_description",
            header: "Issue",
            className: "max-w-sm",
            cell: (row) => (
              <p className="line-clamp-2 text-xs leading-relaxed text-muted">
                {row.issue_description || "—"}
              </p>
            ),
          },
          {
            key: "status",
            header: "Status",
            cell: (row) => (
              <Select
                defaultValue={row.status}
                disabled={pending}
                className="min-w-[130px]"
                onChange={(e) =>
                  startTransition(async () => {
                    await adminUpdateServiceStatus(row.id, e.target.value);
                    router.refresh();
                  })
                }
              >
                {["Open", "In Progress", "Resolved", "Closed"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            ),
          },
        ]}
        rows={filtered}
        empty="No service tickets match your filters."
        toolbar={
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid flex-1 gap-3 sm:grid-cols-2">
              <SearchInput
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search customer, model, issue…"
                aria-label="Search service tickets"
              />
              <Select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                aria-label="Filter by ticket status"
              >
                <option value="">All statuses</option>
                {["Open", "In Progress", "Resolved", "Closed"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>
            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <span className="text-xs text-muted">
                <span className="font-display font-semibold text-ink">{filtered.length}</span>{" "}
                {filtered.length === 1 ? "ticket" : "tickets"}
              </span>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setQ("");
                    setStatus("");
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
