"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { adminSaveDealer, adminUpdateDealerApplication } from "@/app/actions/admin";
import DataTable from "@/components/ui/DataTable";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

export default function DealersAdmin({ dealers = [], applications = [] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="space-y-8">
      <form
        className="panel-card space-y-4 p-5 md:p-6"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          fd.set("is_active", "true");
          startTransition(async () => {
            await adminSaveDealer(fd);
            e.currentTarget.reset();
            router.refresh();
          });
        }}
      >
        <h2 className="font-display text-lg font-semibold">Add authorized dealer</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Company" required>
            <Input name="company_name" required placeholder="Company" />
          </Field>
          <Field label="Contact">
            <Input name="contact_person" placeholder="Contact" />
          </Field>
          <Field label="Email">
            <Input name="email" placeholder="Email" />
          </Field>
          <Field label="Phone">
            <Input name="phone" placeholder="Phone" />
          </Field>
          <Field label="City">
            <Input name="city" placeholder="City" />
          </Field>
          <Field label="State">
            <Input name="state" placeholder="State" defaultValue="Gujarat" />
          </Field>
          <Field label="Pincode">
            <Input name="pincode" placeholder="Pincode" />
          </Field>
          <Field label="Services" hint="Comma separated">
            <Input name="services" placeholder="Sales, Spares, Service" />
          </Field>
        </div>
        <Field label="Address">
          <Input name="address" placeholder="Address" />
        </Field>
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-crimson px-4 py-2.5 text-sm font-semibold text-white"
        >
          Save dealer
        </button>
      </form>

      <DataTable
        columns={[
          {
            key: "company_name",
            header: "Dealer",
            cell: (d) => (
              <div>
                <p className="font-semibold">{d.company_name}</p>
                <p className="text-xs text-muted">{d.contact_person}</p>
              </div>
            ),
          },
          {
            key: "city",
            header: "Location",
            cell: (d) => (
              <span>
                {d.city}, {d.state}
              </span>
            ),
          },
          { key: "phone", header: "Phone" },
          {
            key: "services",
            header: "Services",
            cell: (d) => (d.services || []).join(", "),
          },
        ]}
        rows={dealers}
        empty="No dealers yet"
        toolbar={<p className="text-sm font-semibold text-ink">Directory</p>}
      />

      <DataTable
        columns={[
          {
            key: "company_name",
            header: "Applicant",
            cell: (a) => (
              <div>
                <p className="font-semibold">{a.company_name}</p>
                <p className="text-xs text-muted">
                  {a.email} · {a.city}, {a.state}
                </p>
              </div>
            ),
          },
          {
            key: "status",
            header: "Status",
            cell: (a) => (
              <Select
                defaultValue={a.status}
                onChange={(e) =>
                  startTransition(async () => {
                    await adminUpdateDealerApplication(a.id, e.target.value);
                    router.refresh();
                  })
                }
              >
                {["Pending", "Approved", "Rejected"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            ),
          },
        ]}
        rows={applications}
        empty="No applications yet"
        toolbar={<p className="text-sm font-semibold text-ink">Become-a-dealer applications</p>}
      />
    </div>
  );
}
