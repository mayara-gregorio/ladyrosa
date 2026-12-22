import { Product } from "@/types"
import { ToggleFavorite } from "../ui/toogle/toogle-favorite"


export function CardProduto({ product }: {product: Product}) {
    return (
        <div key={product.id} className="border rounded p-4 flex flex-col hover:shadow-lg transition-shadow duration-300">
            <div className="relative">
                <img src={product.thumbnail} alt={product.title} />
                <div className="absolute top-0 right-0">
                    <ToggleFavorite />
                </div>
            </div>
            <div className="flex flex-col">
                <h2 className="text-title line-clamp-1 min-h-[1lh]">{product.title}</h2>
                <p className="text-price text-xl font-bold">{product.price}</p>
            </div>
        </div>
    )
}

