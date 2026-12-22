import { Header } from "@/components/header/header"
import { CardProduto } from "@/components/produtos/card-produto"
import { Product } from "@/types"

async function getProducts() {
    "use cache"
    const res = await fetch("https://dummyjson.com/products")
    const data = await res.json()
    return data.products as Product[]
}

export  default async function DashboardPage() {
    const products = await getProducts()

    return(
        <>
            <Header />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 m-8">
                {products.map(product => (
                    <CardProduto key={product.id} product={product} />
                ))}
            </div>
        </>
    )
}