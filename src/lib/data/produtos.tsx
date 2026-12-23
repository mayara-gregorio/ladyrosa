import { Product } from "@/types"

export async function getProdutos() {
    "use cache"
    const res = await fetch("https://dummyjson.com/products")
    const data = await res.json()
    return data.products as Product[]
}