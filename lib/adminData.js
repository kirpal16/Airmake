import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export async function getAdminStats() {
  if (!isSupabaseConfigured()) {
    return {
      contacts: 0,
      pendingQuotes: 0,
      applications: 0,
      jobs: 0,
      products: 0,
      dealerApps: 0,
      services: 0,
      recentContacts: [],
      demo: true,
    };
  }
  const supabase = await createClient();
  const [
    contacts,
    pendingQuotes,
    applications,
    jobs,
    products,
    dealerApps,
    services,
    recentContacts,
  ] = await Promise.all([
    supabase.from("contact_inquiries").select("*", { count: "exact", head: true }),
    supabase
      .from("contact_inquiries")
      .select("*", { count: "exact", head: true })
      .in("status", ["New", "In Progress", "Quoted"]),
    supabase.from("career_applications").select("*", { count: "exact", head: true }),
    supabase.from("job_postings").select("*", { count: "exact", head: true }).eq("is_active", true),
    supabase.from("products").select("*", { count: "exact", head: true }),
    supabase
      .from("dealer_applications")
      .select("*", { count: "exact", head: true })
      .eq("status", "Pending"),
    supabase
      .from("service_requests")
      .select("*", { count: "exact", head: true })
      .eq("status", "Open"),
    supabase
      .from("contact_inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  return {
    contacts: contacts.count || 0,
    pendingQuotes: pendingQuotes.count || 0,
    applications: applications.count || 0,
    jobs: jobs.count || 0,
    products: products.count || 0,
    dealerApps: dealerApps.count || 0,
    services: services.count || 0,
    recentContacts: recentContacts.data || [],
    demo: false,
  };
}

export async function adminList(table, { order = "created_at", ascending = false } = {}) {
  if (!isSupabaseConfigured()) return [];
  const supabase = await createClient();
  try {
    const { data, error } = await supabase.from(table).select("*").order(order, { ascending });
    if (error) return [];
    return data || [];
  } catch {
    return [];
  }
}
