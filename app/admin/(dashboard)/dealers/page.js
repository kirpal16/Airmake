import DealersAdmin from "@/components/admin/DealersAdmin";
import AdminPageHeader from "@/components/ui/AdminPageHeader";
import { adminList } from "@/lib/adminData";

export default async function AdminDealersPage() {
  const [dealers, applications] = await Promise.all([
    adminList("dealers", { order: "company_name", ascending: true }),
    adminList("dealer_applications"),
  ]);
  return (
    <div>
      <AdminPageHeader title="Dealers manager" />
      <DealersAdmin dealers={dealers} applications={applications} />
    </div>
  );
}
