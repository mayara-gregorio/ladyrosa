"use client"
import { startTransition, useActionState, useEffect, useRef, useState } from "react"
import { criarCategoria } from "@/actions/admin/categorias"
import { gerarSlug } from "@/lib/slug"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function FormCategoria() {
    const [estado, acao, pendente] = useActionState(criarCategoria, {})
    const [slug, setSlug] = useState("")
    const formRef = useRef<HTMLFormElement>(null)

    useEffect(() => {
        if (estado.sucesso) {
            formRef.current?.reset()
            setSlug("")
        }
    }, [estado])

    function enviar(evento: React.FormEvent<HTMLFormElement>) {
        evento.preventDefault()
        const dados = new FormData(evento.currentTarget)
        startTransition(() => acao(dados))
    }

    return (
        <form ref={formRef} onSubmit={enviar} className="bg-card border rounded-lg p-5 space-y-4">
            <div className="grid sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
                <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium">Nome</span>
                    <Input name="nome" required placeholder="Vestidos" onChange={evento => setSlug(gerarSlug(evento.target.value))} />
                </label>
                <label className="flex flex-col gap-1.5 text-sm">
                    <span className="font-medium">Slug</span>
                    <Input name="slug" required value={slug} placeholder="vestidos" onChange={evento => setSlug(gerarSlug(evento.target.value))} />
                </label>
                <Button type="submit" disabled={pendente}>
                    {pendente ? "Salvando..." : "Adicionar"}
                </Button>
            </div>
            {estado.erro && <p className="text-sm text-destructive">{estado.erro}</p>}
            {estado.sucesso && !pendente && <p className="text-sm text-primary">Categoria criada!</p>}
        </form>
    )
}
