"use server"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { produtoSchema } from "@/lib/validacoes/produto"
import { EstadoFormProduto } from "@/types"

export async function criarProduto(_: EstadoFormProduto, formData: FormData): Promise<EstadoFormProduto> {
    const supabase = await createClient()

    const { data: auth } = await supabase.auth.getUser()
    if (!auth.user) return { erro: "Sua sessão expirou. Faça login novamente." }

    const { data: perfil } = await supabase.from("perfis").select("papel").eq("id", auth.user.id).single()
    if (perfil?.papel !== "admin") return { erro: "Apenas administradores podem cadastrar produtos." }

    const tamanhos = formData.getAll("variacao_tamanho") as string[]
    const cores = formData.getAll("variacao_cor") as string[]
    const estoques = formData.getAll("variacao_estoque") as string[]

    const resultado = produtoSchema.safeParse({
        ...Object.fromEntries(formData),
        destaque: formData.get("destaque") === "on",
        ativo: formData.get("ativo") === "on",
        variacoes: tamanhos
            .map((tamanho, i) => ({ tamanho, cor: cores[i], estoque: estoques[i] }))
            .filter(variacao => variacao.tamanho.trim() || variacao.cor.trim()),
    })

    if (!resultado.success) {
        const campos: Record<string, string> = {}
        for (const problema of resultado.error.issues) {
            const campo = String(problema.path[0])
            if (!campos[campo]) campos[campo] = problema.message
        }
        return { erro: "Confira os campos destacados.", campos }
    }

    const imagens = (formData.getAll("imagens") as File[]).filter(imagem => imagem.size > 0)
    if (imagens.length === 0) return { erro: "Envie pelo menos uma foto.", campos: { imagens: "Envie pelo menos uma foto" } }

    const { variacoes, ...produto } = resultado.data

    const urls: string[] = []
    for (const [i, imagem] of imagens.entries()) {
        const extensao = imagem.name.split(".").pop()
        const caminho = `${produto.slug}/${Date.now()}-${i}.${extensao}`
        const { error } = await supabase.storage.from("produtos").upload(caminho, imagem, { contentType: imagem.type })
        if (error) return { erro: "Não foi possível enviar as fotos. Tente novamente." }
        urls.push(supabase.storage.from("produtos").getPublicUrl(caminho).data.publicUrl)
    }

    const { data: novo, error } = await supabase
        .from("produtos")
        .insert({ ...produto, thumbnail_url: urls[0] })
        .select("id")
        .single()

    if (error) {
        if (error.code === "23505" && error.message.includes("slug")) {
            return { erro: "Já existe um produto com este slug.", campos: { slug: "Já está em uso" } }
        }
        if (error.code === "23505" && error.message.includes("sku")) {
            return { erro: "Já existe um produto com este SKU.", campos: { sku: "Já está em uso" } }
        }
        return { erro: "Não foi possível salvar o produto." }
    }

    await supabase
        .from("produto_imagens")
        .insert(urls.map((url, ordem) => ({ produto_id: novo.id, url, ordem })))

    if (variacoes.length > 0) {
        await supabase
            .from("produto_variacoes")
            .insert(variacoes.map(variacao => ({ ...variacao, produto_id: novo.id })))
    }

    redirect("/admin/produtos")
}
