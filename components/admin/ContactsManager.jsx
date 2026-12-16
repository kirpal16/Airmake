"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, Download, FileText, MessageSquare, RotateCcw, Trash2 } from "lucide-react";
import { adminDeleteContact, adminUpdateContactStatus } from "@/app/actions/admin";
import DataTable from "@/components/ui/DataTable";
import SearchInput from "@/components/ui/SearchInput";
import Select from "@/components/ui/Select";
import StatCard from "@/components/ui/StatCard";
import Textarea from "@/components/ui/Textarea";
import { toCsv } from "@/lib/utils";

export default function ContactsManager({ rows = [] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [pending, startTransition] = useTransition();

  const stats = useMemo(() => {
    return {
      total: rows.length,
      newCount: rows.filter((r) => r.status === "New").length,
      quoted: rows.filter((r) => r.status === "Quoted").length,
      closed: rows.filter((r) => r.status === "Closed").length,
    };
  }, [rows]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const hay = `${r.full_name} ${r.email} ${r.company_name} ${r.inquiry_type} ${r.product_interest}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (status && r.status !== status) return false;
      return true;
    });
  }, [rows, q, status]);

  const hasFilters = Boolean(q || status);

  function exportCsv() {
    const csv = toCsv(filtered, [
      "full_name",
      "company_name",
      "email",
      "phone",
      "inquiry_type",
      "product_interest",
      "message",
      "status",
      "created_at",
    ]);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "airmake-contacts.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  const columns = [
    {
      key: "full_name",
      header: "Lead",
      cell: (row) => (
        <div>
          <p className="font-display font-semibold text-ink">{row.full_name}</p>
          <p className="text-xs text-muted">{row.email}</p>
        </div>
      ),
    },
    {
      key: "inquiry_type",
      header: "Type",
      cell: (row) => (
        <div>
          <p className="font-medium text-ink">{row.inquiry_type}</p>
          <p className="text-xs text-muted">{row.product_interest || "—"}</p>
        </div>
      ),
    },
    {
      key: "message",
      header: "Message",
      className: "max-w-xs",
      cell: (row) => <p className="line-clamp-2 text-xs leading-relaxed text-muted">{row.message || "—"}</p>,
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
              await adminUpdateContactStatus(row.id, e.target.value, row.admin_notes);
              router.refresh();
            })
          }
        >
          {["New", "In Progress", "Quoted", "Closed"].map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      ),
    },
    {
      key: "notes",
      header: "Notes / Actions",
      cell: (row) => (
        <div className="min-w-[200px] space-y-2">
          <Textarea
            className="min-h-[60px] text-xs"
            defaultValue={row.admin_notes || ""}
            placeholder="Admin notes…"
            onBlur={(e) =>
              startTransition(async () => {
                await adminUpdateContactStatus(row.id, row.status, e.target.value);
                router.refresh();
              })
            }
          />
          <button
            type="button"
            className="inline-flex items-center gap-1 text-xs font-semibold text-crimson transition hover:text-crimson-deep"
            onClick={() =>
              startTransition(async () => {
                await adminDeleteContact(row.id);
                router.refresh();
              })
            }
          >
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Leads" value={stats.total} icon={MessageSquare} />
        <StatCard label="New Inquiries" value={stats.newCount} icon={Clock} />
        <StatCard label="Quoted" value={stats.quoted} icon={FileText} />
        <StatCard label="Closed" value={stats.closed} icon={CheckCircle2} />
      </div>

      <DataTable
        columns={columns}
        rows={filtered}
        empty="No leads match your filters"
        toolbar={
          <div className="flex w-full flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="grid flex-1 gap-3 sm:grid-cols-2">
              <SearchInput
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search name, email, product…"
                aria-label="Search contacts"
              />
              <Select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                aria-label="Filter by status"
              >
                <option value="">All statuses</option>
                {["New", "In Progress", "Quoted", "Closed"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2.5 lg:justify-end">
              {hasFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setQ("");
                    setStatus("");
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-ink transition hover:border-crimson/50 hover:text-crimson"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              ) : null}
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1.5 rounded-xl bg-carbon px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-crimson"
              >
                <Download className="h-3.5 w-3.5" />
                Export CSV ({filtered.length})
              </button>
            </div>
          </div>
        }
      />
    </div>
  );
}
