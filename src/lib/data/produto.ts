import { ProdutoDetalhe } from "@/types"

export async function getProduto(id: string) {
    "use cache"
    const res = await fetch(`https://dummyjson.com/products/${id}`)
    return (await res.json()) as ProdutoDetalhe
}
