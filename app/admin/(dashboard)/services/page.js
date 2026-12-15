import ServicesAdmin from "@/components/admin/ServicesAdmin";
import AdminPageHeader from "@/components/ui/AdminPageHeader";
import { adminList } from "@/lib/adminData";

export default async function AdminServicesPage() {
  const rows = await adminList("service_requests");
  return (
    <div>
      <AdminPageHeader title="Service & AMC requests" />
      <ServicesAdmin rows={rows} />
    </div>
  );
}
