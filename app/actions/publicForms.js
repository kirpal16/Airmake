"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

function honeypotBlocked(formData) {
  return Boolean(formData.get("website"));
}

export async function submitContact(prevState, formData) {
  if (honeypotBlocked(formData)) return { ok: true, message: "Submitted." };

  const payload = {
    full_name: String(formData.get("full_name") || "").trim(),
    company_name: String(formData.get("company_name") || "").trim() || null,
    email: String(formData.get("email") || "").trim(),
    phone: String(formData.get("phone") || "").trim() || null,
    inquiry_type: String(formData.get("inquiry_type") || "General Inquiry"),
    product_interest: String(formData.get("product_interest") || "").trim() || null,
    message: String(formData.get("message") || "").trim() || null,
  };

  if (!payload.full_name || !payload.email) {
    return { ok: false, error: "Name and email are required." };
  }

  if (!isSupabaseConfigured()) {
    return {
      ok: true,
      message:
        "Thanks! Your inquiry was received (demo mode — connect Supabase to store leads).",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("contact_inquiries").insert(payload);
  if (error) return { ok: false, error: error.message };
  return { ok: true, message: "Thank you. Our team will contact you shortly." };
}

export async function submitDealerApplication(prevState, formData) {
  if (honeypotBlocked(formData)) return { ok: true, message: "Submitted." };

  const payload = {
    company_name: String(formData.get("company_name") || "").trim(),
    contact_person: String(formData.get("contact_person") || "").trim() || null,
    email: String(formData.get("email") || "").trim(),
    phone: String(formData.get("phone") || "").trim() || null,
    city: String(formData.get("city") || "").trim() || null,
    state: String(formData.get("state") || "").trim() || null,
    years_in_business: formData.get("years_in_business")
      ? Number(formData.get("years_in_business"))
      : null,
    message: String(formData.get("message") || "").trim() || null,
  };

  if (!payload.company_name || !payload.email) {
    return { ok: false, error: "Company name and email are required." };
  }

  if (!isSupabaseConfigured()) {
    return {
      ok: true,
      message: "Application received (demo mode — connect Supabase to store applications).",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("dealer_applications").insert(payload);
  if (error) return { ok: false, error: error.message };
  return { ok: true, message: "Application submitted. We will review shortly." };
}

export async function submitServiceRequest(prevState, formData) {
  if (honeypotBlocked(formData)) return { ok: true, message: "Submitted." };

  const payload = {
    customer_name: String(formData.get("customer_name") || "").trim(),
    company_name: String(formData.get("company_name") || "").trim() || null,
    email: String(formData.get("email") || "").trim(),
    phone: String(formData.get("phone") || "").trim() || null,
    compressor_model: String(formData.get("compressor_model") || "").trim() || null,
    serial_number: String(formData.get("serial_number") || "").trim() || null,
    service_type: String(formData.get("service_type") || "Breakdown"),
    issue_description: String(formData.get("issue_description") || "").trim() || null,
  };

  if (!payload.customer_name || !payload.email) {
    return { ok: false, error: "Name and email are required." };
  }

  if (!isSupabaseConfigured()) {
    return {
      ok: true,
      message: "Service request received (demo mode — connect Supabase to store tickets).",
    };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("service_requests").insert(payload);
  if (error) return { ok: false, error: error.message };
  return { ok: true, message: "Service request submitted. Our team will respond soon." };
}

export async function submitCareerApplication(prevState, formData) {
  if (honeypotBlocked(formData)) return { ok: true, message: "Submitted." };

  const full_name = String(formData.get("full_name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim() || null;
  const job_id = String(formData.get("job_id") || "").trim() || null;
  const experience_years = formData.get("experience_years")
    ? Number(formData.get("experience_years"))
    : null;
  const current_company = String(formData.get("current_company") || "").trim() || null;
  const cover_letter = String(formData.get("cover_letter") || "").trim() || null;
  const resume = formData.get("resume");

  if (!full_name || !email) {
    return { ok: false, error: "Name and email are required." };
  }

  if (!isSupabaseConfigured()) {
    return {
      ok: true,
      message: "Application received (demo mode — connect Supabase to store resumes).",
    };
  }

  const supabase = await createClient();
  let resume_path = null;

  if (resume && typeof resume === "object" && resume.size > 0) {
    if (resume.size > 5 * 1024 * 1024) {
      return { ok: false, error: "Resume must be under 5MB." };
    }
    const ext = resume.name?.split(".").pop() || "pdf";
    const path = `${Date.now()}-${full_name.replace(/\s+/g, "-").toLowerCase()}.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from("resumes")
      .upload(path, resume, { upsert: false });
    if (uploadError) return { ok: false, error: uploadError.message };
    resume_path = path;
  }

  const { error } = await supabase.from("career_applications").insert({
    job_id: job_id || null,
    full_name,
    email,
    phone,
    experience_years,
    current_company,
    cover_letter,
    resume_path,
  });

  if (error) return { ok: false, error: error.message };
  return { ok: true, message: "Application submitted successfully." };
}
