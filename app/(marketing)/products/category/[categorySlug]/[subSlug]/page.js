import Link from "next/link";
import { notFound } from "next/navigation";
import ProductBreadcrumbs from "@/components/products/ProductBreadcrumbs";
import ProductCatalog from "@/components/products/ProductCatalog";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import PageHero from "@/components/ui/PageHero";
import PageSection from "@/components/ui/PageSection";
import CtaBanner from "@/components/home/CtaBanner";
import { getNavCategories, getSubcategoryBySlugs } from "@/lib/categoryTree";
import { getActiveProducts } from "@/lib/products";
import { breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { categorySlug, subSlug } = await params;
  const { category, subcategory } = await getSubcategoryBySlugs(categorySlug, subSlug);
  if (!category || !subcategory) return { title: "Subcategory" };
  return {
    title:
      subcategory.meta_title ||
      `${subcategory.name} ${category.name} Ahmedabad`,
    description:
      subcategory.meta_description ||
      subcategory.description ||
      `${subcategory.name} under ${category.name} from Airmake Ahmedabad, Gujarat, India.`,
    keywords: subcategory.seo_keywords,
    alternates: {
      canonical: `/products/category/${category.slug}/${subcategory.slug}`,
    },
    openGraph: {
      title: subcategory.meta_title || subcategory.name,
      url: absoluteUrl(`/products/category/${category.slug}/${subcategory.slug}`),
    },
  };
}

export default async function SubcategoryPage({ params }) {
  const { categorySlug, subSlug } = await params;
  const [{ category, subcategory }, categories] = await Promise.all([
    getSubcategoryBySlugs(categorySlug, subSlug),
    getNavCategories(),
  ]);
  if (!category || !subcategory) notFound();

  const products = await getActiveProducts({
    categoryId: category.id,
    subcategoryId: subcategory.id,
  });

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: category.name, href: `/products/category/${category.slug}` },
    {
      name: subcategory.name,
      href: `/products/category/${category.slug}/${subcategory.slug}`,
    },
  ];

  return (
    <div>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          itemListJsonLd(
            `${subcategory.name} — ${category.name}`,
            products.map((p) => ({ name: p.name, href: `/products/${p.slug}` }))
          ),
        ]}
      />
      <PageHero size="md">
        <ProductBreadcrumbs items={crumbs} tone="dark" />
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-crimson">
            {category.name}
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white md:text-5xl">
            {subcategory.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-silver md:text-lg">
            {subcategory.description ||
              `${subcategory.name} ${category.name} for industrial buyers in Ahmedabad, Gujarat, and India.`}
          </p>
        </div>
      </PageHero>

      <PageSection tone="muted" padding="xl" className="section-surface-dots">
        {!products.length ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
            <p className="font-display text-xl font-semibold text-ink">
              No products in this subcategory yet
            </p>
            <p className="mt-2 text-sm text-muted">
              Talk to our Ahmedabad engineering team for a custom configuration or quote.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact?type=quote">Request a Quote</Button>
              <Link
                href={`/products/category/${category.slug}`}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-crimson hover:text-crimson"
              >
                Browse {category.name}
              </Link>
            </div>
          </div>
        ) : (
          <ProductCatalog
            products={products}
            categories={categories}
            initialCategory={category.slug}
            initialSubcategory={subcategory.slug}
            lockCategory
          />
        )}
      </PageSection>

      <CtaBanner />
    </div>
  );
}
