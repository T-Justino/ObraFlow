import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const statusLabels = {
  ORCAMENTO: "Orçamento",
  APROVADA: "Aprovada",
  EM_ANDAMENTO: "Em andamento",
  PAUSADA: "Pausada",
  CONCLUIDA: "Concluída"
} as const;

const statusStyles = {
  ORCAMENTO: "bg-[#efe7cf] text-[#6f5620]",
  APROVADA: "bg-[#d9e7fd] text-[#28538f]",
  EM_ANDAMENTO: "bg-[#d8eee4] text-[#1f6a4e]",
  PAUSADA: "bg-[#f3ded5] text-[#8a4d34]",
  CONCLUIDA: "bg-[#dde7d6] text-[#456038]"
} as const;

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "medium",
    timeZone: "UTC"
  }).format(date);
}

export default async function ObrasPage() {
  const obras = await prisma.obra.findMany({
    orderBy: [{ prazo: "asc" }, { nome: "asc" }],
    select: {
      id: true,
      nome: true,
      cliente: true,
      status: true,
      prazo: true
    }
  });

  return (
    <section className="space-y-6">
      <div className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
                Obras
              </p>
              <span className="inline-flex rounded-full bg-accentSoft px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {obras.length} cadastradas
              </span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Listagem de obras em andamento comercial e operacional
            </h1>
            <p className="text-base leading-7 text-muted">
              Acompanhe as obras cadastradas no banco com uma visão direta de cliente,
              status atual e prazo previsto.
            </p>
          </div>

          <Link
            href="/obras/nova"
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            Nova obra
          </Link>
        </div>
      </div>

      {obras.length === 0 ? (
        <section className="rounded-[28px] border border-dashed border-border bg-white/75 p-10 text-center shadow-soft">
          <div className="mx-auto max-w-xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Nenhuma obra cadastrada
            </h2>
            <p className="text-base leading-7 text-muted">
              Assim que o banco tiver registros, a listagem aparecerá aqui com os
              principais dados de cada obra.
            </p>
            <div className="pt-3">
              <Link
                href="/obras/nova"
                className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
              >
                Criar primeira obra
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <div className="grid gap-4">
          {obras.map((obra) => (
            <Link
              key={obra.id}
              href={`/obras/${obra.id}`}
              className="group rounded-[24px] border border-border bg-white/90 p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white"
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                      {obra.nome}
                    </h2>
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                        statusStyles[obra.status]
                      }`}
                    >
                      {statusLabels[obra.status]}
                    </span>
                  </div>

                  <p className="text-sm text-muted">
                    Cliente: <span className="font-semibold text-foreground">{obra.cliente}</span>
                  </p>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  <div className="space-y-1">
                    <p className="font-semibold uppercase tracking-[0.16em] text-muted">
                      Prazo
                    </p>
                    <p className="font-semibold text-foreground">{formatDate(obra.prazo)}</p>
                  </div>

                  <span className="text-sm font-semibold text-accent transition group-hover:translate-x-0.5">
                    Ver detalhe
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
