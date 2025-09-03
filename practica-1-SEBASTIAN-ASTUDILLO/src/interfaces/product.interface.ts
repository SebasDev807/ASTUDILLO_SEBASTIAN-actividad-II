import type { Category } from "./category.interface";

export interface Product {
    name: string;
    description?: string;
    image_url: string;
    category: Category;
    quantity: string;
    price?: string;
    heigth: number;
    width: number;
    isEnabled: boolean;
}