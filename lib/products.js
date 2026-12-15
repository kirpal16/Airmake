import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { demoProducts } from "@/lib/demoData";

const productSelect =
  "*, category:categories(*), subcategory:subcategories(*)";

export async function getActiveProducts({
  categoryId,
  subcategoryId,
  featuredOnly = false,
} = {}) {
  if (!isSupabaseConfigured()) {
    let list = demoProducts.filter((p) => p.is_active);
    if (categoryId) list = list.filter((p) => p.category_id === categoryId);
    if (subcategoryId) list = list.filter((p) => p.subcategory_id === subcategoryId);
    if (featuredOnly) list = list.filter((p) => p.is_featured);
    return list;
  }

  const supabase = await createClient();
  if (!supabase) return demoProducts;

  let query = supabase
    .from("products")
    .select(productSelect)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (categoryId) query = query.eq("category_id", categoryId);
  if (subcategoryId) query = query.eq("subcategory_id", subcategoryId);
  if (featuredOnly) query = query.eq("is_featured", true);

  try {
    const { data, error } = await query;
    if (error || !data?.length) return demoProducts;
    return data;
  } catch {
    return demoProducts;
  }
}

export async function getProductBySlug(slug) {
  if (!isSupabaseConfigured()) {
    return demoProducts.find((p) => p.slug === slug) || null;
  }

  const supabase = await createClient();
  if (!supabase) return demoProducts.find((p) => p.slug === slug) || null;

  try {
    const { data, error } = await supabase
      .from("products")
      .select(productSelect)
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (error || !data) {
      return demoProducts.find((p) => p.slug === slug) || null;
    }
    return data;
  } catch {
    return demoProducts.find((p) => p.slug === slug) || null;
  }
}

export async function getRelatedProducts(product, limit = 3) {
  const all = await getActiveProducts({
    categoryId: product.category_id,
  });
  const sameSub = all.filter(
    (p) =>
      p.slug !== product.slug &&
      product.subcategory_id &&
      p.subcategory_id === product.subcategory_id
  );
  const sameCat = all.filter(
    (p) =>
      p.slug !== product.slug &&
      (!product.subcategory_id || p.subcategory_id !== product.subcategory_id)
  );
  return [...sameSub, ...sameCat].slice(0, limit);
}

export async function getDealers() {
  if (!isSupabaseConfigured()) {
    const { demoDealers } = await import("@/lib/demoData");
    return demoDealers;
  }
  const supabase = await createClient();
  if (!supabase) {
    const { demoDealers } = await import("@/lib/demoData");
    return demoDealers;
  }
  const { data, error } = await supabase
    .from("dealers")
    .select("*")
    .eq("is_active", true)
    .order("company_name");
  if (error || !data?.length) {
    const { demoDealers } = await import("@/lib/demoData");
    return demoDealers;
  }
  return data;
}

export async function getJobs() {
  if (!isSupabaseConfigured()) {
    const { demoJobs } = await import("@/lib/demoData");
    return demoJobs;
  }
  const supabase = await createClient();
  if (!supabase) {
    const { demoJobs } = await import("@/lib/demoData");
    return demoJobs;
  }
  const { data, error } = await supabase
    .from("job_postings")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (error || !data?.length) {
    const { demoJobs } = await import("@/lib/demoData");
    return demoJobs;
  }
  return data;
}
