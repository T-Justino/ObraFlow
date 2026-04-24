export const AUTH_COOKIE_NAME =
  process.env.AUTH_COOKIE_NAME?.trim() || "obraflow_demo_session";

export const AUTH_COOKIE_VALUE =
  process.env.AUTH_COOKIE_VALUE?.trim() || "obraflow_demo_authenticated";

export const DEMO_LOGIN_EMAIL =
  process.env.DEMO_LOGIN_EMAIL?.trim() || "demo@obraflow.local";

export const DEMO_LOGIN_PASSWORD =
  process.env.DEMO_LOGIN_PASSWORD?.trim() || "obraflow-demo";

export function isValidDemoCredential(email: string, password: string) {
  return email === DEMO_LOGIN_EMAIL && password === DEMO_LOGIN_PASSWORD;
}

export function isAuthenticatedValue(value?: string) {
  return value === AUTH_COOKIE_VALUE;
}
