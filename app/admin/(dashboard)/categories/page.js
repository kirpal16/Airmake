import CategoryManager from "@/components/admin/CategoryManager";
import AdminPageHeader from "@/components/ui/AdminPageHeader";
import AlertBanner from "@/components/ui/AlertBanner";
import { getCategoryTree } from "@/lib/categoryTree";
import { isSupabaseConfigured } from "@/lib/supabase/server";

export default async function AdminCategoriesPage() {
  const tree = await getCategoryTree({ activeOnly: false });
  const configured = isSupabaseConfigured();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Taxonomy & SEO"
        title="Categories & subcategories"
        description="Manage hierarchy used by mega-menu, landings, filters, and SEO metadata."
      />
      {!configured ? (
        <AlertBanner tone="warning" className="mb-6">
          Connect Supabase to persist category edits. Demo tree is shown for reference.
        </AlertBanner>
      ) : null}
      <CategoryManager tree={tree} />
    </div>
  );
}
