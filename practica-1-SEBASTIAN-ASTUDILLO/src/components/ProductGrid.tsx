
import type { Product } from "../interfaces/product.interface"

import { ProductCard } from "./ProductCard"

interface Props {
    products: Product[]
}

export const ProductGrid = ({ products }: Props) => {




    return (
        <div className="grid grid-cols-2 gap-3
        ">
            {products.map(product => (
                <ProductCard product={product} key={product.name} />
            ))}
        </div>
    )
}
