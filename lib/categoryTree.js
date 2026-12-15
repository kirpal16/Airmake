import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

/** Fallback static tree when Supabase is not configured (dev / build). */
export const fallbackCategoryTree = [
  {
    id: "demo-cat-screw",
    name: "Rotary Screw Compressors",
    slug: "rotary-screw-compressors",
    description:
      "Energy-efficient rotary screw air compressors for continuous industrial duty in Ahmedabad, Gujarat, and across India. Fixed speed and VSD options for factories, CNC shops, and process plants.",
    meta_title: "Screw Air Compressors in Ahmedabad | Airmake",
    meta_description:
      "Buy rotary screw air compressors in Ahmedabad from Airmake. Fixed speed & VSD models for Gujarat and India industries.",
    seo_keywords:
      "screw air compressor Ahmedabad, rotary screw air compressor Gujarat, VSD screw compressor India",
    is_active: true,
    sort_order: 1,
    subcategories: [
      {
        id: "demo-sub-fixed",
        name: "Fixed Speed",
        slug: "fixed-speed",
        description: "Fixed speed rotary screw compressors for stable base-load duty.",
        meta_title: "Fixed Speed Screw Air Compressor Ahmedabad | Airmake",
        meta_description: "Fixed speed rotary screw compressors from Airmake Ahmedabad.",
      },
      {
        id: "demo-sub-vsd",
        name: "VSD / Variable Speed",
        slug: "vsd-variable-speed",
        description: "VSD screw compressors that cut energy use on variable demand.",
        meta_title: "VSD Screw Air Compressor Ahmedabad | Airmake",
        meta_description:
          "Variable speed drive screw compressors for energy savings in Gujarat industries.",
      },
      { id: "demo-sub-belt", name: "Belt Drive", slug: "belt-drive", description: "Belt-driven screw packages." },
      { id: "demo-sub-direct", name: "Direct Drive", slug: "direct-drive", description: "Direct-drive screw compressors." },
    ],
  },
  {
    id: "demo-cat-piston",
    name: "Reciprocating / Piston Compressors",
    slug: "reciprocating-piston-compressors",
    description:
      "Reliable reciprocating piston air compressors for workshops and intermittent duty applications across Ahmedabad and Gujarat.",
    meta_title: "Reciprocating Piston Air Compressors Ahmedabad | Airmake",
    meta_description: "Single and two-stage piston air compressors from Airmake, Naroda Ahmedabad.",
    is_active: true,
    sort_order: 2,
    subcategories: [
      { id: "demo-sub-single", name: "Single Stage", slug: "single-stage", description: "Single-stage piston compressors." },
      {
        id: "demo-sub-two",
        name: "Two Stage",
        slug: "two-stage",
        description: "Two-stage piston compressors for higher pressures.",
        meta_title: "Two Stage Piston Air Compressor Ahmedabad | Airmake",
      },
      { id: "demo-sub-oilp", name: "Oil-Lubricated Piston", slug: "oil-lubricated-piston", description: "Oil-lubricated piston units." },
    ],
  },
  {
    id: "demo-cat-oilfree",
    name: "Oil-Free Compressors",
    slug: "oil-free-compressors",
    description:
      "Oil-free air compressors for pharmaceuticals, food & beverage, and critical process air requiring clean ISO 8573-1 focused quality.",
    meta_title: "Oil Free Air Compressors in Ahmedabad | Airmake",
    meta_description:
      "Oil-free screw, scroll and piston compressors from Airmake Ahmedabad for clean air applications in India.",
    is_active: true,
    sort_order: 3,
    subcategories: [
      {
        id: "demo-sub-ofs",
        name: "Oil-Free Screw",
        slug: "oil-free-screw",
        description: "Oil-free screw for critical clean-air processes.",
        meta_title: "Oil Free Screw Compressor Ahmedabad | Airmake",
      },
      { id: "demo-sub-scroll", name: "Oil-Free Scroll", slug: "oil-free-scroll", description: "Quiet oil-free scroll compressors." },
      { id: "demo-sub-ofp", name: "Oil-Free Piston", slug: "oil-free-piston", description: "Oil-free piston for lab use." },
    ],
  },
  {
    id: "demo-cat-hp",
    name: "High-Pressure & Centrifugal",
    slug: "high-pressure-centrifugal",
    description:
      "High-pressure boosters, centrifugal, and PET high-pressure solutions for specialty industrial air needs in India.",
    meta_title: "High Pressure Air Compressors Ahmedabad | Airmake",
    is_active: true,
    sort_order: 4,
    subcategories: [
      {
        id: "demo-sub-booster",
        name: "High-Pressure Booster",
        slug: "high-pressure-booster",
        description: "Boosters for elevated discharge pressures.",
        meta_title: "High Pressure Booster Compressor Ahmedabad | Airmake",
      },
      { id: "demo-sub-cent", name: "Centrifugal", slug: "centrifugal", description: "Centrifugal solutions for large flow." },
      { id: "demo-sub-pet", name: "PET High Pressure", slug: "pet-high-pressure", description: "PET bottle blowing packages." },
    ],
  },
  {
    id: "demo-cat-dryers",
    name: "Air Dryers & Line Filters",
    slug: "air-dryers-line-filters",
    description:
      "Refrigerated and desiccant dryers, line filters, and air receivers for dry, clean compressed air systems in Ahmedabad plants.",
    meta_title: "Air Dryers & Line Filters Ahmedabad | Airmake",
    is_active: true,
    sort_order: 5,
    subcategories: [
      {
        id: "demo-sub-ref",
        name: "Refrigerated Dryer",
        slug: "refrigerated-dryer",
        description: "Refrigerated dryers for general plant air.",
        meta_title: "Refrigerated Air Dryer Ahmedabad | Airmake",
      },
      { id: "demo-sub-des", name: "Desiccant Dryer", slug: "desiccant-dryer", description: "Desiccant dryers for low dew points." },
      { id: "demo-sub-filt", name: "Line Filters", slug: "line-filters", description: "Coalescing and particulate line filters." },
      { id: "demo-sub-recv", name: "Air Receivers", slug: "air-receivers", description: "Air receiver tanks." },
    ],
  },
  {
    id: "demo-cat-spares",
    name: "Genuine Spare Parts & Lubricants",
    slug: "spare-parts-lubricants",
    description:
      "Genuine filters, separators, lubricants, service kits and consumables for Airmake compressors across Gujarat and India.",
    meta_title: "Air Compressor Spare Parts Ahmedabad | Airmake",
    is_active: true,
    sort_order: 6,
    subcategories: [
      { id: "demo-sub-fs", name: "Filters & Separators", slug: "filters-separators", description: "Oil separators and air filters." },
      { id: "demo-sub-lube", name: "Lubricants", slug: "lubricants", description: "Compressor oils and lubricants." },
      { id: "demo-sub-kits", name: "Service Kits", slug: "service-kits", description: "Scheduled maintenance kits." },
      { id: "demo-sub-cons", name: "Consumables", slug: "consumables", description: "Belts, seals and consumables." },
    ],
  },
];

export async function getCategoryTree({ activeOnly = true } = {}) {
  if (!isSupabaseConfigured()) return fallbackCategoryTree;

  try {
    const supabase = await createClient();
    if (!supabase) return fallbackCategoryTree;

    let catQuery = supabase
      .from("categories")
      .select("*")
      .order("sort_order", { ascending: true });
    let subQuery = supabase
      .from("subcategories")
      .select("*")
      .order("sort_order", { ascending: true });

    if (activeOnly) {
      catQuery = catQuery.eq("is_active", true);
      subQuery = subQuery.eq("is_active", true);
    }

    const [{ data: categories, error: catError }, { data: subcategories, error: subError }] =
      await Promise.all([catQuery, subQuery]);

    // Schema not applied, network/DNS issues, or empty DB → silent demo fallback
    if (catError || subError || !categories?.length) {
      return fallbackCategoryTree;
    }

    return categories.map((cat) => ({
      ...cat,
      subcategories: (subcategories || []).filter((s) => s.category_id === cat.id),
    }));
  } catch {
    return fallbackCategoryTree;
  }
}

export async function getCategoryBySlug(slug) {
  const tree = await getCategoryTree({ activeOnly: true });
  return tree.find((c) => c.slug === slug) || null;
}

export async function getSubcategoryBySlugs(categorySlug, subSlug) {
  const category = await getCategoryBySlug(categorySlug);
  if (!category) return { category: null, subcategory: null };
  const subcategory =
    (category.subcategories || []).find((s) => s.slug === subSlug) || null;
  return { category, subcategory };
}

export async function getNavCategories() {
  try {
    const tree = await getCategoryTree({ activeOnly: true });
    return tree?.length ? tree : fallbackCategoryTree;
  } catch {
    return fallbackCategoryTree;
  }
}
