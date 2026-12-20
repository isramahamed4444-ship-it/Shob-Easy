
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Accessories",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "Running Sneakers",
        category: "Fashion",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 4,
        name: "Travel Backpack",
        category: "Fashion",
        price: 32.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        id: 5,
        name: "Smartphone",
        category: "Electronics",
        price: 399.99,
        image: "https://images.unsplash.com/photo-151手機"
    },
    {
        id: 6,
        name: "Laptop",
        category: "Electronics",
        price: 699.99,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
    },
    {
        id: 7,
        name: "Home Coffee Maker",
        category: "Home",
        price: 44.99,
        image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600"
    },
    {
        id: 8,
        name: "Fashion Sunglasses",
        category: "Accessories",
        price: 19.99,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    }
];

let cart = [];
let category = "All";

const grid = document.getElementById("products-grid");
const search = document.getElementById("search");

function displayProducts(items) {
    grid.innerHTML = "";

    if (items.length === 0) {
        grid.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 onerror="this.onerror=null;this.src='https://placehold.co/600x400?text=Product'">

            <div class="product-info">
                <p>${product.category}</p>
                <h3>${product.name}</h3>
                <div class="price">$${product.price.toFixed(2)}</div>

                <div class="product-actions">
                    <button onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>

                    <button onclick="showProduct(${product.id})">
                        Details
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function filterCategory(value) {
    category = value;
    filterProducts();
}

function filterProducts() {
    const text = search.value.toLowerCase();

    const filtered = products.filter(product => {
        const matchesCategory =
            category === "All" || product.category === category;

        const matchesSearch =
            product.name.toLowerCase().includes(text) ||
            product.category.toLowerCase().includes(text);

        return matchesCategory && matchesSearch;
    });

    displayProducts(filtered);
}

search.addEventListener("input", filterProducts);

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    updateCart();
}

function removeFromCart(id) {
    cart = cart.filter(product => product.id !== id);
    updateCart();
}

function updateCart() {
    const items = document.getElementById("cart-items");
    const count = document.getElementById("cart-count");
    const totalElement = document.getElementById("cart-total");

    items.innerHTML = "";

    let total = 0;
    let quantity = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        quantity += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";

        row.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>$${item.price.toFixed(2)}</p>

                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                ${item.quantity}
                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>

            <button onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        items.appendChild(row);
    });

    if (cart.length === 0) {
        items.innerHTML = "<p>Your cart is empty.</p>";
    }

    count.textContent = quantity;
    totalElement.textContent = total.toFixed(2);
}

function toggleCart() {
    document.getElementById("cart-panel").classList.toggle("open");
    document.getElementById("cart-overlay").classList.toggle("show");
}

function showProduct(id) {
    const product = products.find(item => item.id === id);

    document.getElementById("product-details").innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p>Category: ${product.category}</p>
        <div class="price">$${product.price.toFixed(2)}</div>
        <p>Discover this popular ShopEasy product.</p>

        <button class="btn full"
            onclick="addToCart(${id});closeModal('product-modal')">
            Add to Cart
        </button>
    `;

    openModal("product-modal");
}

function showLogin() {
    openModal("login-modal");
}

function showCheckout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    openModal("checkout-modal");
}

function demoLogin(event) {
    event.preventDefault();

    alert("Demo login submitted. Authentication is not connected.");

    closeModal("login-modal");
}

function demoCheckout(event) {
    event.preventDefault();

    alert("Demo checkout submitted. No real order or payment was made.");

    cart = [];
    updateCart();

    closeModal("checkout-modal");
    toggleCart();
}

function openModal(id) {
    document.getElementById(id).classList.add("show");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("show");
}

displayProducts(products);
updateCart();
