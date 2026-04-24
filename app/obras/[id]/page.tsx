import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ChecklistCreateForm } from "@/app/obras/[id]/checklist-create-form";
import { toggleChecklistItemAction } from "@/app/obras/[id]/actions";

export const dynamic = "force-dynamic";

const statusLabels = {
  ORCAMENTO: "Orçamento",
  APROVADA: "Aprovada",
  EM_ANDAMENTO: "Em andamento",
  PAUSADA: "Pausada",
  CONCLUIDA: "Concluída"
} as const;

const statusStyles = {
  ORCAMENTO: "bg-[#efe7cf] text-[#6f5620] border-[#e2d4a5]",
  APROVADA: "bg-[#d9e7fd] text-[#28538f] border-[#bdd3f7]",
  EM_ANDAMENTO: "bg-[#d8eee4] text-[#1f6a4e] border-[#b6dec9]",
  PAUSADA: "bg-[#f3ded5] text-[#8a4d34] border-[#e9c3b5]",
  CONCLUIDA: "bg-[#dde7d6] text-[#456038] border-[#c7d7bb]"
} as const;

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeZone: "UTC"
  }).format(date);
}

type ObraDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ObraDetailPage({ params }: ObraDetailPageProps) {
  const { id } = await params;

  const obra = await prisma.obra.findUnique({
    where: { id },
    select: {
      id: true,
      nome: true,
      cliente: true,
      endereco: true,
      status: true,
      prazo: true,
      descricao: true,
      checklistItens: {
        orderBy: [{ concluido: "asc" }, { titulo: "asc" }],
        select: {
          id: true,
          titulo: true,
          concluido: true
        }
      }
    }
  });

  if (!obra) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
                Obra
              </p>
              <span
                className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                  statusStyles[obra.status]
                }`}
              >
                {statusLabels[obra.status]}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {obra.nome}
              </h1>
              <p className="text-base leading-7 text-muted">
                Visão consolidada da obra com dados principais e uma área reservada
                para a evolução do checklist operacional.
              </p>
            </div>
          </div>

          <Link
            href="/obras"
            className="inline-flex items-center justify-center rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
          >
            Voltar para obras
          </Link>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.85fr)]">
        <section className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
          <div className="mb-8 grid gap-4 rounded-[24px] border border-border bg-white/70 p-5 md:grid-cols-3">
            <div className="space-y-1">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Status atual
              </p>
              <p className="text-base font-semibold text-foreground">
                {statusLabels[obra.status]}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Checklist
              </p>
              <p className="text-base font-semibold text-foreground">
                {obra.checklistItens.length} item{obra.checklistItens.length === 1 ? "" : "s"}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Prazo
              </p>
              <p className="text-base font-semibold text-foreground">{formatDate(obra.prazo)}</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Cliente
              </p>
              <p className="text-lg font-semibold text-foreground">{obra.cliente}</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Prazo
              </p>
              <p className="text-lg font-semibold text-foreground">{formatDate(obra.prazo)}</p>
            </div>

            <div className="space-y-2 md:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Endereço
              </p>
              <p className="text-base leading-7 text-foreground">{obra.endereco}</p>
            </div>

            <div className="space-y-2 md:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Descrição
              </p>
              <p className="text-base leading-7 text-foreground">{obra.descricao}</p>
            </div>
          </div>
        </section>

        <aside className="rounded-[28px] border border-border bg-card p-8 shadow-soft">
          <div className="space-y-5">
            <div className="space-y-2">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
                Checklist
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Acompanhamento da obra
              </h2>
              <p className="text-sm leading-6 text-muted">
                Registre itens operacionais e acompanhe o que ainda está pendente ou
                já foi concluído nesta obra.
              </p>
            </div>

            <ChecklistCreateForm obraId={obra.id} />

            {obra.checklistItens.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-border bg-white/70 p-6">
                <p className="text-sm font-medium text-muted">
                  Nenhum item de checklist cadastrado para esta obra ainda.
                </p>
                <p className="mt-2 text-sm text-muted">
                  Adicione o primeiro item para deixar o acompanhamento pronto para a
                  apresentação.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {obra.checklistItens.map((item) => (
                  <div
                    key={item.id}
                    className={`rounded-[20px] border px-4 py-4 ${
                      item.concluido
                        ? "border-[#c7d7bb] bg-[#f3f8f1]"
                        : "border-border bg-white/80"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 h-5 w-5 rounded-full border ${
                            item.concluido
                              ? "border-[#7daa90] bg-[#d8eee4]"
                              : "border-border bg-transparent"
                          }`}
                        />
                        <div className="space-y-1">
                          <p
                            className={`text-sm font-semibold ${
                              item.concluido ? "text-muted line-through" : "text-foreground"
                            }`}
                          >
                            {item.titulo}
                          </p>
                          <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted">
                            {item.concluido ? "Concluído" : "Pendente"}
                          </p>
                        </div>
                      </div>

                      <form action={toggleChecklistItemAction}>
                        <input type="hidden" name="obraId" value={obra.id} />
                        <input type="hidden" name="itemId" value={item.id} />
                        <button
                          type="submit"
                          className={`inline-flex min-w-[118px] items-center justify-center rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                            item.concluido
                              ? "border border-border bg-white text-foreground hover:border-accent hover:text-accent"
                              : "bg-accentSoft text-accent hover:opacity-90"
                          }`}
                        >
                          {item.concluido ? "Desmarcar" : "Concluir"}
                        </button>
                      </form>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
