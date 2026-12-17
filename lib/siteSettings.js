import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function getSiteSettings() {
  if (!isSupabaseConfigured()) {
    return { maintenance_mode: false, demo: true, missing: false };
  }

  const supabase = await createClient();
  if (!supabase) {
    return { maintenance_mode: false, demo: true, missing: false };
  }

  try {
    const { data, error } = await supabase
      .from("site_settings")
      .select("maintenance_mode, updated_at")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) {
      return { maintenance_mode: false, demo: false, missing: true };
    }

    return {
      maintenance_mode: Boolean(data.maintenance_mode),
      updated_at: data.updated_at,
      demo: false,
      missing: false,
    };
  } catch {
    return { maintenance_mode: false, demo: false, missing: true };
  }
}
