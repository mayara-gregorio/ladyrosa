import { z } from "zod"

const texto = z.string().trim().transform(valor => valor || null)

const numeroOpcional = z.preprocess(
    valor => (valor === "" ? null : valor),
    z.coerce.number().positive("Valor inválido").nullable()
)

export const produtoSchema = z.object({
    titulo: z.string().trim().min(3, "Informe o título"),
    slug: z
        .string()
        .trim()
        .min(3, "Informe o slug")
        .regex(/^[a-z0-9-]+$/, "Use só letras minúsculas, números e hífen"),
    descricao: texto,
    categoria_id: z.coerce.number().int().positive("Escolha uma categoria"),
    marca: texto,
    sku: texto,
    preco: z.coerce.number().positive("Informe o preço"),
    preco_antigo: numeroOpcional,
    estoque: z.coerce.number().int("Use um número inteiro").min(0, "Estoque inválido"),
    peso_kg: z.coerce.number().positive("Informe o peso"),
    largura_cm: z.coerce.number().positive("Informe a largura"),
    altura_cm: z.coerce.number().positive("Informe a altura"),
    comprimento_cm: z.coerce.number().positive("Informe o comprimento"),
    garantia: texto,
    politica_devolucao: texto,
    destaque: z.boolean(),
    ativo: z.boolean(),
    variacoes: z.array(
        z.object({
            tamanho: texto,
            cor: texto,
            estoque: z.coerce.number().int().min(0, "Estoque inválido"),
        })
    ),
})
