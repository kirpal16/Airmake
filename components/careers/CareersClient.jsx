"use client";

import { useMemo, useState } from "react";
import { Briefcase, CheckCircle2, ChevronDown, MapPin, RotateCcw } from "lucide-react";
import ActionForm from "@/components/forms/FormStatus";
import Field from "@/components/ui/Field";
import FileUpload from "@/components/ui/FileUpload";
import FilterPanel from "@/components/ui/FilterPanel";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import Textarea from "@/components/ui/Textarea";
import { submitCareerApplication } from "@/app/actions/publicForms";
import { cn } from "@/lib/utils";

export default function CareersClient({ jobs = [] }) {
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [openId, setOpenId] = useState(jobs[0]?.id || "");

  const departments = useMemo(
    () => [...new Set(jobs.map((j) => j.department).filter(Boolean))],
    [jobs]
  );
  const locations = useMemo(
    () => [...new Set(jobs.map((j) => j.location).filter(Boolean))],
    [jobs]
  );

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      if (department && j.department !== department) return false;
      if (location && j.location !== location) return false;
      return true;
    });
  }, [jobs, department, location]);

  const hasFilters = Boolean(department || location);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
      <div className="space-y-5 lg:col-span-7">
        <FilterPanel title="Filter open roles" columns={2}>
          <Field label="Department">
            <Select value={department} onChange={(e) => setDepartment(e.target.value)}>
              <option value="">All departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Location">
            <Select value={location} onChange={(e) => setLocation(e.target.value)}>
              <option value="">All locations</option>
              {locations.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </Select>
          </Field>
        </FilterPanel>

        <div className="flex items-center justify-between px-1">
          <p className="text-sm text-muted">
            Showing <span className="font-display font-semibold text-ink">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "position" : "positions"}
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={() => {
                setDepartment("");
                setLocation("");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-ink transition hover:border-crimson/50 hover:text-crimson"
            >
              <RotateCcw className="h-3 w-3" />
              Clear filters
            </button>
          ) : null}
        </div>

        <div className="space-y-3.5">
          {filtered.length ? (
            filtered.map((job) => {
              const open = openId === job.id;
              return (
                <div
                  key={job.id}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white shadow-sm transition",
                    open
                      ? "border-crimson/50 shadow-md"
                      : "border-slate-200 hover:border-slate-300"
                  )}
                >
                  <button
                    type="button"
                    className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
                    onClick={() => setOpenId(open ? "" : job.id)}
                    aria-expanded={open}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        {job.department ? (
                          <span className="rounded-md bg-crimson/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-crimson">
                            {job.department}
                          </span>
                        ) : null}
                        {job.employment_type ? (
                          <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                            {job.employment_type}
                          </span>
                        ) : null}
                      </div>
                      <h2 className="mt-2 font-display text-lg font-semibold text-ink md:text-xl">
                        {job.title}
                      </h2>
                      {job.location ? (
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted">
                          <MapPin className="h-3.5 w-3.5 text-crimson" />
                          {job.location}
                        </p>
                      ) : null}
                    </div>
                    <span
                      className={cn(
                        "mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition",
                        open
                          ? "border-crimson/40 bg-crimson/10 text-crimson"
                          : "border-slate-200 bg-slate-50 text-muted"
                      )}
                    >
                      <ChevronDown
                        className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
                      />
                    </span>
                  </button>

                  {open ? (
                    <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-5 text-sm text-muted md:px-6">
                      <p className="leading-relaxed text-ink/85">{job.description}</p>
                      {(job.requirements || []).length ? (
                        <ul className="mt-4 space-y-2">
                          {job.requirements.map((r) => (
                            <li key={r} className="flex items-start gap-2 text-xs leading-relaxed">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-crimson" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              );
            })
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-muted">
              No open roles match your current filters. You can still submit a general application.
            </div>
          )}
        </div>
      </div>

      <div className="lg:col-span-5 lg:sticky lg:top-24">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-carbon" />
          <div className="border-b border-slate-100 px-6 py-5 md:px-8">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
              <Briefcase className="h-3.5 w-3.5" />
              Careers Application
            </div>
            <h3 className="mt-1 font-display text-2xl font-semibold text-ink">Apply now</h3>
          </div>

          <ActionForm
            action={submitCareerApplication}
            submitLabel="Submit Application"
            className="space-y-4 p-6 md:p-8"
          >
            <Field label="Role">
              <Select name="job_id" key={openId || "general"} defaultValue={openId || ""}>
                <option value="">General application</option>
                {jobs.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.title}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Full name" required>
              <Input name="full_name" required placeholder="Full name" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Email" required>
                <Input name="email" type="email" required placeholder="Email" />
              </Field>
              <Field label="Phone">
                <Input name="phone" placeholder="Phone" />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Experience (years)">
                <Input name="experience_years" type="number" placeholder="Years" />
              </Field>
              <Field label="Current company">
                <Input name="current_company" placeholder="Company" />
              </Field>
            </div>
            <Field label="Cover letter">
              <Textarea
                name="cover_letter"
                rows={3}
                placeholder="Tell us briefly about your background..."
              />
            </Field>
            <Field label="Resume">
              <FileUpload
                name="resume"
                accept=".pdf,.doc,.docx,application/pdf"
                label="Upload resume"
                hint="PDF or DOCX, max 5MB"
              />
            </Field>
          </ActionForm>
        </div>
      </div>
    </div>
  );
}
