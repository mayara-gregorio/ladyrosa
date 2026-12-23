import  Link  from "next/link"
import { TableCell, TableRow } from "../ui/table"
import Imagem from "next/image"
import { SquarePen, Trash } from "lucide-react"


export function LinhaCategoria({ categoria }: {categoria: { categoria: string }}) {
    return (
        <>
            <TableRow className="hover:bg-gray-50 transition-colors duration-300">
                <TableCell className="font-medium">{categoria.categoria}</TableCell> 
                <TableCell className="font-medium">
                    <p>Descrição da categoria</p>
                </TableCell>
                <TableCell className="text-center">10</TableCell>
                <TableCell className="text-right flex gap-2">
                    <SquarePen color="black"/>
                    <Trash color="red" />
                </TableCell>
            </TableRow>
        </>
    )
}

