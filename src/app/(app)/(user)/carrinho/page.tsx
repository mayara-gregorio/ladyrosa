import { Suspense } from "react"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { getCarrinho } from "@/lib/data/carrinho"
import { getProduto } from "@/lib/data/produtos"
import { formatar } from "@/lib/formatar/formatar"
import { ControleItem } from "@/components/carrinho/controle-item"

export default function CarrinhoPage() {
    return (
        <main className="max-w-6xl mx-auto p-4">
            <h1 className="text-title text-2xl font-semibold mb-4">Meu carrinho</h1>
            <Suspense fallback={<p className="text-muted-foreground">Carregando...</p>}>
                <Carrinho />
            </Suspense>
        </main>
    )
}

async function Carrinho() {
    const itens = await getCarrinho()

    if (itens.length === 0) {
        return (
            <div className="bg-card border rounded-lg p-10 flex flex-col items-center gap-4 text-center">
                <ShoppingBag className="size-12 text-primary" />
                <p className="text-lg font-medium">Seu carrinho está vazio</p>
                <Link href="/produtos" className="bg-primary text-primary-foreground rounded-md px-6 h-11 flex items-center">
                    Ver produtos
                </Link>
            </div>
        )
    }

    const produtos = await Promise.all(itens.map(item => getProduto(String(item.id))))
    const linhas = itens.map((item, i) => ({ ...item, produto: produtos[i] }))
    const subtotal = linhas.reduce((total, linha) => total + linha.produto.price * linha.quantidade, 0)
    const totalItens = linhas.reduce((total, linha) => total + linha.quantidade, 0)

    return (
        <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
            <ul className="bg-card border rounded-lg divide-y">
                {linhas.map(({ id, quantidade, produto }) => (
                    <li key={id} className="flex gap-4 p-4">
                        <Link href={`/produtos/${id}`} className="size-24 shrink-0 bg-muted rounded-md overflow-hidden">
                            <img src={produto.thumbnail} alt={produto.title} className="w-full h-full object-contain" />
                        </Link>

                        <div className="flex-1 flex flex-col gap-2">
                            <Link href={`/produtos/${id}`} className="font-medium line-clamp-2 hover:text-primary">
                                {produto.title}
                            </Link>
                            <span className="text-sm text-muted-foreground">{formatar(produto.price)} cada</span>
                            <ControleItem id={id} quantidade={quantidade} estoque={produto.stock} />
                        </div>

                        <span className="text-price font-bold whitespace-nowrap">
                            {formatar(produto.price * quantidade)}
                        </span>
                    </li>
                ))}
            </ul>

            <aside className="bg-card border rounded-lg p-4 space-y-4 lg:sticky lg:top-32">
                <h2 className="text-title text-lg font-semibold">Resumo do pedido</h2>

                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span>Subtotal ({totalItens} {totalItens === 1 ? "item" : "itens"})</span>
                        <span>{formatar(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                        <span>Frete</span>
                        <span>Calculado no checkout</span>
                    </div>
                </div>

                <div className="flex justify-between border-t pt-4">
                    <span className="font-semibold">Total</span>
                    <span className="text-price text-2xl font-bold">{formatar(subtotal)}</span>
                </div>

                <Link
                    href="/checkout"
                    className="w-full h-12 bg-primary text-primary-foreground rounded-md flex items-center justify-center font-medium hover:opacity-90"
                >
                    Finalizar compra
                </Link>
                <Link href="/produtos" className="block text-center text-sm text-primary hover:underline">
                    Continuar comprando
                </Link>
            </aside>
        </div>
    )
}
