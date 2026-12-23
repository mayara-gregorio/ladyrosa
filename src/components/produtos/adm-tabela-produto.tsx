import {
  Table,
  TableBody,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {getProdutos} from "@/lib/data/produtos"
import { LinhaProduto } from "./adm-linha-produto"

export default async function TabelaProduto() {
    const produtos = await getProdutos()
    return(
        <>
                <Table>
                    <TableCaption>Lista de Produtos Cadastrados</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[100px]">ID</TableHead>
                            <TableHead>Imagem</TableHead>
                            <TableHead>Nome</TableHead>
                            <TableHead>Estoque</TableHead>
                            <TableHead>Preço (R$)</TableHead>
                            <TableHead>Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                <TableBody>
                    {produtos.map((produto) => (
                        <LinhaProduto key={produto.id} product={produto} />
                    ))}
                </TableBody>
            </Table>
        </>
    )
}