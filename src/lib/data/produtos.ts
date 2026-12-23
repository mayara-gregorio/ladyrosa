export type Avaliacao = {
    rating: number
    comment: string
    date: string
    reviewerName: string
}

export type ProdutoDetalhe = {
    id: number
    title: string
    description: string
    price: number
    discountPercentage: number
    rating: number
    stock: number
    brand?: string
    category: string
    sku: string
    weight: number
    dimensions: { width: number; height: number; depth: number }
    warrantyInformation: string
    shippingInformation: string
    returnPolicy: string
    thumbnail: string
    images: string[]
    reviews: Avaliacao[]
}

export async function getProduto(id: string) {
    "use cache"
    const res = await fetch(`https://dummyjson.com/products/${id}`)
    return (await res.json()) as ProdutoDetalhe
}
