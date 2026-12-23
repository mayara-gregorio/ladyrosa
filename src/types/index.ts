export type Product = {
    id: number
    title: string
    price: number
    category: string
    stock: number
    thumbnail: string
}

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

export type EstadoFormProduto = {
    erro?: string
    campos?: Record<string, string>
}