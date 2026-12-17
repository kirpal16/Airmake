import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";
import {
  getSupabaseKey,
  getSupabaseUrl,
  isSupabaseConfigured,
} from "@/lib/supabase/config";

async function readMaintenanceMode() {
  if (!isSupabaseConfigured()) return false;

  try {
    const endpoint = `${getSupabaseUrl()}/rest/v1/site_settings?id=eq.1&select=maintenance_mode`;
    const key = getSupabaseKey();
    const response = await fetch(endpoint, {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
      cache: "no-store",
    });
    if (!response.ok) return false;
    const rows = await response.json();
    return Boolean(rows?.[0]?.maintenance_mode);
  } catch {
    return false;
  }
}

function redirectTo(request, pathname) {
  const redirectUrl = request.nextUrl.clone();
  redirectUrl.pathname = pathname;
  redirectUrl.search = "";
  return NextResponse.redirect(redirectUrl);
}

async function applyMaintenanceGate(request) {
  const path = request.nextUrl.pathname;
  const isMaintenancePath = path === "/maintenance";
  const enabled = await readMaintenanceMode();

  if (enabled && !isMaintenancePath) {
    return redirectTo(request, "/maintenance");
  }

  if (!enabled && isMaintenancePath) {
    return redirectTo(request, "/");
  }

  return NextResponse.next({ request });
}

export async function updateSession(request) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const path = request.nextUrl.pathname;
  const isAdmin = path.startsWith("/admin");
  const isLogin = path === "/admin/login";

  if (!isAdmin) {
    return applyMaintenanceGate(request);
  }

  if (!isSupabaseConfigured()) {
    if (!isLogin) {
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = "/admin/login";
      return NextResponse.redirect(redirectUrl);
    }
    return supabaseResponse;
  }

  const supabase = createServerClient(getSupabaseUrl(), getSupabaseKey(), {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        supabaseResponse = NextResponse.next({
          request,
        });
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!isLogin && !user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/admin/login";
    redirectUrl.searchParams.set("redirect", path);
    return NextResponse.redirect(redirectUrl);
  }

  if (isLogin && user) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/admin";
    return NextResponse.redirect(redirectUrl);
  }

  return supabaseResponse;
}
