"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CircleAlert, LogIn } from "lucide-react";
import { login, type LoginState } from "@/app/admin/login/actions";

const initialState: LoginState = {};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold tracking-wide text-bark uppercase shadow-sm shadow-bark/10 transition-colors hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
    >
      <LogIn className="h-4 w-4" strokeWidth={2} />
      {pending ? "Signing in..." : "Sign In"}
    </button>
  );
}

export function LoginForm({ from }: { from: string }) {
  const [state, formAction] = useActionState(login, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="from" value={from} />
      <div>
        <label htmlFor="password" className="mb-2 block text-sm font-semibold text-bark">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          className="w-full rounded-xl border border-bark/15 bg-paper px-4 py-3 text-sm text-bark placeholder:text-bark-light/50 focus:border-sage-dark focus:ring-2 focus:ring-sage-dark/20 focus:outline-none"
          placeholder="Enter the admin password"
        />
      </div>

      {state.error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-timber/30 bg-timber-light/20 px-4 py-3 text-sm text-timber"
        >
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={1.75} />
          {state.error}
        </p>
      )}

      <SubmitButton />
    </form>
  );
}
