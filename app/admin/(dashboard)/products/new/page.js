import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProductForm from "@/components/admin/ProductForm";
import AdminPageHeader from "@/components/ui/AdminPageHeader";
import { getCategoryTree } from "@/lib/categoryTree";

export default async function NewProductPage() {
  const categories = await getCategoryTree({ activeOnly: false });
  return (
    <div>
      <AdminPageHeader
        eyebrow="Products Catalog"
        title="Add product"
        description="Create a new compressor, dryer, or spare parts listing."
        actions={
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-sm transition hover:border-crimson/40 hover:text-crimson"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Products
          </Link>
        }
      />
      <ProductForm categories={categories} />
    </div>
  );
}
