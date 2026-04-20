// Cart Logic with LocalStorage for multi-page persistence
let cart = JSON.parse(localStorage.getItem('kyla_kone_cart')) || [];

function saveCart() {
    localStorage.setItem('kyla_kone_cart', JSON.stringify(cart));
    updateCartDisplay();
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart();
    alert(`${product.name} added to cart!`);
}

function changeQty(productId, amount) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += amount;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

function updateCartDisplay() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.innerText = totalItems;
    }

    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotal = document.getElementById('cart-total');

    if (cartItemsContainer) {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty. <a href="products.html">Go shop!</a></p>';
            if (cartTotal) cartTotal.innerText = '0.00';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-img" onerror="this.src='images/kylakone.png'">
                        <div>
                            <h4>${item.name}</h4>
                            <p>₱${item.price.toFixed(2)}</p>
                        </div>
                    </div>
                    <div class="cart-controls">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            `).join('');

            if (cartTotal) {
                const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                cartTotal.innerText = total.toFixed(2);
            }
        }
    }
}

// Initialize display on load
document.addEventListener('DOMContentLoaded', updateCartDisplay);
