"use client"
import { useState } from "react"

export function Galeria({ imagens, titulo }: { imagens: string[]; titulo: string }) {
    const [atual, setAtual] = useState(0)

    return (
        <div className="flex flex-col gap-3">
            <div className="aspect-square border rounded-lg overflow-hidden bg-muted">
                <img src={imagens[atual]} alt={titulo} className="w-full h-full object-contain" />
            </div>
            <div className="flex gap-2 overflow-x-auto">
                {imagens.map((imagem, i) => (
                    <button
                        key={imagem}
                        onClick={() => setAtual(i)}
                        onMouseEnter={() => setAtual(i)}
                        className={`size-16 shrink-0 rounded-md overflow-hidden border-2 ${i === atual ? "border-primary" : "border-transparent"}`}
                    >
                        <img src={imagem} alt="" className="w-full h-full object-contain bg-muted" />
                    </button>
                ))}
            </div>
        </div>
    )
}