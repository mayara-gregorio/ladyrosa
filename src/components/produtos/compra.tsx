"use client"
import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Check, Minus, Plus, ShoppingBag } from "lucide-react"
import { adicionarAoCarrinho } from "@/actions/carrinho"

export function Compra({ produtoId, estoque }: { produtoId: number; estoque: number }) {
    const [quantidade, setQuantidade] = useState(1)
    const [adicionado, setAdicionado] = useState(false)
    const [pendente, startTransition] = useTransition()
    const router = useRouter()
    const esgotado = estoque === 0

    function adicionar() {
        startTransition(async () => {
            await adicionarAoCarrinho(produtoId, quantidade)
            setAdicionado(true)
            setTimeout(() => setAdicionado(false), 2000)
        })
    }

    function comprarAgora() {
        startTransition(async () => {
            await adicionarAoCarrinho(produtoId, quantidade)
            router.push("/carrinho")
        })
    }

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground w-24">Quantidade</span>
                <div className="flex items-center border rounded-md">
                    <button
                        onClick={() => setQuantidade(q => Math.max(1, q - 1))}
                        disabled={quantidade <= 1}
                        className="p-2 disabled:opacity-40"
                    >
                        <Minus className="size-4" />
                    </button>
                    <span className="w-10 text-center">{quantidade}</span>
                    <button
                        onClick={() => setQuantidade(q => Math.min(estoque, q + 1))}
                        disabled={quantidade >= estoque}
                        className="p-2 disabled:opacity-40"
                    >
                        <Plus className="size-4" />
                    </button>
                </div>
                <span className="text-sm text-muted-foreground">
                    {esgotado ? "Esgotado" : `${estoque} disponíveis`}
                </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <button
                    onClick={adicionar}
                    disabled={esgotado || pendente}
                    className="flex-1 h-12 rounded-md border border-primary text-primary bg-secondary/40 hover:bg-secondary flex items-center justify-center gap-2 disabled:opacity-40"
                >
                    {adicionado ? <Check className="size-5" /> : <ShoppingBag className="size-5" />}
                    {adicionado ? "Adicionado!" : "Adicionar ao carrinho"}
                </button>
                <button
                    onClick={comprarAgora}
                    disabled={esgotado || pendente}
                    className="flex-1 h-12 rounded-md bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-40"
                >
                    Comprar agora
                </button>
            </div>
        </div>
    )
}
