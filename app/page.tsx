import Link from "next/link";

export default function HomePage() {
  return (
    <section className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
      <div className="max-w-3xl space-y-6">
        <span className="inline-flex rounded-full bg-accentSoft px-3 py-1 text-sm font-semibold text-accent">
          MVP ObraFlow
        </span>
        <div className="space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Controle de obras com uma base clara, moderna e pronta para evoluir.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted sm:text-lg">
            Este primeiro bloco entrega a estrutura do projeto, navegação principal e
            páginas iniciais para começarmos o MVP com uma fundação organizada.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            Acessar dashboard
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
          >
            Ir para login
          </Link>
        </div>
      </div>
    </section>
  );
}
