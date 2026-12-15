"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { adminDeleteContact, adminUpdateContactStatus } from "@/app/actions/admin";
import DataTable from "@/components/ui/DataTable";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { toCsv } from "@/lib/utils";

export default function ContactsManager({ rows = [] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");
  const [pending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const hay = `${r.full_name} ${r.email} ${r.company_name} ${r.inquiry_type} ${r.product_interest}`.toLowerCase();
      if (q && !hay.includes(q.toLowerCase())) return false;
      if (status && r.status !== status) return false;
      return true;
    });
  }, [rows, q, status]);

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
          <p className="font-semibold">{row.full_name}</p>
          <p className="text-xs text-muted">{row.email}</p>
        </div>
      ),
    },
    {
      key: "inquiry_type",
      header: "Type",
      cell: (row) => (
        <div>
          <p>{row.inquiry_type}</p>
          <p className="text-xs text-muted">{row.product_interest || "—"}</p>
        </div>
      ),
    },
    {
      key: "message",
      header: "Message",
      className: "max-w-xs",
      cell: (row) => <p className="line-clamp-2 text-muted">{row.message || "—"}</p>,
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
      header: "Notes / actions",
      cell: (row) => (
        <div className="min-w-[180px] space-y-2">
          <Textarea
            className="min-h-[64px]"
            defaultValue={row.admin_notes || ""}
            placeholder="Admin notes"
            onBlur={(e) =>
              startTransition(async () => {
                await adminUpdateContactStatus(row.id, row.status, e.target.value);
                router.refresh();
              })
            }
          />
          <button
            type="button"
            className="text-sm font-semibold text-crimson"
            onClick={() =>
              startTransition(async () => {
                await adminDeleteContact(row.id);
                router.refresh();
              })
            }
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <DataTable
        columns={columns}
        rows={filtered}
        empty="No leads yet"
        toolbar={
          <div className="flex w-full flex-wrap items-end gap-3">
            <Field label="Search" className="min-w-[200px] flex-1">
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" />
            </Field>
            <Field label="Status" className="w-44">
              <Select value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="">All statuses</option>
                {["New", "In Progress", "Quoted", "Closed"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </Field>
            <button
              type="button"
              onClick={exportCsv}
              className="rounded-lg bg-carbon px-4 py-2.5 text-sm font-semibold text-white"
            >
              Export CSV
            </button>
          </div>
        }
      />
    </div>
  );
}
