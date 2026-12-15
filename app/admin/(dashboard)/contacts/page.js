import ContactsManager from "@/components/admin/ContactsManager";
import AdminPageHeader from "@/components/ui/AdminPageHeader";
import { adminList } from "@/lib/adminData";

export default async function AdminContactsPage() {
  const rows = await adminList("contact_inquiries");
  return (
    <div>
      <AdminPageHeader title="Contact & quote leads" />
      <ContactsManager rows={rows} />
    </div>
  );
}
