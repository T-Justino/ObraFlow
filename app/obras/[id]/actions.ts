"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

type CreateChecklistItemValues = {
  titulo: string;
};

type CreateChecklistItemFormState = {
  errors: Partial<Record<keyof CreateChecklistItemValues, string>>;
  message?: string;
  values: CreateChecklistItemValues;
};

export async function createChecklistItemAction(
  obraId: string,
  _prevState: CreateChecklistItemFormState,
  formData: FormData
) {
  const values: CreateChecklistItemValues = {
    titulo: String(formData.get("titulo") ?? "").trim()
  };

  const errors: CreateChecklistItemFormState["errors"] = {};

  if (!values.titulo) {
    errors.titulo = "Informe o título do item.";
  }

  const obra = await prisma.obra.findUnique({
    where: { id: obraId },
    select: { id: true }
  });

  if (!obra) {
    redirect("/obras");
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      message: "Revise o item antes de adicionar ao checklist.",
      values
    } satisfies CreateChecklistItemFormState;
  }

  await prisma.checklistItem.create({
    data: {
      titulo: values.titulo,
      obraId,
      concluido: false
    }
  });

  redirect(`/obras/${obraId}`);
}

export async function toggleChecklistItemAction(formData: FormData) {
  const obraId = String(formData.get("obraId") ?? "").trim();
  const itemId = String(formData.get("itemId") ?? "").trim();

  if (!obraId || !itemId) {
    redirect("/obras");
  }

  const item = await prisma.checklistItem.findUnique({
    where: { id: itemId },
    select: {
      id: true,
      obraId: true,
      concluido: true
    }
  });

  if (!item || item.obraId !== obraId) {
    redirect(`/obras/${obraId}`);
  }

  await prisma.checklistItem.update({
    where: { id: item.id },
    data: {
      concluido: !item.concluido
    }
  });

  redirect(`/obras/${obraId}`);
}
