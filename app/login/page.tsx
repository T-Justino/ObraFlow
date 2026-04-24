import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  AUTH_COOKIE_NAME,
  DEMO_LOGIN_EMAIL,
  DEMO_LOGIN_PASSWORD,
  isAuthenticatedValue
} from "@/lib/auth";
import { LoginForm } from "@/app/login/form";

export default async function LoginPage() {
  const cookieStore = await cookies();
  const isAuthenticated = isAuthenticatedValue(cookieStore.get(AUTH_COOKIE_NAME)?.value);

  if (isAuthenticated) {
    redirect("/dashboard");
  }

  return (
    <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
      <div className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
        <div className="max-w-2xl space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
              Login
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Acesso rápido para apresentar o ObraFlow
            </h1>
            <p className="text-base leading-7 text-muted">
              Entre com a credencial demo para acessar dashboard, obras e fluxo de
              acompanhamento sem adicionar complexidade desnecessária ao MVP.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[24px] border border-border bg-white/80 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Fluxo
              </p>
              <p className="mt-3 text-base leading-7 text-foreground">
                Sessão simples por cookie com proteção das rotas internas e logout
                direto.
              </p>
              <p className="mt-2 text-sm text-muted">
                Ideal para apresentação rápida de portfólio sem complexidade extra.
              </p>
            </div>

            <div className="rounded-[24px] border border-border bg-white/80 p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted">
                Credencial demo
              </p>
              <p className="mt-3 text-base leading-7 text-foreground">
                Email: <span className="font-semibold">{DEMO_LOGIN_EMAIL}</span>
              </p>
              <p className="text-base leading-7 text-foreground">
                Senha: <span className="font-semibold">{DEMO_LOGIN_PASSWORD}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="rounded-[28px] border border-border bg-card p-8 shadow-soft sm:p-10">
        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-muted">
              Acesso
            </p>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Entrar na demonstração
            </h2>
          </div>

          <LoginForm />
        </div>
      </section>
    </section>
  );
}
