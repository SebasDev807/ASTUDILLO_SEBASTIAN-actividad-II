import type { Product } from "../interfaces/product.interface";

interface Props {
    product: Product;
}

export const ProductCard = ({ product }: Props) => {

    console.log(product.image_url);

    //Valida si el producto esta habilitado
    return product.isEnabled && (

        <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105 cursor-pointer animate__animated animate__fadeIn">

            <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-48 object-cover"
            />


            <div className="p-4">

                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {product.name}
                </h3>
                {product.description && (
                    <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                        {product.description}
                    </p>
                )}


                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    Categoría: <span className="font-medium">{product.category.name}</span>
                </p>


                <div className="mt-3 flex justify-between items-center">
                    {product.price && (
                        <span className="text-green-600 dark:text-green-400 font-semibold">
                            ${product.price}
                        </span>
                    )}
                    <span className="text-gray-500 dark:text-gray-400 text-sm">
                        Cantidad: {product.quantity}
                    </span>
                </div>

                <span
                    className={`absolute top-2 right-2 px-2 py-1 text-xs font-semibold rounded ${product.isEnabled
                        ? "bg-green-200 text-green-800"
                        : "bg-red-200 text-red-800"
                        }`}
                >
                    {product.isEnabled ? "Habilitado" : "Deshabilitado"}
                </span>
            </div>
        </div>
    );
};
