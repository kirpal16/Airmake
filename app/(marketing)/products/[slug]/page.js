import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, FileText } from "lucide-react";
import ProductBreadcrumbs from "@/components/products/ProductBreadcrumbs";
import ProductCard from "@/components/products/ProductCard";
import ProductGallery from "@/components/products/ProductGallery";
import ProductQuoteForm from "@/components/products/ProductQuoteForm";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import { formatCfmRange, formatHpRange, formatPressureRange } from "@/lib/productSpecs";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product" };
  const title =
    product.meta_title ||
    `${product.name} | ${product.category?.name || "Air Compressor"} Ahmedabad | Airmake`;
  return {
    title,
    description:
      product.meta_description ||
      product.short_description ||
      `${product.name} from Airmake Ahmedabad.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title,
      description: product.short_description,
      url: absoluteUrl(`/products/${product.slug}`),
      images: product.image_url ? [{ url: product.image_url }] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = await getRelatedProducts(product);
  const category = product.category;
  const subcategory = product.subcategory;
  const categoryPath = [category?.name, subcategory?.name].filter(Boolean).join(" > ");

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
  ];
  if (category) {
    crumbs.push({
      name: category.name,
      href: `/products/category/${category.slug}`,
    });
  }
  if (subcategory && category) {
    crumbs.push({
      name: subcategory.name,
      href: `/products/category/${category.slug}/${subcategory.slug}`,
    });
  }
  crumbs.push({ name: product.name, href: `/products/${product.slug}` });

  const specs =
    product.specs && typeof product.specs === "object" ? Object.entries(product.specs) : [];

  const hpRange = formatHpRange(product);
  const pressureRange = formatPressureRange(product);
  const cfmRange = formatCfmRange(product);
  const rangeChips = [
    hpRange ? { label: "Power", value: hpRange } : null,
    cfmRange ? { label: "Delivery", value: cfmRange } : null,
    pressureRange ? { label: "Pressure", value: pressureRange } : null,
  ].filter(Boolean);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6 lg:py-12">
      <JsonLd data={[breadcrumbJsonLd(crumbs), productJsonLd(product, categoryPath)]} />
      <ProductBreadcrumbs items={crumbs} />

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <ProductGallery product={product} />
        </div>

        <div className="lg:col-span-6">
          <div className="mb-3 flex flex-wrap gap-2 text-[11px] font-semibold uppercase tracking-wider">
            {category ? (
              <Link
                href={`/products/category/${category.slug}`}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-muted transition hover:border-crimson/40 hover:text-crimson"
              >
                {category.name}
              </Link>
            ) : null}
            {subcategory && category ? (
              <Link
                href={`/products/category/${category.slug}/${subcategory.slug}`}
                className="rounded-md border border-crimson/30 bg-crimson/5 px-2.5 py-1 text-crimson transition hover:bg-crimson hover:text-white"
              >
                {subcategory.name}
              </Link>
            ) : null}
            {product.oil_free ? (
              <span className="rounded-md bg-crimson px-2.5 py-1 text-white">Oil-Free</span>
            ) : null}
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted">{product.short_description}</p>

          {rangeChips.length ? (
            <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
              {rangeChips.map((chip) => (
                <div
                  key={chip.label}
                  className="rounded-xl border border-crimson/25 bg-crimson/5 px-3.5 py-2.5 shadow-sm"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                    {chip.label}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-ink">{chip.value}</p>
                </div>
              ))}
            </div>
          ) : specs.length ? (
            <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
              {specs.slice(0, 3).map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 shadow-sm"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted">
                    {k}
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-ink">{String(v)}</p>
                </div>
              ))}
            </div>
          ) : null}

          {product.datasheet_url ? (
            <Button
              href={product.datasheet_url}
              variant="secondary"
              className="mt-5"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText className="h-4 w-4 text-crimson" />
              Download Technical Datasheet PDF
            </Button>
          ) : null}

          <div className="mt-6">
            <ProductQuoteForm productName={product.name} />
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
            Data Sheet
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">
            Technical specifications
          </h2>
          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
            <table className="min-w-full text-sm">
              <tbody>
                {specs.map(([key, value]) => (
                  <tr key={key} className="border-b border-slate-100 last:border-b-0 odd:bg-white even:bg-slate-50/70">
                    <th className="px-4 py-3 text-left font-medium text-ink">{key}</th>
                    <td className="px-4 py-3 text-muted">{String(value)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
            Engineering Highlights
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">Key benefits</h2>
          <ul className="mt-5 space-y-3">
            {(product.features || []).map((f) => (
              <li
                key={f}
                className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 px-4 py-3 text-sm text-ink/90"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          {product.full_description ? (
            <p className="mt-6 border-t border-slate-100 pt-5 text-sm leading-relaxed text-muted">
              {product.full_description}
            </p>
          ) : null}
        </div>
      </div>

      {related.length ? (
        <section className="mt-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-crimson">
            More from this range
          </p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink">Related products</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id || p.slug} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
