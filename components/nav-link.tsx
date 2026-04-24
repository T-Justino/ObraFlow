"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`inline-flex items-center rounded-full px-4 py-2 text-sm font-semibold transition ${
        isActive
          ? "bg-accent text-white"
          : "border border-border bg-white text-foreground hover:border-accent hover:text-accent"
      }`}
    >
      {children}
    </Link>
  );
}
