"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Building2, Clock, FileCheck2, Plus } from "lucide-react";
import { adminSaveDealer, adminUpdateDealerApplication } from "@/app/actions/admin";
import DataTable from "@/components/ui/DataTable";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import StatCard from "@/components/ui/StatCard";
import Tabs from "@/components/ui/Tabs";

export default function DealersAdmin({ dealers = [], applications = [] }) {
  const router = useRouter();
  const [tab, setTab] = useState("directory");
  const [pending, startTransition] = useTransition();

  const pendingApps = useMemo(
    () => applications.filter((a) => a.status === "Pending").length,
    [applications]
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Authorized Dealers" value={dealers.length} icon={Building2} />
        <StatCard label="Total Applications" value={applications.length} icon={FileCheck2} />
        <StatCard label="Pending Review" value={pendingApps} icon={Clock} />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { id: "directory", label: "Directory", count: dealers.length },
            { id: "applications", label: "Applications", count: applications.length },
            { id: "add", label: "Add Dealer" },
          ]}
        />
        <button
          type="button"
          onClick={() => setTab("add")}
          className="inline-flex items-center gap-1.5 rounded-xl bg-crimson px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-crimson-deep"
        >
          <Plus className="h-3.5 w-3.5" />
          New Dealer
        </button>
      </div>

      {tab === "directory" ? (
        <DataTable
          columns={[
            {
              key: "company_name",
              header: "Dealer",
              cell: (d) => (
                <div>
                  <p className="font-display font-semibold text-ink">{d.company_name}</p>
                  <p className="text-xs text-muted">{d.contact_person || "—"}</p>
                </div>
              ),
            },
            {
              key: "city",
              header: "Location",
              cell: (d) => (
                <span className="text-xs text-muted">
                  {d.city}, {d.state}
                </span>
              ),
            },
            { key: "phone", header: "Phone" },
            {
              key: "services",
              header: "Services",
              cell: (d) => (
                <div className="flex flex-wrap gap-1">
                  {(d.services || []).map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-ink"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              ),
            },
          ]}
          rows={dealers}
          empty="No dealers yet"
          toolbar={
            <p className="text-sm font-semibold text-ink">
              Authorized Directory · <span className="font-normal text-muted">{dealers.length}</span>
            </p>
          }
        />
      ) : null}

      {tab === "applications" ? (
        <DataTable
          columns={[
            {
              key: "company_name",
              header: "Applicant",
              cell: (a) => (
                <div>
                  <p className="font-display font-semibold text-ink">{a.company_name}</p>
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
                  className="min-w-[130px]"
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
          toolbar={
            <p className="text-sm font-semibold text-ink">
              Become-a-Dealer Applications ·{" "}
              <span className="font-normal text-muted">{applications.length}</span>
            </p>
          }
        />
      ) : null}

      {tab === "add" ? (
        <form
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
          onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            fd.set("is_active", "true");
            startTransition(async () => {
              await adminSaveDealer(fd);
              e.currentTarget.reset();
              setTab("directory");
              router.refresh();
            });
          }}
        >
          <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
          <div className="border-b border-slate-100 px-6 py-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
              Partner Onboarding
            </p>
            <h2 className="mt-0.5 font-display text-lg font-semibold text-ink">
              Add authorized dealer
            </h2>
          </div>

          <div className="space-y-4 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Company" required>
                <Input name="company_name" required placeholder="Company name" />
              </Field>
              <Field label="Contact">
                <Input name="contact_person" placeholder="Contact person" />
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
              <Input name="address" placeholder="Full street address" />
            </Field>
            <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setTab("directory")}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-muted transition hover:text-ink"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={pending}
                className="rounded-xl bg-crimson px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-deep disabled:opacity-60"
              >
                {pending ? "Saving…" : "Save Dealer"}
              </button>
            </div>
          </div>
        </form>
      ) : null}
    </div>
  );
}
