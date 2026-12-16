"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, Download, Users } from "lucide-react";
import { adminSaveJob, adminUpdateApplicationStatus } from "@/app/actions/admin";
import DataTable from "@/components/ui/DataTable";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import StatCard from "@/components/ui/StatCard";
import StatusBadge from "@/components/ui/StatusBadge";
import Tabs from "@/components/ui/Tabs";
import Textarea from "@/components/ui/Textarea";
import { createClient } from "@/lib/supabase/client";
import { slugify } from "@/lib/utils";

export default function CareersAdmin({ jobs = [], applications = [] }) {
  const [tab, setTab] = useState("jobs");
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [title, setTitle] = useState("");

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <StatCard label="Job Postings" value={jobs.length} icon={Briefcase} />
        <StatCard label="Candidate Applications" value={applications.length} icon={Users} />
      </div>

      <Tabs
        value={tab}
        onChange={setTab}
        items={[
          { id: "jobs", label: "Job postings", count: jobs.length },
          { id: "apps", label: "Applications", count: applications.length },
        ]}
      />

      {tab === "jobs" ? (
        <div className="space-y-6">
          <form
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            onSubmit={(e) => {
              e.preventDefault();
              const fd = new FormData(e.currentTarget);
              fd.set("slug", slugify(title));
              fd.set("is_active", "true");
              startTransition(async () => {
                await adminSaveJob(fd);
                e.currentTarget.reset();
                setTitle("");
                router.refresh();
              });
            }}
          >
            <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
            <div className="border-b border-slate-100 px-6 py-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
                Recruitment
              </p>
              <h2 className="mt-0.5 font-display text-lg font-semibold text-ink">
                Create job posting
              </h2>
            </div>

            <div className="space-y-4 p-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Title" required>
                  <Input
                    name="title"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Service Engineer — Ahmedabad"
                  />
                </Field>
                <Field label="Experience">
                  <Input name="experience" placeholder="e.g. 2–5 years" />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Department">
                  <Input name="department" placeholder="Service / Sales" />
                </Field>
                <Field label="Location">
                  <Input name="location" placeholder="Ahmedabad, Gujarat" />
                </Field>
                <Field label="Employment type">
                  <Input name="employment_type" placeholder="Full-time" />
                </Field>
              </div>
              <Field label="Description">
                <Textarea name="description" rows={3} placeholder="Role responsibilities…" />
              </Field>
              <Field label="Requirements" hint="One per line">
                <Textarea name="requirements" rows={3} placeholder="Diploma / B.E. Mechanical…" />
              </Field>
              <div className="flex justify-end border-t border-slate-100 pt-4">
                <button
                  type="submit"
                  disabled={pending}
                  className="rounded-xl bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-deep disabled:opacity-60"
                >
                  {pending ? "Saving…" : "Save Job"}
                </button>
              </div>
            </div>
          </form>

          <DataTable
            columns={[
              {
                key: "title",
                header: "Role",
                cell: (job) => (
                  <div>
                    <p className="font-display font-semibold text-ink">{job.title}</p>
                    <p className="text-xs text-muted">/{job.slug}</p>
                  </div>
                ),
              },
              { key: "department", header: "Department" },
              { key: "location", header: "Location" },
              {
                key: "is_active",
                header: "Status",
                cell: (job) => (
                  <StatusBadge
                    label={job.is_active ? "Active" : "Closed"}
                    tone={job.is_active ? "success" : "neutral"}
                  />
                ),
              },
            ]}
            rows={jobs}
            empty="No jobs yet"
          />
        </div>
      ) : (
        <DataTable
          columns={[
            {
              key: "full_name",
              header: "Candidate",
              cell: (app) => (
                <div>
                  <p className="font-display font-semibold text-ink">{app.full_name}</p>
                  <p className="text-xs text-muted">
                    {app.email} · {app.phone || "—"}
                  </p>
                </div>
              ),
            },
            {
              key: "status",
              header: "Status",
              cell: (app) => (
                <Select
                  defaultValue={app.status}
                  className="min-w-[130px]"
                  onChange={(e) =>
                    startTransition(async () => {
                      await adminUpdateApplicationStatus(app.id, e.target.value);
                      router.refresh();
                    })
                  }
                >
                  {["New", "Shortlisted", "Interview", "Rejected"].map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Select>
              ),
            },
            {
              key: "resume",
              header: "Resume",
              cell: (app) =>
                app.resume_path ? (
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-crimson transition hover:text-crimson-deep"
                    onClick={async () => {
                      const supabase = createClient();
                      if (!supabase) return;
                      const { data } = await supabase.storage
                        .from("resumes")
                        .createSignedUrl(app.resume_path, 120);
                      if (data?.signedUrl) window.open(data.signedUrl, "_blank");
                    }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                ) : (
                  "—"
                ),
            },
          ]}
          rows={applications}
          empty="No applications yet"
        />
      )}
    </div>
  );
}
