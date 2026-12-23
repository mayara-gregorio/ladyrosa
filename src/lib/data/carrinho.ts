import { cookies } from "next/headers"

export type ItemCarrinho = { id: number; quantidade: number }

export async function getCarrinho() {
    const cookieStore = await cookies()
    const carrinho = cookieStore.get("carrinho")?.value
    return carrinho ? (JSON.parse(carrinho) as ItemCarrinho[]) : []
}
