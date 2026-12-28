"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { login } from "./actions";

const initialState = { error: null };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
      {pending ? "Checking…" : "Enter"} <span aria-hidden>→</span>
    </button>
  );
}

export default function LoginForm({ from }) {
  const [state, formAction] = useActionState(login, initialState);

  return (
    <form action={formAction} className="space-y-5" autoComplete="off">
      <input type="hidden" name="from" value={from} />
      <div className="space-y-2">
        <label htmlFor="password" className="label block">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          className="w-full rounded-[var(--radius-sm)] border border-border-strong bg-bg-subtle px-4 py-3 text-base text-text outline-none placeholder:text-text-secondary"
          placeholder="••••••••"
        />
      </div>

      {state?.error ? (
        <p role="alert" className="border border-border-strong px-4 py-2.5 body-m">
          {state.error}
        </p>
      ) : null}

      <SubmitButton />
    </form>
  );
}
