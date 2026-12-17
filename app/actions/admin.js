"use server";

import { revalidatePath } from "next/cache";
import { applyRangeToSpecs } from "@/lib/productSpecs";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";

async function requireAdmin() {
  if (!isSupabaseConfigured()) throw new Error("Supabase is not configured.");
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  return supabase;
}

function revalidateCatalog(slug, categorySlug, subSlug) {
  revalidatePath("/products");
  if (slug) revalidatePath(`/products/${slug}`);
  if (categorySlug) {
    revalidatePath(`/products/category/${categorySlug}`);
    if (subSlug) revalidatePath(`/products/category/${categorySlug}/${subSlug}`);
  }
  revalidatePath("/");
}

export async function adminSaveCategory(formData) {
  const supabase = await requireAdmin();
  const id = formData.get("id");
  const payload = {
    name: String(formData.get("name") || "").trim(),
    slug: String(formData.get("slug") || slugify(formData.get("name"))).trim(),
    description: String(formData.get("description") || "").trim() || null,
    meta_title: String(formData.get("meta_title") || "").trim() || null,
    meta_description: String(formData.get("meta_description") || "").trim() || null,
    seo_keywords: String(formData.get("seo_keywords") || "").trim() || null,
    sort_order: Number(formData.get("sort_order") || 0),
    is_active: formData.get("is_active") === "on" || formData.get("is_active") === "true",
  };
  if (!payload.name) return { ok: false, error: "Name required" };

  const { error } = id
    ? await supabase.from("categories").update(payload).eq("id", id)
    : await supabase.from("categories").insert(payload);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/categories");
  revalidatePath("/products");
  return { ok: true };
}

export async function adminSaveSubcategory(formData) {
  const supabase = await requireAdmin();
  const id = formData.get("id");
  const payload = {
    category_id: String(formData.get("category_id")),
    name: String(formData.get("name") || "").trim(),
    slug: String(formData.get("slug") || slugify(formData.get("name"))).trim(),
    description: String(formData.get("description") || "").trim() || null,
    meta_title: String(formData.get("meta_title") || "").trim() || null,
    meta_description: String(formData.get("meta_description") || "").trim() || null,
    seo_keywords: String(formData.get("seo_keywords") || "").trim() || null,
    sort_order: Number(formData.get("sort_order") || 0),
    is_active: formData.get("is_active") === "on" || formData.get("is_active") === "true",
  };
  if (!payload.name || !payload.category_id) return { ok: false, error: "Missing fields" };

  const { error } = id
    ? await supabase.from("subcategories").update(payload).eq("id", id)
    : await supabase.from("subcategories").insert(payload);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/categories");
  revalidatePath("/products");
  return { ok: true };
}

export async function adminDeleteCategory(id) {
  const supabase = await requireAdmin();
  const { count } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("category_id", id);
  if (count > 0) return { ok: false, error: "Reassign products before deleting this category." };
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/categories");
  return { ok: true };
}

export async function adminDeleteSubcategory(id) {
  const supabase = await requireAdmin();
  const { count } = await supabase
    .from("products")
    .select("*", { count: "exact", head: true })
    .eq("subcategory_id", id);
  if (count > 0) return { ok: false, error: "Reassign products before deleting this subcategory." };
  const { error } = await supabase.from("subcategories").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/categories");
  return { ok: true };
}

export async function adminSaveProduct(formData) {
  const supabase = await requireAdmin();
  const id = formData.get("id") || null;
  const name = String(formData.get("name") || "").trim();
  const slug = String(formData.get("slug") || slugify(name)).trim();
  const category_id = String(formData.get("category_id") || "");
  const subcategory_id = String(formData.get("subcategory_id") || "") || null;

  let specs = {};
  try {
    specs = JSON.parse(String(formData.get("specs") || "{}"));
  } catch {
    specs = {};
  }

  function parseRange(minKey, maxKey, label) {
    const minRaw = String(formData.get(minKey) || "").trim();
    const maxRaw = String(formData.get(maxKey) || "").trim();
    const min = minRaw !== "" && Number.isFinite(Number(minRaw)) ? Number(minRaw) : null;
    const max = maxRaw !== "" && Number.isFinite(Number(maxRaw)) ? Number(maxRaw) : null;
    if (min != null && max != null && min > max) {
      return { error: `${label} min cannot be greater than max.` };
    }
    return { min, max };
  }

  const hp = parseRange("hp_min", "hp_max", "HP");
  if (hp.error) return { ok: false, error: hp.error };
  const pressure = parseRange("pressure_bar_min", "pressure_bar_max", "Pressure");
  if (pressure.error) return { ok: false, error: pressure.error };
  const cfm = parseRange("cfm_min", "cfm_max", "CFM");
  if (cfm.error) return { ok: false, error: cfm.error };

  const hpLabel = applyRangeToSpecs(specs, "Power Range (HP)", hp.min, hp.max, "HP");
  if (hpLabel && !specs["Power (HP/kW)"]) specs["Power (HP/kW)"] = hpLabel;
  applyRangeToSpecs(specs, "Working Pressure (Bar/PSI)", pressure.min, pressure.max, "Bar");
  applyRangeToSpecs(specs, "Air Delivery (CFM)", cfm.min, cfm.max, "CFM");

  const features = String(formData.get("features") || "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const payload = {
    name,
    slug,
    category_id,
    subcategory_id,
    oil_free: formData.get("oil_free") === "on" || formData.get("oil_free") === "true",
    hp_min: hp.min,
    hp_max: hp.max,
    pressure_bar_min: pressure.min,
    pressure_bar_max: pressure.max,
    cfm_min: cfm.min,
    cfm_max: cfm.max,
    short_description: String(formData.get("short_description") || "").trim() || null,
    full_description: String(formData.get("full_description") || "").trim() || null,
    specs,
    features,
    is_featured: formData.get("is_featured") === "on" || formData.get("is_featured") === "true",
    is_active: formData.get("is_active") === "on" || formData.get("is_active") === "true",
    meta_title: String(formData.get("meta_title") || "").trim() || null,
    meta_description: String(formData.get("meta_description") || "").trim() || null,
  };

  if (!name || !category_id) return { ok: false, error: "Name and category required" };

  // Media uploads
  const primary = formData.get("primary_image");
  if (primary && typeof primary === "object" && primary.size > 0) {
    const path = `products/${slug}-primary-${Date.now()}.${primary.name.split(".").pop()}`;
    const { error: upErr } = await supabase.storage.from("product-media").upload(path, primary);
    if (upErr) return { ok: false, error: upErr.message };
    const { data: pub } = supabase.storage.from("product-media").getPublicUrl(path);
    payload.image_url = pub.publicUrl;
    payload.image_path = path;
  }

  const datasheet = formData.get("datasheet");
  if (datasheet && typeof datasheet === "object" && datasheet.size > 0) {
    const path = `datasheets/${slug}-${Date.now()}.pdf`;
    const { error: upErr } = await supabase.storage.from("datasheets").upload(path, datasheet);
    if (upErr) return { ok: false, error: upErr.message };
    const { data: pub } = supabase.storage.from("datasheets").getPublicUrl(path);
    payload.datasheet_url = pub.publicUrl;
    payload.datasheet_path = path;
  }

  let result;
  if (id) {
    result = await supabase.from("products").update(payload).eq("id", id).select("*, category:categories(slug), subcategory:subcategories(slug)").single();
  } else {
    result = await supabase.from("products").insert(payload).select("*, category:categories(slug), subcategory:subcategories(slug)").single();
  }

  if (result.error) return { ok: false, error: result.error.message };
  const p = result.data;
  revalidateCatalog(p.slug, p.category?.slug, p.subcategory?.slug);
  revalidatePath("/admin/products");
  return { ok: true, id: p.id, slug: p.slug };
}

export async function adminDeleteProduct(id) {
  const supabase = await requireAdmin();
  const { data: product } = await supabase.from("products").select("*").eq("id", id).single();
  if (!product) return { ok: false, error: "Not found" };

  const paths = [];
  if (product.image_path) paths.push({ bucket: "product-media", path: product.image_path });
  if (product.datasheet_path) paths.push({ bucket: "datasheets", path: product.datasheet_path });
  for (const item of paths) {
    await supabase.storage.from(item.bucket).remove([item.path]);
  }

  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/products");
  revalidatePath(`/products/${product.slug}`);
  revalidatePath("/admin/products");
  return { ok: true };
}

export async function adminUpdateContactStatus(id, status, admin_notes) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("contact_inquiries")
    .update({ status, admin_notes })
    .eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/contacts");
  return { ok: true };
}

export async function adminDeleteContact(id) {
  const supabase = await requireAdmin();
  const { error } = await supabase.from("contact_inquiries").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/contacts");
  return { ok: true };
}

export async function adminSaveJob(formData) {
  const supabase = await requireAdmin();
  const id = formData.get("id");
  const title = String(formData.get("title") || "").trim();
  const payload = {
    title,
    slug: String(formData.get("slug") || slugify(title)).trim(),
    department: String(formData.get("department") || "").trim() || null,
    location: String(formData.get("location") || "").trim() || null,
    employment_type: String(formData.get("employment_type") || "").trim() || null,
    experience: String(formData.get("experience") || "").trim() || null,
    description: String(formData.get("description") || "").trim() || null,
    requirements: String(formData.get("requirements") || "")
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    is_active: formData.get("is_active") === "on" || formData.get("is_active") === "true",
  };
  const { error } = id
    ? await supabase.from("job_postings").update(payload).eq("id", id)
    : await supabase.from("job_postings").insert(payload);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/careers");
  revalidatePath("/careers");
  return { ok: true };
}

export async function adminUpdateApplicationStatus(id, status) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("career_applications")
    .update({ status })
    .eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/careers");
  return { ok: true };
}

export async function adminSaveDealer(formData) {
  const supabase = await requireAdmin();
  const id = formData.get("id");
  const payload = {
    company_name: String(formData.get("company_name") || "").trim(),
    contact_person: String(formData.get("contact_person") || "").trim() || null,
    email: String(formData.get("email") || "").trim() || null,
    phone: String(formData.get("phone") || "").trim() || null,
    city: String(formData.get("city") || "").trim() || null,
    state: String(formData.get("state") || "").trim() || null,
    country: String(formData.get("country") || "India").trim(),
    pincode: String(formData.get("pincode") || "").trim() || null,
    address: String(formData.get("address") || "").trim() || null,
    services: String(formData.get("services") || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    is_active: formData.get("is_active") === "on" || formData.get("is_active") === "true",
  };
  const { error } = id
    ? await supabase.from("dealers").update(payload).eq("id", id)
    : await supabase.from("dealers").insert(payload);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/dealers");
  revalidatePath("/dealers");
  return { ok: true };
}

export async function adminUpdateDealerApplication(id, status) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("dealer_applications")
    .update({ status })
    .eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/dealers");
  return { ok: true };
}

export async function adminUpdateServiceStatus(id, status) {
  const supabase = await requireAdmin();
  const { error } = await supabase
    .from("service_requests")
    .update({ status })
    .eq("id", id);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/admin/services");
  return { ok: true };
}

export async function adminSetMaintenanceMode(enabled) {
  const supabase = await requireAdmin();
  const maintenance_mode = Boolean(enabled);
  const { error } = await supabase
    .from("site_settings")
    .update({ maintenance_mode, updated_at: new Date().toISOString() })
    .eq("id", 1);
  if (error) return { ok: false, error: error.message };
  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/maintenance");
  revalidatePath("/", "layout");
  return { ok: true, maintenance_mode };
}
