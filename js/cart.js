// cart.js

class ShoppingCart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('cartItems')) || [];
        this.updateCartCount();
    }

    addItem(product) {
        const existing = this.items.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += 1;
        } else {
            this.items.push({ ...product, quantity: 1 });
        }
        this.save();
        this.updateCartCount();
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.save();
        this.updateCartCount();
        this.renderCart();
    }

    updateQuantity(productId, newQty) {
        const item = this.items.find(item => item.id === productId);
        if (item && newQty > 0) {
            item.quantity = newQty;
        } else if (newQty <= 0) {
            this.removeItem(productId);
            return;
        }
        this.save();
        this.renderCart();
    }

    save() {
        localStorage.setItem('cartItems', JSON.stringify(this.items));
    }

    updateCartCount() {
        const count = this.items.reduce((sum, item) => sum + item.quantity, 0);
        const badge = document.getElementById('cartCount');
        if (badge) badge.textContent = count;
    }

    renderCart() {
        const container = document.getElementById('cartItems');
        if (!container) return;

        if (this.items.length === 0) {
            container.innerHTML = '<div class="alert alert-info">Tu carrito está vacío.</div>';
            return;
        }

        let html = '';
        let subtotal = 0;

        this.items.forEach(item => {
            const itemTotal = parseFloat(item.price.replace(/[^\d.-]/g, '')) * item.quantity;
            subtotal += itemTotal;

            html += `
                <div class="card mb-3">
                    <div class="card-body d-flex align-items-center">
                        <img src="${item.img}" alt="${item.name}" width="80" class="me-3">
                        <div class="flex-grow-1">
                            <h6>${item.name}</h6>
                            <p class="mb-1">${item.price} c/u</p>
                            <div class="input-group" style="width: 120px;">
                                <button class="btn btn-outline-secondary btn-sm" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                                <input type="text" class="form-control text-center" value="${item.quantity}" readonly>
                                <button class="btn btn-outline-secondary btn-sm" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                            </div>
                        </div>
                        <div class="text-end">
                            <p class="mb-1"><strong>Bs. ${(itemTotal).toLocaleString()}</strong></p>
                            <button class="btn btn-sm btn-danger" onclick="cart.removeItem(${item.id})">Eliminar</button>
                        </div>
                    </div>
                </div>
            `;
        });

        container.innerHTML = html;

        // Actualizar totales
        document.getElementById('cartSubtotal')?.textContent = `Bs. ${subtotal.toLocaleString()}`;
        document.getElementById('cartShipping')?.textContent = 'Bs. 5.000';
        document.getElementById('cartTotal')?.textContent = `Bs. ${(subtotal + 5000).toLocaleString()}`;
    }
}

// Instancia global
const cart = new ShoppingCart();

// Render inicial en carrito.html
if (document.getElementById('cartItems')) {
    cart.renderCart();
}

// Eventos globales (delegados)
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('add-to-cart')) {
        const id = e.target.dataset.id;
        // En producción, esto vendría de una API. Aquí simulamos.
        const product = {
            id: parseInt(id),
            name: e.target.closest('.card').querySelector('.card-title').textContent,
            price: e.target.closest('.card').querySelector('.card-text strong').textContent,
            img: e.target.closest('.card').querySelector('img').src,
            category: 'general' // Simulado
        };
        cart.addItem(product);
        alert('Producto agregado al carrito');
    }
});