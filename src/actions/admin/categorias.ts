"use server"
import { revalidatePath } from "next/cache"
import { z } from "zod"
import { createClient } from "@/lib/supabase/server"

const categoriaSchema = z.object({
    nome: z.string().trim().min(2, "Informe o nome"),
    slug: z
        .string()
        .trim()
        .min(2, "Informe o slug")
        .regex(/^[a-z0-9-]+$/, "Use só letras minúsculas, números e hífen"),
})

export type EstadoFormCategoria = {
    erro?: string
    sucesso?: boolean
}

export async function criarCategoria(_: EstadoFormCategoria, formData: FormData): Promise<EstadoFormCategoria> {
    const resultado = categoriaSchema.safeParse(Object.fromEntries(formData))
    if (!resultado.success) return { erro: resultado.error.issues[0].message }

    const supabase = await createClient()
    const { error } = await supabase.from("categorias").insert(resultado.data)

    if (error) {
        if (error.code === "23505") return { erro: "Já existe uma categoria com este slug." }
        if (error.code === "42501") return { erro: "Apenas administradores podem criar categorias." }
        return { erro: "Não foi possível salvar a categoria." }
    }

    revalidatePath("/admin/categorias")
    return { sucesso: true }
}
