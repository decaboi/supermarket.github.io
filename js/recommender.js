// ai-recommender.js

class AIRecommender {
    constructor() {
        this.userHistory = JSON.parse(localStorage.getItem('userHistory')) || [];
        this.weatherContext = "soleado"; // Simulado. Luego: API de clima + geolocalización
        this.location = "Porlamar";      // Simulado. Luego: GPS o IP
    }

    getHomePageRecommendations() {
        let recommendations = [];

        if (this.weatherContext === "soleado") {
            recommendations = [
                { id: 101, name: "Agua Mineral 1.5L", price: "Bs. 15.000", img: "images/products/agua.jpg" },
                { id: 102, name: "Helado Tricolor", price: "Bs. 25.000", img: "images/products/helado.jpg" },
                { id: 103, name: "Cerveza Polar 6 pack", price: "Bs. 80.000", img: "images/products/cerveza.jpg" }
            ];
        } else if (this.weatherContext === "lluvioso") {
            recommendations = [
                { id: 201, name: "Sopa Instantánea", price: "Bs. 12.000", img: "images/products/sopa.jpg" },
                { id: 202, name: "Chocolate Caliente", price: "Bs. 18.000", img: "images/products/chocolate.jpg" }
            ];
        }

        return recommendations;
    }

    getCartRecommendations(cartItems) {
        // Si hay pan en el carrito, sugerir mantequilla o embutidos
        const hasBread = cartItems.some(item => item.category === "panaderia");
        if (hasBread) {
            return [
                { id: 301, name: "Mantequilla La Chata", price: "Bs. 35.000", img: "images/products/mantequilla.jpg" },
                { id: 302, name: "Jamón de Pavo", price: "Bs. 45.000", img: "images/products/jamon.jpg" }
            ];
        }

        // Si hay bebidas, sugerir hielo o vasos
        const hasDrinks = cartItems.some(item => item.category === "bebidas");
        if (hasDrinks) {
            return [
                { id: 303, name: "Bolsa de Hielo 5kg", price: "Bs. 10.000", img: "images/products/hielo.jpg" },
                { id: 304, name: "Vasos Desechables 50un", price: "Bs. 8.000", img: "images/products/vasos.jpg" }
            ];
        }

        return [];
    }

    renderRecommendations(containerId, items) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = '';

        items.forEach(item => {
            const col = document.createElement('div');
            col.className = 'col';
            col.innerHTML = `
                <div class="card h-100 shadow-sm hover-scale">
                    <img src="${item.img}" class="card-img-top" alt="${item.name}" style="height: 150px; object-fit: cover;">
                    <div class="card-body text-center">
                        <h6 class="card-title">${item.name}</h6>
                        <p class="card-text"><strong>${item.price}</strong></p>
                        <button class="btn btn-sm btn-outline-primary add-to-cart" data-id="${item.id}">Agregar</button>
                    </div>
                </div>
            `;
            container.appendChild(col);
        });
    }
}

// Inicializar IA en la página de inicio
document.addEventListener('DOMContentLoaded', function() {
    const ai = new AIRecommender();

    // En index.html
    if (document.getElementById('aiRecommendations')) {
        const recs = ai.getHomePageRecommendations();
        ai.renderRecommendations('aiRecommendations', recs);
    }

    // En carrito.html
    if (document.getElementById('cartRecommendations')) {
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        const recs = ai.getCartRecommendations(cartItems);
        ai.renderRecommendations('cartRecommendations', recs);
    }
});