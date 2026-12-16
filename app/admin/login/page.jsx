"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import Logo from "@/components/layout/Logo";
import Field from "@/components/ui/Field";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e) {
    e.preventDefault();
    setError("");
    startTransition(async () => {
      if (!isSupabaseConfigured()) {
        setError("Configure NEXT_PUBLIC_SUPABASE_URL and PUBLISHABLE_KEY first.");
        return;
      }
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (authError) {
        setError(authError.message);
        return;
      }
      router.replace("/admin");
      router.refresh();
    });
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-carbon px-4 py-12">
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="industrial-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative w-full max-w-md space-y-5">
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-carbon-soft/95 text-white shadow-2xl backdrop-blur-xl">
          <div className="h-1 w-full bg-gradient-to-r from-crimson via-crimson-deep to-white/20" />
          <form onSubmit={onSubmit} className="space-y-5 p-7 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <Logo light />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-silver">
                <Lock className="h-3 w-3 text-crimson" />
                Secure
              </span>
            </div>

            <div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-white">
                Admin Portal
              </h1>
              <p className="mt-1 text-sm text-silver/80">
                Sign in with your authorized Airmake account.
              </p>
            </div>

            <Field label="Email" dark required>
              <Input
                dark
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@airmake.in"
                autoComplete="username"
              />
            </Field>
            <Field label="Password" dark required>
              <PasswordInput
                dark
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </Field>

            {error ? (
              <p className="rounded-xl border border-crimson/30 bg-crimson/10 px-3.5 py-2.5 text-xs font-medium text-crimson">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-xl bg-crimson py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-deep disabled:opacity-60"
            >
              {pending ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>

        <div className="text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-silver/75 transition hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-crimson" />
            Back to Airmake Website
          </Link>
        </div>
      </div>
    </div>
  );
}
