import { Suspense } from "react"
import { createClient } from "@/lib/supabase/server"
import { FormProduto } from "@/components/produtos/admin/form-produto"

export default function NovoProdutoPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-title text-2xl font-semibold">Novo produto</h1>
            <Suspense fallback={<p className="text-muted-foreground">Carregando...</p>}>
                <Formulario />
            </Suspense>
        </div>
    )
}

async function Formulario() {
    const supabase = await createClient()
    const { data: categorias } = await supabase.from("categorias").select("id, nome").order("ordem")

    return <FormProduto categorias={categorias ?? []} />
}
