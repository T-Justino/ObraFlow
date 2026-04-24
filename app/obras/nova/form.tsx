"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createObraAction } from "@/app/obras/nova/actions";

type CreateObraFormState = {
  errors: Partial<
    Record<"nome" | "cliente" | "endereco" | "status" | "prazo" | "descricao", string>
  >;
  message?: string;
  values: {
    nome: string;
    cliente: string;
    endereco: string;
    status: string;
    prazo: string;
    descricao: string;
  };
};

const initialCreateObraFormState: CreateObraFormState = {
  errors: {},
  values: {
    nome: "",
    cliente: "",
    endereco: "",
    status: "ORCAMENTO",
    prazo: "",
    descricao: ""
  }
};

const statusOptions = [
  { value: "ORCAMENTO", label: "Orçamento" },
  { value: "APROVADA", label: "Aprovada" },
  { value: "EM_ANDAMENTO", label: "Em andamento" },
  { value: "PAUSADA", label: "Pausada" },
  { value: "CONCLUIDA", label: "Concluída" }
] as const;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Salvando..." : "Criar obra"}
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

export function NovaObraForm() {
  const [state, formAction] = useActionState(createObraAction, initialCreateObraFormState);

  return (
    <form action={formAction} className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Nome" error={state.errors.nome}>
          <input
            id="nome"
            name="nome"
            required
            defaultValue={state.values.nome}
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
            placeholder="Ex.: Reforma da cobertura bloco B"
          />
        </Field>

        <Field label="Cliente" error={state.errors.cliente}>
          <input
            id="cliente"
            name="cliente"
            required
            defaultValue={state.values.cliente}
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
            placeholder="Ex.: Condomínio Parque Central"
          />
        </Field>

        <Field label="Endereço" error={state.errors.endereco}>
          <input
            id="endereco"
            name="endereco"
            required
            defaultValue={state.values.endereco}
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
            placeholder="Rua, número, bairro, cidade"
          />
        </Field>

        <Field label="Status" error={state.errors.status}>
          <select
            id="status"
            name="status"
            required
            defaultValue={state.values.status}
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Prazo" error={state.errors.prazo}>
          <input
            id="prazo"
            name="prazo"
            type="date"
            required
            defaultValue={state.values.prazo}
            className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
          />
        </Field>
      </div>

      <Field label="Descrição" error={state.errors.descricao}>
        <textarea
          id="descricao"
          name="descricao"
          rows={6}
          required
          defaultValue={state.values.descricao}
          className="w-full rounded-[24px] border border-border bg-white px-4 py-3 text-base text-foreground outline-none transition focus:border-accent"
          placeholder="Descreva o escopo principal da obra."
        />
      </Field>

      {state.message ? (
        <div className="rounded-2xl border border-[#ead7cf] bg-[#fff5f1] px-4 py-3 text-sm font-medium text-[#8a4d34]">
          {state.message}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
        <p className="text-sm text-muted">
          Todos os campos deste MVP são obrigatórios para criar a obra.
        </p>
        <SubmitButton />
      </div>
    </form>
  );
}
