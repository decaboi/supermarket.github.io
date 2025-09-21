// products-data.js

const STORES = [
    { id: 1, name: "Super Plaza's Porlamar", category: "supermercado", logo: "images/stores/plazas.png" },
    { id: 2, name: "Panadería El Caribe", category: "panaderia", logo: "images/stores/panaderia.png" },
    { id: 3, name: "Carnicería La Isla", category: "carniceria", logo: "images/stores/carniceria.png" },
    { id: 4, name: "Frutería Sol y Mar", category: "fruteria", logo: "images/stores/fruteria.png" }
];

const PRODUCTS = [
    {
        id: 1,
        name: "Agua Mineral 1.5L",
        price: "Bs. 15.000",
        image: "images/products/agua.jpg",
        category: "bebidas",
        storeId: 1,
        stock: 120,
        rating: 4.8
    },
    {
        id: 2,
        name: "Pan Integral 500g",
        price: "Bs. 12.000",
        image: "images/products/pan.jpg",
        category: "panaderia",
        storeId: 2,
        stock: 45,
        rating: 4.9
    },
    {
        id: 3,
        name: "Carne Molida 1kg",
        price: "Bs. 95.000",
        image: "images/products/carne.jpg",
        category: "carniceria",
        storeId: 3,
        stock: 30,
        rating: 4.7
    },
    {
        id: 4,
        name: "Mango Maduro 1kg",
        price: "Bs. 25.000",
        image: "images/products/mango.jpg",
        category: "fruteria",
        storeId: 4,
        stock: 60,
        rating: 4.6
    },
    {
        id: 5,
        name: "Helado Tricolor 1L",
        price: "Bs. 45.000",
        image: "images/products/helado.jpg",
        category: "frescos",
        storeId: 1,
        stock: 25,
        rating: 4.9
    },
    {
        id: 6,
        name: "Cerveza Polar 6 pack",
        price: "Bs. 80.000",
        image: "images/products/cerveza.jpg",
        category: "bebidas",
        storeId: 1,
        stock: 80,
        rating: 4.8
    }
];

// Exportar para uso global
window.STORES = STORES;
window.PRODUCTS = PRODUCTS;