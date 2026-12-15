import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import ProductForm from "@/components/admin/ProductForm";
import AdminPageHeader from "@/components/ui/AdminPageHeader";
import { getCategoryTree } from "@/lib/categoryTree";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { demoProducts } from "@/lib/demoData";

export default async function EditProductPage({ params }) {
  const { id } = await params;
  const categories = await getCategoryTree({ activeOnly: false });

  let product = demoProducts.find((p) => p.id === id) || null;
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase.from("products").select("*").eq("id", id).maybeSingle();
    if (data) product = data;
  }
  if (!product) notFound();

  return (
    <div>
      <AdminPageHeader
        eyebrow="Products Catalog"
        title="Edit product"
        description={product.name}
        actions={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-sm transition hover:border-crimson/40 hover:text-crimson"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </Link>
            <Link
              href={`/products/${product.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-xl bg-carbon px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-crimson"
            >
              View Live
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        }
      />
      <ProductForm product={product} categories={categories} />
    </div>
  );
}
