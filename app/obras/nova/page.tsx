import Link from "next/link";
import { NovaObraForm } from "@/app/obras/nova/form";

export default function NovaObraPage() {
  return (
    <section className="space-y-6">
      <div className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
              Nova obra
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Cadastro inicial de obra
            </h1>
            <p className="text-base leading-7 text-muted">
              Preencha os dados principais para registrar uma nova obra e enviar o
              item diretamente para a listagem.
            </p>
          </div>

          <Link
            href="/obras"
            className="inline-flex items-center justify-center rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
          >
            Voltar para obras
          </Link>
        </div>
      </div>

      <section className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
        <div className="space-y-6">
          <div className="rounded-[24px] border border-border bg-white/80 p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
              Orientação rápida
            </p>
            <p className="mt-3 text-base leading-7 text-foreground">
              Preencha os dados principais da obra para que ela entre direto na
              listagem e fique disponível no dashboard e na tela de detalhe.
            </p>
          </div>

          <NovaObraForm />
        </div>
      </section>
    </section>
  );
}
