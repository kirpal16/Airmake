const PLACEHOLDER_HOSTS = ["your-project.supabase.co", "xxxx.supabase.co", "example.supabase.co"];

export function getSupabaseUrl() {
  return (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
}

export function getSupabaseKey() {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    ""
  ).trim();
}

export function isSupabaseConfigured() {
  const url = getSupabaseUrl();
  const key = getSupabaseKey();
  if (!url || !key) return false;
  if (key.includes("your-anon") || key.includes("your-publishable") || key === "eyJ...") {
    return false;
  }
  try {
    const host = new URL(url).hostname;
    if (PLACEHOLDER_HOSTS.includes(host)) return false;
    if (!host.endsWith(".supabase.co") && !host.includes("localhost")) {
      // still allow custom domains, but reject obvious placeholders
      if (host.includes("your-project")) return false;
    }
  } catch {
    return false;
  }
  return true;
}
