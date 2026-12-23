import { Product } from "@/types"
import  Link  from "next/link"
import { TableCell, TableRow } from "../../ui/table"
import Imagem from "next/image"
import { SquarePen, Trash } from "lucide-react"


export function LinhaProduto({ product }: {product: Product}) {
    return (
        <>
            <TableRow key={product.id} className="hover:bg-gray-50 transition-colors duration-300">
                <TableCell className="font-medium">{product.id}</TableCell> 
                <TableCell className="font-medium">
                    <Link href={`/admin/produtos/${product.id}`} className="no-underline text-inherit">
                        <Imagem src={product.thumbnail} alt={product.title} width={50} height={50} />
                    </Link>
                </TableCell>
                <TableCell>{product.title}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>{product.price.toFixed(2)}</TableCell>
                <TableCell className="text-right flex gap-2">
                    <Link href={`/admin/produtos/${product.id}`} className="text-blue-500 hover:text-blue-700 transition-colors duration-300">
                        <SquarePen color="black"/>
                    </Link>
                    <Trash color="red" />
                </TableCell>
            </TableRow>
        </>
    )
}

