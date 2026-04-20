const products = [
    { id: 1, name: "Classic Vanilla", price: 85, image: "images/Classic Vanilla.jpg", category: "Classic" },
    { id: 2, name: "Rich Chocolate", price: 95, image: "images/Rich Chocolate.jpg", category: "Classic" },
    { id: 3, name: "Strawberry Bliss", price: 90, image: "images/Strawberry Bliss.jpg", category: "Fruity" },
    { id: 4, name: "Mint Choco Chip", price: 100, image: "images/mint.jpg", category: "Special" },
    { id: 5, name: "Cookie Dough", price: 110, image: "images/Cookie Dough.jpg", category: "Special" },
    { id: 6, name: "Rocky Road", price: 105, image: "images/Rocky Road.jpg", category: "Special" },
    { id: 7, name: "Pistachio Dream", price: 120, image: "images/Pistachio Dream1.jpg", category: "Nutty" },
    { id: 8, name: "Salted Caramel", price: 115, image: "images/salted.jpg", category: "Special" },
    { id: 9, name: "Mango Tango", price: 90, image: "images/mango.jpg", category: "Fruity" },
    { id: 10, name: "Berry Swirl", price: 95, image: "images/Berry Swirl icecream.webp", category: "Fruity" },
    { id: 11, name: "Coffee Crunch", price: 100, image: "images/coffee.avif", category: "Special" },
    { id: 12, name: "Ube Supreme", price: 110, image: "images/ube.jpg", category: "Special" },
    { id: 13, name: "Matcha Zen", price: 115, image: "images/matcha zen ice.jpg", category: "Special" },
    { id: 14, name: "Rainbow Sherbet", price: 85, image: "images/Rainbow Sherbet.jpg", category: "Fruity" },
    { id: 15, name: "Dark Chocolate", price: 120, image: "images/Dark Chocolate.jpg", category: "Classic" },
    { id: 16, name: "Peanut Butter", price: 110, image: "images/Peanut Butter.jpg", category: "Nutty" },
    { id: 17, name: "Cherry Cheesecake", price: 125, image: "images/Cheery Cheesecake.jpg", category: "Fruity" },
    { id: 18, name: "Cookies & Cream", price: 100, image: "images/Cookies and Cream.jpg", category: "Special" },
    { id: 19, name: "Honey Lavender", price: 130, image: "images/Honey Lavender.jpg", category: "Special" },
    { id: 20, name: "Bubblegum Pop", price: 90, image: "images/Bubblegum Pop.webp", category: "Fruity" }
];

let activeFilter = 'All';

function initProducts(filter = 'All') {
    const productsGrid = document.getElementById('products-grid');
    if (!productsGrid) return;

    activeFilter = filter;
    
    const filteredProducts = filter === 'All' 
        ? products 
        : products.filter(p => p.category === filter);

    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-img" onerror="this.src='images/kylakone.png'">
            <h3>${product.name}</h3>
            <p class="product-price">₱${product.price.toFixed(2)}</p>
            <button class="add-to-cart" onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
        </div>
    `).join('');

    document.querySelectorAll('.filter-btn').forEach(btn => {
        if (btn.innerText === filter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

initProducts();
