"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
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
    <div className="industrial-grid flex min-h-screen items-center justify-center bg-carbon px-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-5 rounded-2xl border border-white/10 bg-carbon-soft/95 p-8 text-white shadow-2xl backdrop-blur"
      >
        <Logo light />
        <div>
          <h1 className="font-display text-2xl font-semibold">Admin Portal</h1>
          <p className="mt-1 text-sm text-silver">Sign in with your Supabase Auth account.</p>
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
        {error ? <p className="text-sm text-crimson">{error}</p> : null}
        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-lg bg-crimson py-2.5 text-sm font-semibold shadow-sm disabled:opacity-60"
        >
          {pending ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
