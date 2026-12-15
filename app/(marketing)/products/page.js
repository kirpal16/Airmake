import { CheckCircle2 } from "lucide-react";
import ProductCatalog from "@/components/products/ProductCatalog";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/ui/PageHero";
import PageSection from "@/components/ui/PageSection";
import CtaBanner from "@/components/home/CtaBanner";
import { getNavCategories } from "@/lib/categoryTree";
import { getActiveProducts } from "@/lib/products";
import { itemListJsonLd } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = {
  title: "Air Compressors Catalog — Ahmedabad Manufacturer",
  description:
    "Browse Airmake screw, piston, oil-free, high-pressure compressors, dryers, and spare parts. Filter by category and subcategory. Ahmedabad, Gujarat, India.",
  alternates: { canonical: "/products" },
  keywords:
    "air compressor Ahmedabad, screw air compressor, oil free compressor Gujarat, air dryer Ahmedabad",
};

export default async function ProductsPage() {
  const [products, categories] = await Promise.all([
    getActiveProducts(),
    getNavCategories(),
  ]);

  const listLd = itemListJsonLd(
    "Airmake Air Compressors",
    products.slice(0, 12).map((p) => ({
      name: p.name,
      href: `/products/${p.slug}`,
    }))
  );

  return (
    <div>
      <JsonLd data={listLd} />
      <PageHero size="lg">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-silver">
            <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_8px_#ef4444]" />
            Industrial Catalog · Ahmedabad
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-6xl">
            Industrial air compressors
            <span className="mt-1 block bg-gradient-to-r from-white via-silver to-silver/70 bg-clip-text text-transparent">
              &amp; compressed air systems.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-silver md:text-lg">
            Explore screw, reciprocating, oil-free, and high-pressure compressors alongside air
            dryers, line filters, and genuine spares for Gujarat and India plants.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-xs font-medium text-silver">
            {[
              `${products.length} Active Models`,
              `${categories.length} Product Categories`,
              "Grid & Spec List Views",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-crimson" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </PageHero>

      <PageSection tone="muted" padding="xl" className="section-surface-dots">
        <ProductCatalog products={products} categories={categories} />
      </PageSection>

      <CtaBanner />
    </div>
  );
}
