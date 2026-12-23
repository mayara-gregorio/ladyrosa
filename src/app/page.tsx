import { Header } from "@/components/header/header"
import { CardProduto } from "@/components/produtos/card-produto"
import { getProdutos } from "@/lib/data/produtos"

export  default async function DashboardPage() {
    const products = await getProdutos()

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