import Link from "next/link";
import { notFound } from "next/navigation";
import ProductBreadcrumbs from "@/components/products/ProductBreadcrumbs";
import ProductCatalog from "@/components/products/ProductCatalog";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PageSection from "@/components/ui/PageSection";
import CtaBanner from "@/components/home/CtaBanner";
import { getCategoryBySlug, getNavCategories } from "@/lib/categoryTree";
import { getActiveProducts } from "@/lib/products";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { categorySlug } = await params;
  const category = await getCategoryBySlug(categorySlug);
  if (!category) return { title: "Category" };
  return {
    title: category.meta_title || `${category.name} in Ahmedabad`,
    description:
      category.meta_description ||
      category.description ||
      `${category.name} from Airmake Ahmedabad.`,
    keywords: category.seo_keywords,
    alternates: { canonical: `/products/category/${category.slug}` },
    openGraph: {
      title: category.meta_title || category.name,
      description: category.meta_description || category.description,
      url: absoluteUrl(`/products/category/${category.slug}`),
    },
  };
}

export default async function CategoryPage({ params }) {
  const { categorySlug } = await params;
  const [category, categories] = await Promise.all([
    getCategoryBySlug(categorySlug),
    getNavCategories(),
  ]);
  if (!category) notFound();

  const products = await getActiveProducts({ categoryId: category.id });
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: category.name, href: `/products/category/${category.slug}` },
  ];

  return (
    <div>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          itemListJsonLd(
            category.name,
            products.map((p) => ({ name: p.name, href: `/products/${p.slug}` }))
          ),
        ]}
      />
      <PageHero size="md">
        <ProductBreadcrumbs items={crumbs} tone="dark" />
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
            {category.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-silver md:text-lg">
            {category.description ||
              `${category.name} available from Airmake in Ahmedabad, Gujarat, and across India.`}
          </p>

          {(category.subcategories || []).length ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {category.subcategories.map((sub) => (
                <Link
                  key={sub.slug}
                  href={`/products/category/${category.slug}/${sub.slug}`}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-silver transition hover:border-crimson/60 hover:bg-crimson hover:text-white"
                >
                  {sub.name}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </PageHero>

      <PageSection tone="muted" padding="xl" className="section-surface-dots">
        <ProductCatalog
          products={products}
          categories={categories}
          initialCategory={category.slug}
          lockCategory
        />
      </PageSection>

      <CtaBanner />
    </div>
  );
}
