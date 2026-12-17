import {
  Briefcase,
  Building2,
  FileText,
  MessageSquare,
  Package,
  Users,
  Wrench,
} from "lucide-react";
import MaintenanceToggle from "@/components/admin/MaintenanceToggle";
import AdminPageHeader from "@/components/ui/AdminPageHeader";
import AlertBanner from "@/components/ui/AlertBanner";
import StatCard from "@/components/ui/StatCard";
import StatusBadge from "@/components/ui/StatusBadge";
import { getAdminStats } from "@/lib/adminData";
import { getSiteSettings } from "@/lib/siteSettings";

export default async function AdminOverviewPage() {
  const [stats, settings] = await Promise.all([getAdminStats(), getSiteSettings()]);

  const cards = [
    ["Contact leads", stats.contacts, "/admin/contacts", MessageSquare],
    ["Pending quotes", stats.pendingQuotes, "/admin/contacts", FileText],
    ["Career applications", stats.applications, "/admin/careers", Users],
    ["Active jobs", stats.jobs, "/admin/careers", Briefcase],
    ["Products", stats.products, "/admin/products", Package],
    ["Dealer requests", stats.dealerApps, "/admin/dealers", Building2],
    ["Service tickets", stats.services, "/admin/services", Wrench],
  ];

  return (
    <div>
      <AdminPageHeader
        eyebrow="Operations Dashboard"
        title="Overview"
        description="Live summary of leads, catalog items, dealer applications, and service tickets."
      />
      {stats.demo ? (
        <AlertBanner tone="warning" className="mt-2">
          Demo mode — connect Supabase env vars and run <code>supabase/schema.sql</code> to unlock
          live KPIs.
        </AlertBanner>
      ) : null}
      <div className="mt-6">
        <MaintenanceToggle
          initialEnabled={settings.maintenance_mode}
          disabled={stats.demo}
          missingTable={Boolean(settings.missing)}
        />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, href, Icon]) => (
          <StatCard key={label} label={label} value={value} href={href} icon={Icon} />
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-crimson">
            Activity
          </p>
          <h2 className="mt-0.5 font-display text-xl font-semibold text-ink">Recent submissions</h2>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left text-[11px] uppercase tracking-[0.14em] text-muted">
            <tr>
              <th className="px-4 py-3.5 font-semibold">Name</th>
              <th className="px-4 py-3.5 font-semibold">Type</th>
              <th className="px-4 py-3.5 font-semibold">Status</th>
              <th className="px-4 py-3.5 font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {(stats.recentContacts || []).map((row) => (
              <tr
                key={row.id}
                className="border-t border-slate-100 transition odd:bg-white even:bg-slate-50/50 hover:bg-crimson/[0.03]"
              >
                <td className="px-4 py-3.5 font-medium text-ink">{row.full_name}</td>
                <td className="px-4 py-3.5 text-muted">{row.inquiry_type}</td>
                <td className="px-4 py-3.5">
                  <StatusBadge label={row.status || "—"} tone="neutral" />
                </td>
                <td className="px-4 py-3.5 text-muted">
                  {row.created_at ? new Date(row.created_at).toLocaleDateString() : "—"}
                </td>
              </tr>
            ))}
            {!stats.recentContacts?.length ? (
              <tr>
                <td colSpan={4} className="px-4 py-10 text-center text-muted">
                  No submissions yet
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
