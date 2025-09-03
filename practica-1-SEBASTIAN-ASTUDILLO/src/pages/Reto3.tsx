import { useEffect, useState } from "react"
import { ProductGrid } from "../components/ProductGrid"
import { MainLayout } from "../layout/MainLayout"
import type { Product } from "../interfaces/product.interface"
import { products as initialState } from "../data/products.data"


export const Reto3 = () => {

    const [products, setProducts] = useState<Product[]>(initialState);

    const getProducts = async () => {
        try {
            const response = await fetch('https://electiva5-api.apolobyte.top/products');
            const data = await response.json();
            setProducts(data);
        } catch (error) {

        }
    }

    useEffect(() => {

        getProducts();

    }, [])


    return (
        <MainLayout>
            <h1 className="text-3xl text-center">Productos</h1>
            <ProductGrid products={products} />
        </MainLayout>
    )
}
