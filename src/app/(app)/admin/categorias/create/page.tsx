import { Suspense } from "react"
import { createClient } from "@/lib/supabase/server"
import { FormCategoria } from "@/components/produtos/admin/form-categoria"

export default function CategoriasPage() {
    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-title text-2xl font-semibold">Categorias</h1>
            <FormCategoria />
            <Suspense fallback={<p className="text-muted-foreground">Carregando...</p>}>
                <ListaCategorias />
            </Suspense>
        </div>
    )
}

async function ListaCategorias() {
    const supabase = await createClient()
    const { data: categorias } = await supabase
        .from("categorias")
        .select("id, nome, slug")
        .order("nome")

    if (!categorias || categorias.length === 0) {
        return <p className="text-sm text-muted-foreground">Nenhuma categoria cadastrada ainda.</p>
    }

    return (
        <ul className="bg-card border rounded-lg divide-y">
            {categorias.map(categoria => (
                <li key={categoria.id} className="flex justify-between px-5 py-3 text-sm">
                    <span className="font-medium">{categoria.nome}</span>
                    <span className="text-muted-foreground">/{categoria.slug}</span>
                </li>
            ))}
        </ul>
    )
}
