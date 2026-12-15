import AdminSidebar from "@/components/admin/AdminSidebar";

export const metadata = {
  robots: { index: false, follow: false },
  title: "Admin",
};

export default function AdminDashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1 overflow-auto bg-slate-100/80 p-5 pb-24 md:p-7 lg:pb-7">
          {children}
        </div>
      </div>
    </div>
  );
}
