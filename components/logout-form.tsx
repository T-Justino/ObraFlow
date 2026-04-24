import { logoutAction } from "@/app/login/actions";

export function LogoutForm() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-foreground transition hover:border-accent hover:text-accent"
      >
        Logout
      </button>
    </form>
  );
}
