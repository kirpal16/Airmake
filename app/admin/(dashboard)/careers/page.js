import CareersAdmin from "@/components/admin/CareersAdmin";
import AdminPageHeader from "@/components/ui/AdminPageHeader";
import { adminList } from "@/lib/adminData";

export default async function AdminCareersPage() {
  const [jobs, applications] = await Promise.all([
    adminList("job_postings"),
    adminList("career_applications"),
  ]);
  return (
    <div>
      <AdminPageHeader title="Careers & applications" />
      <CareersAdmin jobs={jobs} applications={applications} />
    </div>
  );
}
