"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { loginAction } from "@/app/login/actions";

type LoginFormState = {
  errors: Partial<Record<"email" | "password", string>>;
  message?: string;
  values: {
    email: string;
    password: string;
  };
};

const initialLoginFormState: LoginFormState = {
  errors: {},
  values: {
    email: "",
    password: ""
  }
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Entrando..." : "Entrar na demonstração"}
    </button>
  );
}

type FieldProps = {
  label: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ label, error, children }: FieldProps) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-semibold text-foreground">{label}</span>
      {children}
      {error ? <p className="text-sm text-[#a14d3a]">{error}</p> : <span className="block h-5" />}
    </label>
  );
}

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialLoginFormState);

  return (
    <form action={formAction} className="space-y-6">
      <Field label="Email" error={state.errors.email}>
        <input
          id="email"
          name="email"
          type="email"
          required
          defaultValue={state.values.email}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
          placeholder="demo@obraflow.local"
        />
      </Field>

      <Field label="Senha" error={state.errors.password}>
        <input
          id="password"
          name="password"
          type="password"
          required
          defaultValue={state.values.password}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
          placeholder="Digite a senha demo"
        />
      </Field>

      {state.message ? (
        <div className="rounded-2xl border border-[#ead7cf] bg-[#fff5f1] px-4 py-3 text-sm font-medium text-[#8a4d3a]">
          {state.message}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <p className="text-sm text-muted">
          Acesso simplificado para demonstração do MVP.
        </p>
        <SubmitButton />
      </div>
    </form>
  );
}
