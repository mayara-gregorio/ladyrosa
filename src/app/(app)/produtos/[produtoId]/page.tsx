import { Suspense } from "react"
import { RotateCcw, ShieldCheck, Star, Truck } from "lucide-react"
import { Galeria } from "@/components/galeria/galeria"
import { Compra } from "@/components/compra/compra"
import { Header } from "@/components/header/header"

type Avaliacao = {
    rating: number
    comment: string
    date: string
    reviewerName: string
}

type ProdutoDetalhe = {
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
    images: string[]
    reviews: Avaliacao[]
}

async function getProduto(id: string) {
    "use cache"
    const res = await fetch(`https://dummyjson.com/products/${id}`)
    return (await res.json()) as ProdutoDetalhe
}

function formatar(valor: number) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
}

function Estrelas({ nota }: { nota: number }) {
    return (
        <div className="flex">
            {[1, 2, 3, 4, 5].map(n => (
                <Star
                    key={n}
                    className={`size-4 ${n <= Math.round(nota) ? "fill-promo text-promo" : "text-muted-foreground"}`}
                />
            ))}
        </div>
    )
}

export default function ProdutoPage({ params }: PageProps<"/produtos/[produtoId]">) {
    return (
        <Suspense fallback={<div className="max-w-6xl mx-auto p-4">Carregando...</div>}>
            <Produto params={params} />
        </Suspense>
    )
}

async function Produto({ params }: { params: Promise<{ produtoId: string }> }) {
    const { produtoId } = await params
    const produto = await getProduto(produtoId)
    const precoAntigo = produto.price / (1 - produto.discountPercentage / 100)

    const especificacoes = [
        { nome: "Categoria", valor: produto.category },
        { nome: "Marca", valor: produto.brand ?? "-" },
        { nome: "Código", valor: produto.sku },
        { nome: "Estoque", valor: produto.stock },
        { nome: "Peso", valor: `${produto.weight} kg` },
        { nome: "Dimensões", valor: `${produto.dimensions.width} x ${produto.dimensions.height} x ${produto.dimensions.depth} cm` },
    ]

    return (
        <>
            <Header sticky={false} />
            <main className="max-w-6xl mx-auto p-4 space-y-4">
                <section className="bg-card border rounded-lg p-4 md:p-6 grid md:grid-cols-2 gap-8">
                    <Galeria imagens={produto.images} titulo={produto.title} />

                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h1 className="text-2xl font-semibold">{produto.title}</h1>
                            <div className="flex items-center gap-2 text-sm">
                                <span className="text-promo font-semibold">{produto.rating.toFixed(1)}</span>
                                <Estrelas nota={produto.rating} />
                                <span className="text-muted-foreground">| {produto.reviews.length} avaliações</span>
                            </div>
                        </div>

                        <div className="bg-muted rounded-lg p-4 flex items-center gap-3 flex-wrap">
                            <span className="text-price-old line-through">{formatar(precoAntigo)}</span>
                            <span className="text-price text-3xl font-bold">{formatar(produto.price)}</span>
                            <span className="bg-promo text-promo-foreground text-xs font-bold rounded px-2 py-1">
                                -{Math.round(produto.discountPercentage)}%
                            </span>
                        </div>

                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-3">
                                <Truck className="size-5 text-primary" />
                                {produto.shippingInformation}
                            </li>
                            <li className="flex items-center gap-3">
                                <ShieldCheck className="size-5 text-primary" />
                                {produto.warrantyInformation}
                            </li>
                            <li className="flex items-center gap-3">
                                <RotateCcw className="size-5 text-primary" />
                                {produto.returnPolicy}
                            </li>
                        </ul>

                        <Compra estoque={produto.stock} />
                    </div>
                </section>

                <section className="bg-card border rounded-lg p-4 md:p-6 space-y-4">
                    <h2 className="text-title text-lg font-semibold bg-muted -mx-4 md:-mx-6 px-4 md:px-6 py-2">
                        Especificações do produto
                    </h2>
                    <dl className="grid grid-cols-[140px_1fr] gap-y-3 text-sm">
                        {especificacoes.map(item => (
                            <div key={item.nome} className="contents">
                                <dt className="text-muted-foreground">{item.nome}</dt>
                                <dd>{item.valor}</dd>
                            </div>
                        ))}
                    </dl>

                    <h2 className="text-title text-lg font-semibold bg-muted -mx-4 md:-mx-6 px-4 md:px-6 py-2">
                        Descrição do produto
                    </h2>
                    <p className="text-sm whitespace-pre-line leading-relaxed">{produto.description}</p>
                </section>

                <section className="bg-card border rounded-lg p-4 md:p-6 space-y-4">
                    <h2 className="text-title text-lg font-semibold">Avaliações do produto</h2>

                    <div className="bg-secondary/40 border border-secondary rounded-lg p-4 flex items-center gap-4">
                        <span className="text-3xl font-bold text-title">{produto.rating.toFixed(1)}</span>
                        <div>
                            <Estrelas nota={produto.rating} />
                            <span className="text-sm text-muted-foreground">de 5</span>
                        </div>
                    </div>

                    <ul className="divide-y">
                        {produto.reviews.map((avaliacao, i) => (
                            <li key={i} className="py-4 space-y-1">
                                <p className="text-sm font-medium">{avaliacao.reviewerName}</p>
                                <Estrelas nota={avaliacao.rating} />
                                <p className="text-xs text-muted-foreground">
                                    {new Date(avaliacao.date).toLocaleDateString("pt-BR")}
                                </p>
                                <p className="text-sm">{avaliacao.comment}</p>
                            </li>
                        ))}
                    </ul>
                </section>
            </main>
        </>
    )
}