"use server"
import { cookies } from "next/headers"
import { getCarrinho, ItemCarrinho } from "@/lib/data/carrinho"

async function salvar(itens: ItemCarrinho[]) {
    const cookieStore = await cookies()
    cookieStore.set("carrinho", JSON.stringify(itens), { maxAge: 60 * 60 * 24 * 30, httpOnly: true })
}

export async function adicionarAoCarrinho(id: number, quantidade: number) {
    const itens = await getCarrinho()
    const item = itens.find(i => i.id === id)
    if (item) item.quantidade += quantidade
    else itens.push({ id, quantidade })
    await salvar(itens)
}

export async function atualizarQuantidade(id: number, quantidade: number) {
    if (quantidade < 1) return
    const itens = await getCarrinho()
    await salvar(itens.map(i => (i.id === id ? { ...i, quantidade } : i)))
}

export async function removerDoCarrinho(id: number) {
    const itens = await getCarrinho()
    await salvar(itens.filter(i => i.id !== id))
}
