import { getNavCategories } from "@/lib/categoryTree";
import { getActiveProducts } from "@/lib/products";
import { siteConfig } from "@/lib/siteConfig";

export default async function sitemap() {
  const base = siteConfig.url.replace(/\/$/, "");
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/dealers",
    "/service",
    "/contact",
    "/careers",
  ].map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "weekly",
    priority: path === "" ? 1 : 0.8,
  }));

  const [categories, products] = await Promise.all([
    getNavCategories(),
    getActiveProducts(),
  ]);

  const categoryRoutes = [];
  for (const cat of categories) {
    categoryRoutes.push({
      url: `${base}/products/category/${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    });
    for (const sub of cat.subcategories || []) {
      categoryRoutes.push({
        url: `${base}/products/category/${cat.slug}/${sub.slug}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }
  }

  const productRoutes = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
