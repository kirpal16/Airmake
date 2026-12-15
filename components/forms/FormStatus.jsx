"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";

function SubmitButton({ label = "Submit" }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-crimson-deep disabled:opacity-60"
    >
      {pending ? "Sending…" : label}
    </button>
  );
}

export default function ActionForm({
  action,
  children,
  submitLabel,
  className,
  initialState = { ok: false, error: "", message: "" },
}) {
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className={className}>
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      {children}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <SubmitButton label={submitLabel} />
        {state?.error ? <p className="text-sm text-crimson">{state.error}</p> : null}
        {state?.ok && state?.message ? (
          <p className="text-sm text-emerald-600">{state.message}</p>
        ) : null}
      </div>
    </form>
  );
}
