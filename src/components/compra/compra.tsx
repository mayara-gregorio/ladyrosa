"use client"
import { useState } from "react"
import { Minus, Plus, ShoppingBag } from "lucide-react"

export function Compra({ estoque }: { estoque: number }) {
    const [quantidade, setQuantidade] = useState(1)
    const esgotado = estoque === 0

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
                    disabled={esgotado}
                    className="flex-1 h-12 rounded-md border border-primary text-primary bg-secondary/40 hover:bg-secondary flex items-center justify-center gap-2 disabled:opacity-40"
                >
                    <ShoppingBag className="size-5" />
                    Adicionar ao carrinho
                </button>
                <button
                    disabled={esgotado}
                    className="flex-1 h-12 rounded-md bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-40"
                >
                    Comprar agora
                </button>
            </div>
        </div>
    )
}