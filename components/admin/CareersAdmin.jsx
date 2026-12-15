"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { adminSaveJob, adminUpdateApplicationStatus } from "@/app/actions/admin";
import DataTable from "@/components/ui/DataTable";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import PanelCard from "@/components/ui/PanelCard";
import Select from "@/components/ui/Select";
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
    <div>
      <Tabs
        className="mb-5"
        value={tab}
        onChange={setTab}
        items={[
          { id: "jobs", label: "Job postings", count: jobs.length },
          { id: "apps", label: "Applications", count: applications.length },
        ]}
      />

      {tab === "jobs" ? (
        <div className="space-y-6">
          <PanelCard
            as="form"
            padding="md"
            className="space-y-4"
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
            <h2 className="font-display text-lg font-semibold">Create job</h2>
            <Field label="Title" required>
              <Input
                name="title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Title"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Department">
                <Input name="department" placeholder="Department" />
              </Field>
              <Field label="Location">
                <Input name="location" placeholder="Location" />
              </Field>
              <Field label="Employment type">
                <Input name="employment_type" placeholder="Full-time" />
              </Field>
            </div>
            <Field label="Experience">
              <Input name="experience" placeholder="Experience" />
            </Field>
            <Field label="Description">
              <Textarea name="description" rows={3} placeholder="Description" />
            </Field>
            <Field label="Requirements" hint="One per line">
              <Textarea name="requirements" rows={3} placeholder="Requirements" />
            </Field>
            <button
              type="submit"
              disabled={pending}
              className="rounded-lg bg-crimson px-4 py-2.5 text-sm font-semibold text-white"
            >
              Save job
            </button>
          </PanelCard>

          <DataTable
            columns={[
              {
                key: "title",
                header: "Role",
                cell: (job) => (
                  <div>
                    <p className="font-semibold">{job.title}</p>
                    <p className="text-xs text-muted">/{job.slug}</p>
                  </div>
                ),
              },
              { key: "department", header: "Department" },
              { key: "location", header: "Location" },
              {
                key: "is_active",
                header: "Status",
                cell: (job) => (job.is_active ? "Active" : "Closed"),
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
                  <p className="font-semibold">{app.full_name}</p>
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
                    className="text-sm font-semibold text-crimson"
                    onClick={async () => {
                      const supabase = createClient();
                      if (!supabase) return;
                      const { data } = await supabase.storage
                        .from("resumes")
                        .createSignedUrl(app.resume_path, 120);
                      if (data?.signedUrl) window.open(data.signedUrl, "_blank");
                    }}
                  >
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
