import { cookies } from "next/headers";
import Link from "next/link";
import { AUTH_COOKIE_NAME, isAuthenticatedValue } from "@/lib/auth";
import { NavLink } from "@/components/nav-link";
import { LogoutForm } from "@/components/logout-form";

const navigationItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/obras", label: "Obras" },
  { href: "/obras/nova", label: "Nova obra" }
];

export async function AppShell({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const isAuthenticated = isAuthenticatedValue(cookieStore.get(AUTH_COOKIE_NAME)?.value);

  return (
    <div className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-8 rounded-[28px] border border-white/70 bg-white/80 px-6 py-5 shadow-soft backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
              <Link href="/" className="inline-flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-sm font-bold text-white">
                  OF
                </span>
                <span>
                  <strong className="block text-lg font-semibold text-foreground">
                    ObraFlow
                  </strong>
                  <span className="block text-sm text-muted">
                    Gestão enxuta para obras em evolução
                  </span>
                </span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <nav className="flex flex-wrap gap-2">
                {navigationItems.map((item) => (
                  <NavLink key={item.href} href={item.href}>
                    {item.label}
                  </NavLink>
                ))}
                {!isAuthenticated ? <NavLink href="/login">Login</NavLink> : null}
              </nav>

              {isAuthenticated ? <LogoutForm /> : null}
            </div>
          </div>
        </header>

        <main className="flex-1 pb-8">{children}</main>
      </div>
    </div>
  );
}
