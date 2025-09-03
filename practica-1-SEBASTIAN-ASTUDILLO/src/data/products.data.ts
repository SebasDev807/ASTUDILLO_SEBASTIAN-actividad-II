import type { Product } from "../interfaces/product.interface";

export const products: Product[] = [
    {
        name: "Laptop Gamer",
        description: "Laptop potente para gaming y diseño",
        imageUrl: "https://example.com/laptop.jpg",
        category: { name: "Electrónica", description: "Dispositivos electrónicos y gadgets" },
        quantity: "10",
        price: "2500",
        heigth: 2,
        width: 35,
        isEnabled: true
    },
    {
        name: "Silla Ergonómica",
        description: "Silla cómoda para oficina y home office",
        imageUrl: "https://example.com/silla.jpg",
        category: { name: "Muebles", description: "Muebles para casa y oficina" },
        quantity: "20",
        price: "150",
        heigth: 120,
        width: 60,
        isEnabled: true
    },
    {
        name: "Auriculares Bluetooth",
        description: "Auriculares inalámbricos con cancelación de ruido",
        imageUrl: "https://example.com/auriculares.jpg",
        category: { name: "Electrónica", description: "Dispositivos electrónicos y gadgets" },
        quantity: "50",
        price: "80",
        heigth: 10,
        width: 15,
        isEnabled: true
    },
    {
        name: "Mochila de Viaje",
        description: "Mochila resistente y espaciosa para viajes",
        imageUrl: "https://example.com/mochila.jpg",
        category: { name: "Accesorios", description: "Complementos y accesorios de viaje" },
        quantity: "30",
        price: "60",
        heigth: 50,
        width: 30,
        isEnabled: true
    },
    {
        name: "Mesa de Comedor",
        description: "Mesa de madera para comedor de 6 personas",
        imageUrl: "https://example.com/mesa.jpg",
        category: { name: "Muebles", description: "Muebles para casa y oficina" },
        quantity: "5",
        price: "450",
        heigth: 75,
        width: 180,
        isEnabled: true
    }
];
