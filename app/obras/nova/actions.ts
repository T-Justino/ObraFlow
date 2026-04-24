"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { StatusObra } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const statusOptions = [
  "ORCAMENTO",
  "APROVADA",
  "EM_ANDAMENTO",
  "PAUSADA",
  "CONCLUIDA"
] as const satisfies StatusObra[];

type FormValues = {
  nome: string;
  cliente: string;
  endereco: string;
  status: string;
  prazo: string;
  descricao: string;
};

type CreateObraFormState = {
  errors: Partial<Record<keyof FormValues, string>>;
  message?: string;
  values: FormValues;
};

export async function createObraAction(
  _prevState: CreateObraFormState,
  formData: FormData
) {
  const values: FormValues = {
    nome: String(formData.get("nome") ?? "").trim(),
    cliente: String(formData.get("cliente") ?? "").trim(),
    endereco: String(formData.get("endereco") ?? "").trim(),
    status: String(formData.get("status") ?? "").trim(),
    prazo: String(formData.get("prazo") ?? "").trim(),
    descricao: String(formData.get("descricao") ?? "").trim()
  };

  const errors: CreateObraFormState["errors"] = {};

  if (!values.nome) {
    errors.nome = "Informe o nome da obra.";
  }

  if (!values.cliente) {
    errors.cliente = "Informe o cliente.";
  }

  if (!values.endereco) {
    errors.endereco = "Informe o endereço.";
  }

  if (!statusOptions.includes(values.status as StatusObra)) {
    errors.status = "Selecione um status válido.";
  }

  if (!values.prazo) {
    errors.prazo = "Informe o prazo.";
  }

  const parsedPrazo = values.prazo ? new Date(`${values.prazo}T00:00:00.000Z`) : null;

  if (parsedPrazo && Number.isNaN(parsedPrazo.getTime())) {
    errors.prazo = "Informe uma data válida.";
  }

  if (!values.descricao) {
    errors.descricao = "Informe a descrição.";
  }

  if (Object.keys(errors).length > 0 || !parsedPrazo) {
    return {
      errors,
      message: "Revise os campos obrigatórios antes de salvar.",
      values
    } satisfies CreateObraFormState;
  }

  await prisma.obra.create({
    data: {
      nome: values.nome,
      cliente: values.cliente,
      endereco: values.endereco,
      status: values.status as StatusObra,
      prazo: parsedPrazo,
      descricao: values.descricao
    }
  });

  revalidatePath("/obras");
  redirect("/obras");
}
