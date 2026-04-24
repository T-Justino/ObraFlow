"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE_NAME, AUTH_COOKIE_VALUE, isValidDemoCredential } from "@/lib/auth";

type LoginValues = {
  email: string;
  password: string;
};

type LoginFormState = {
  errors: Partial<Record<keyof LoginValues, string>>;
  message?: string;
  values: LoginValues;
};

export async function loginAction(_prevState: LoginFormState, formData: FormData) {
  const values: LoginValues = {
    email: String(formData.get("email") ?? "").trim().toLowerCase(),
    password: String(formData.get("password") ?? "")
  };

  const errors: LoginFormState["errors"] = {};

  if (!values.email) {
    errors.email = "Informe o email de acesso.";
  }

  if (!values.password) {
    errors.password = "Informe a senha de acesso.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      message: "Preencha os dados para acessar a demonstração.",
      values
    } satisfies LoginFormState;
  }

  if (!isValidDemoCredential(values.email, values.password)) {
    return {
      errors: {
        email: "Credenciais inválidas para demonstração.",
        password: "Credenciais inválidas para demonstração."
      },
      message: "Use as credenciais demo configuradas no ambiente.",
      values: {
        email: values.email,
        password: ""
      }
    } satisfies LoginFormState;
  }

  const cookieStore = await cookies();

  cookieStore.set(AUTH_COOKIE_NAME, AUTH_COOKIE_VALUE, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12
  });

  redirect("/dashboard");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(AUTH_COOKIE_NAME);
  redirect("/login");
}
