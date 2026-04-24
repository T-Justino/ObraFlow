"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { createChecklistItemAction } from "@/app/obras/[id]/actions";

type CreateChecklistItemFormState = {
  errors: Partial<Record<"titulo", string>>;
  message?: string;
  values: {
    titulo: string;
  };
};

const initialCreateChecklistItemFormState: CreateChecklistItemFormState = {
  errors: {},
  values: {
    titulo: ""
  }
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-70"
    >
      {pending ? "Adicionando..." : "Adicionar item"}
    </button>
  );
}

export function ChecklistCreateForm({ obraId }: { obraId: string }) {
  const createAction = createChecklistItemAction.bind(null, obraId);
  const [state, formAction] = useActionState(
    createAction,
    initialCreateChecklistItemFormState
  );

  return (
    <form action={formAction} className="space-y-4 rounded-[24px] border border-border bg-white/80 p-5">
      <div className="space-y-2">
        <label
          htmlFor="titulo"
          className="text-sm font-semibold uppercase tracking-[0.16em] text-muted"
        >
          Novo item
        </label>
        <input
          id="titulo"
          name="titulo"
          required
          defaultValue={state.values.titulo}
          className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition focus:border-accent"
          placeholder="Ex.: Comprar revestimentos do banheiro"
        />
        {state.errors.titulo ? (
          <p className="text-sm text-[#a14d3a]">{state.errors.titulo}</p>
        ) : null}
      </div>

      {state.message ? (
        <div className="rounded-2xl border border-[#ead7cf] bg-[#fff5f1] px-4 py-3 text-sm font-medium text-[#8a4d34]">
          {state.message}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted">Itens novos entram como pendentes.</p>
        <SubmitButton />
      </div>
    </form>
  );
}
