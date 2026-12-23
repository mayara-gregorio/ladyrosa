import TabelaProduto from "@/components/produtos/admin/tabela-produto";
import { Search } from "lucide-react";
import Link from "next/link";
export default function ProdutosPage() {
    return(
        <>
            <div className="flex justify-between items-center mb-4 gap-4">
                <form action="/produtos" className="flex-1 max-w-xl relative hidden md:block">
                    <input
                        name="q"
                        placeholder="Pesquise por um produto"
                        className="w-full h-10 rounded-full border bg-muted pl-4 pr-10 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                    <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        <Search className="size-4" />
                    </button>
                </form>
                <div className="flex gap-2">
                    <button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md transition-colors duration-300">
                        Filtrar Produtos
                    </button>
                    <Link href="/admin/produtos/create">
                        <button className="bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 rounded-md transition-colors duration-300">
                            Adicionar Produto
                        </button>
                    </Link>
                </div>
            </div>
            <TabelaProduto />
        </>
    )
}