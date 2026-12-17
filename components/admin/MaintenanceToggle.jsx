"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { adminSetMaintenanceMode } from "@/app/actions/admin";
import AlertBanner from "@/components/ui/AlertBanner";
import StatusBadge from "@/components/ui/StatusBadge";
import Toggle from "@/components/ui/Toggle";

export default function MaintenanceToggle({
  initialEnabled = false,
  disabled = false,
  missingTable = false,
}) {
  const router = useRouter();
  const [enabled, setEnabled] = useState(Boolean(initialEnabled));
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onChange(next) {
    if (disabled || pending) return;
    setError("");
    const previous = enabled;
    setEnabled(next);
    startTransition(async () => {
      const result = await adminSetMaintenanceMode(next);
      if (!result?.ok) {
        setEnabled(previous);
        setError(result?.error || "Could not update maintenance mode.");
        return;
      }
      setEnabled(Boolean(result.maintenance_mode));
      router.refresh();
    });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
            Public site
          </p>
          <h2 className="mt-0.5 font-display text-lg font-semibold text-ink">
            Site under maintenance
          </h2>
          <p className="mt-1 max-w-xl text-sm text-muted">
            When this is on, visitors see only the maintenance page. Admin stays available so you
            can switch the site back on.
          </p>
        </div>
        <StatusBadge
          label={enabled ? "Maintenance" : "Live"}
          tone={enabled ? "warning" : "success"}
        />
      </div>

      <div className="mt-4">
        <Toggle
          checked={enabled}
          onChange={onChange}
          disabled={disabled || pending || missingTable}
          label={enabled ? "Maintenance mode is on" : "Site is live"}
        />
      </div>

      {missingTable ? (
        <AlertBanner tone="warning" className="mt-4">
          Run <code>supabase/add_site_settings.sql</code> in the Supabase SQL editor before using
          this toggle.
        </AlertBanner>
      ) : null}

      {error ? (
        <AlertBanner tone="danger" className="mt-4">
          {error}
        </AlertBanner>
      ) : null}
    </div>
  );
}
