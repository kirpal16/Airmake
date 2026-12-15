import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { demoProducts } from "@/lib/demoData";
import AdminProductsClient from "@/components/admin/AdminProductsClient";
import AdminPageHeader from "@/components/ui/AdminPageHeader";

export default async function AdminProductsPage() {
  let products = demoProducts;
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase
      .from("products")
      .select("*, category:categories(name, slug), subcategory:subcategories(name, slug)")
      .order("created_at", { ascending: false });
    if (data?.length) products = data;
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="Catalog Management"
        title="Products"
        description="Manage compressor models, operating ranges (HP / Bar / CFM), media, and visibility."
        actions={
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-1.5 rounded-xl bg-crimson px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-deep"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </Link>
        }
      />
      <AdminProductsClient products={products} />
    </div>
  );
}
