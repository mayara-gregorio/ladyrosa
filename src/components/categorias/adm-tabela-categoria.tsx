import {
  Table,
  TableBody,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {getCategorias} from "@/lib/data/categoria"
import { LinhaCategoria } from "./adm-linha-categoria"

export default async function Tabelacategoria() {
    const categorias = await getCategorias()
    return(
        <>
                <Table>
                    <TableCaption>Lista de Categorias Cadastradas</TableCaption>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Título</TableHead>
                            <TableHead>Descrição</TableHead>
                            <TableHead className="text-center">Quantidade de itens vinculados</TableHead>
                            <TableHead>Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                <TableBody>
                    {categorias.map((categoria) => (
                        <LinhaCategoria key={categoria} categoria={{ categoria }} />
                    ))}
                </TableBody>
            </Table>
        </>
    )
}