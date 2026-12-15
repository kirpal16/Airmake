"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { adminUpdateServiceStatus } from "@/app/actions/admin";
import DataTable from "@/components/ui/DataTable";
import Select from "@/components/ui/Select";

export default function ServicesAdmin({ rows = [] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <DataTable
      columns={[
        {
          key: "customer_name",
          header: "Customer",
          cell: (row) => (
            <div>
              <p className="font-semibold">{row.customer_name}</p>
              <p className="text-xs text-muted">{row.email}</p>
            </div>
          ),
        },
        {
          key: "service_type",
          header: "Ticket",
          cell: (row) => (
            <div>
              <p>{row.service_type}</p>
              <p className="text-xs text-muted">{row.compressor_model || "—"}</p>
            </div>
          ),
        },
        {
          key: "issue_description",
          header: "Issue",
          className: "max-w-sm",
          cell: (row) => <p className="line-clamp-2 text-muted">{row.issue_description}</p>,
        },
        {
          key: "status",
          header: "Status",
          cell: (row) => (
            <Select
              defaultValue={row.status}
              disabled={pending}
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
      rows={rows}
      empty="No service tickets yet."
    />
  );
}
