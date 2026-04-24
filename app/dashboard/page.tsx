import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const statusLabels = {
  EM_ANDAMENTO: "Em andamento",
  PAUSADA: "Pausada",
  CONCLUIDA: "Concluída",
  APROVADA: "Aprovada",
  ORCAMENTO: "Orçamento"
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

const metricCards = [
  {
    key: "total",
    label: "Total de obras",
    accent: "text-foreground",
    description: "Base cadastrada no sistema"
  },
  {
    key: "andamento",
    label: "Em andamento",
    accent: "text-[#1f6a4e]",
    description: "Frentes ativas no momento"
  },
  {
    key: "concluidas",
    label: "Concluídas",
    accent: "text-[#456038]",
    description: "Obras finalizadas com entrega"
  },
  {
    key: "pausadas",
    label: "Pausadas",
    accent: "text-[#8a4d34]",
    description: "Projetos aguardando retomada"
  }
] as const;

export default async function DashboardPage() {
  const [totalObras, obrasEmAndamento, obrasConcluidas, obrasPausadas, proximasObras] =
    await prisma.$transaction([
      prisma.obra.count(),
      prisma.obra.count({
        where: { status: "EM_ANDAMENTO" }
      }),
      prisma.obra.count({
        where: { status: "CONCLUIDA" }
      }),
      prisma.obra.count({
        where: { status: "PAUSADA" }
      }),
      prisma.obra.findMany({
        orderBy: [{ prazo: "asc" }, { nome: "asc" }],
        take: 5,
        select: {
          id: true,
          nome: true,
          cliente: true,
          status: true,
          prazo: true
        }
      })
    ]);

  const hasData = totalObras > 0;

  const metricValues = {
    total: totalObras,
    andamento: obrasEmAndamento,
    concluidas: obrasConcluidas,
    pausadas: obrasPausadas
  };

  return (
    <section className="space-y-6">
      <div className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
              Dashboard
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">
              Visão geral das obras e do ritmo operacional
            </h1>
            <p className="text-base leading-7 text-muted">
              Acompanhe os principais números do sistema com base nos dados reais
              cadastrados no banco.
            </p>
          </div>

          <Link
            href="/obras"
            className="inline-flex items-center justify-center rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
          >
            Ver obras
          </Link>
        </div>
      </div>

      {!hasData ? (
        <section className="rounded-[28px] border border-dashed border-border bg-white/75 p-10 text-center shadow-soft">
          <div className="mx-auto max-w-xl space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Nenhum dado disponível no dashboard
            </h2>
            <p className="text-base leading-7 text-muted">
              Assim que as primeiras obras forem cadastradas, este painel exibirá as
              métricas principais do sistema.
            </p>
            <div className="pt-3">
              <Link
                href="/obras/nova"
                className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
              >
                Cadastrar primeira obra
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metricCards.map((card) => (
              <article
                key={card.key}
                className="rounded-[24px] border border-border bg-white/90 p-6 shadow-soft"
              >
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                  {card.label}
                </p>
                <p className={`mt-4 text-4xl font-semibold tracking-tight ${card.accent}`}>
                  {metricValues[card.key]}
                </p>
                <p className="mt-2 text-sm text-muted">{card.description}</p>
              </article>
            ))}
          </section>

          <section className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div className="space-y-2">
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
                  Prazos
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Obras mais próximas do prazo
                </h2>
              </div>
              <p className="text-sm text-muted">Lista curta para acompanhamento rápido.</p>
            </div>

            <div className="mt-6 grid gap-4">
              {proximasObras.map((obra) => (
                <Link
                  key={obra.id}
                  href={`/obras/${obra.id}`}
                  className="group rounded-[24px] border border-border bg-white/85 p-5 transition hover:-translate-y-0.5 hover:border-accent/40 hover:bg-white"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-semibold tracking-tight text-foreground">
                          {obra.nome}
                        </h3>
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
                        Abrir obra
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </section>
  );
}
