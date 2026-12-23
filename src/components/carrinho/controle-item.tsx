"use client"
import { useTransition } from "react"
import { Minus, Plus, Trash2 } from "lucide-react"
import { atualizarQuantidade, removerDoCarrinho } from "@/actions/carrinho"

type Props = {
    id: number
    quantidade: number
    estoque: number
}

export function ControleItem({ id, quantidade, estoque }: Props) {
    const [pendente, startTransition] = useTransition()

    return (
        <div className={`flex items-center gap-4 ${pendente ? "opacity-50" : ""}`}>
            <div className="flex items-center border rounded-md">
                <button
                    onClick={() => startTransition(() => atualizarQuantidade(id, quantidade - 1))}
                    disabled={pendente || quantidade <= 1}
                    className="p-2 disabled:opacity-40"
                >
                    <Minus className="size-4" />
                </button>
                <span className="w-10 text-center">{quantidade}</span>
                <button
                    onClick={() => startTransition(() => atualizarQuantidade(id, quantidade + 1))}
                    disabled={pendente || quantidade >= estoque}
                    className="p-2 disabled:opacity-40"
                >
                    <Plus className="size-4" />
                </button>
            </div>

            <button
                onClick={() => startTransition(() => removerDoCarrinho(id))}
                disabled={pendente}
                className="flex items-center gap-1 text-sm text-muted-foreground hover:text-destructive"
            >
                <Trash2 className="size-4" />
                Remover
            </button>
        </div>
    )
}
