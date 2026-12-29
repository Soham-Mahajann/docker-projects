
// ==========================================
// FRESHMART - FRONTEND APPLICATION
// ==========================================

// Backend API URL
const API_URL = "/api";

// Application state
let products = [];
let cart = [];
let selectedCategory = "All";


// ==========================================
// FETCH PRODUCTS FROM BACKEND
// ==========================================

async function fetchProducts() {

    const productGrid = document.getElementById("product-grid");

    try {

        const response = await fetch(`${API_URL}/products`);

        if (!response.ok) {
            throw new Error("Unable to fetch products");
        }

        products = await response.json();

        displayProducts(products);

    } catch (error) {

        console.error("Product loading error:", error);

        productGrid.innerHTML = `
            <p class="empty-message">
                Unable to load products. Please try again later.
            </p>
        `;

    }

}


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts(productList) {

    const productGrid = document.getElementById("product-grid");

    if (!productList.length) {

        productGrid.innerHTML = `
            <p class="empty-message">
                No products found.
            </p>
        `;

        return;

    }

    productGrid.innerHTML = productList.map(product => `

        <div class="product-card">

            <div class="product-image">

                <img
                    src="${escapeHTML(product.image_url)}"
                    alt="${escapeHTML(product.name)}"
                    loading="lazy"
                >

            </div>

            <div class="product-info">

                <span class="product-category">
                    ${escapeHTML(product.category)}
                </span>

                <h3>${escapeHTML(product.name)}</h3>

                <p class="product-weight">
                    ${escapeHTML(product.unit)}
                </p>

                <div class="product-bottom">

                    <span class="product-price">
                        ₹${Number(product.price).toFixed(2)}
                    </span>

                    <button
                        class="add-btn"
                        onclick="addToCart(${Number(product.id)})"
                    >
                        + Add
                    </button>

                </div>

            </div>

        </div>

    `).join("");

}


// ==========================================
// FILTER PRODUCTS BY CATEGORY
// ==========================================

function filterProducts(category) {

    selectedCategory = category;

    let filteredProducts = products;

    if (category !== "All") {

        filteredProducts = products.filter(product =>
            product.category.toLowerCase() === category.toLowerCase()
        );

    }

    displayProducts(filteredProducts);

    document.querySelectorAll(".filter-btn").forEach(button => {

        button.classList.toggle(
            "active",
            button.textContent.trim() === category
        );

    });

    document.querySelectorAll(".category-card").forEach(button => {

        button.classList.toggle(
            "selected",
            button.querySelector("h3").textContent.trim() === category
        );

    });

    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });

}


// ==========================================
// SEARCH PRODUCTS
// ==========================================

document.getElementById("search-input").addEventListener("input", function () {

    const searchValue = this.value.toLowerCase().trim();

    let filteredProducts = products.filter(product => {

        return (
            product.name.toLowerCase().includes(searchValue) ||
            product.category.toLowerCase().includes(searchValue)
        );

    });

    if (searchValue === "") {

        filteredProducts = selectedCategory === "All"
            ? products
            : products.filter(product =>
                product.category.toLowerCase() === selectedCategory.toLowerCase()
            );

    }

    displayProducts(filteredProducts);

});


// ==========================================
// ADD PRODUCTS TO CART
// ==========================================

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {

    const cartItems = document.getElementById("cart-items");

    const cartCount = document.getElementById("cart-count");

    const cartTotal = document.getElementById("cart-total");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + Number(item.price) * item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = totalPrice.toFixed(2);

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

        return;

    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <div>

                <h4>${escapeHTML(item.name)}</h4>

                <p>
                    ₹${Number(item.price).toFixed(2)}
                    × ${item.quantity}
                    = ₹${(Number(item.price) * item.quantity).toFixed(2)}
                </p>

                <button onclick="changeQuantity(${Number(item.id)}, -1)">
                    −
                </button>

                <button onclick="changeQuantity(${Number(item.id)}, 1)">
                    +
                </button>

            </div>

            <button onclick="removeFromCart(${Number(item.id)})">
                Remove
            </button>

        </div>

    `).join("");

}


// ==========================================
// CHANGE PRODUCT QUANTITY
// ==========================================

function changeQuantity(productId, change) {

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }

    updateCart();

}


// ==========================================
// REMOVE PRODUCT FROM CART
// ==========================================

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();

}


// ==========================================
// OPEN / CLOSE CART
// ==========================================

function toggleCart() {

    document.getElementById("cart-sidebar").classList.toggle("open");

    document.getElementById("cart-overlay").classList.toggle("show");

}


// ==========================================
// CHECKOUT
// ==========================================

async function checkout() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

        return;

    }

    const orderItems = cart.map(item => ({
        product_id: item.id,
        quantity: item.quantity
    }));

    try {

        const response = await fetch(`${API_URL}/orders`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                items: orderItems
            })

        });

        const result = await response.json();

        if (!response.ok) {

            throw new Error(result.message || "Order failed");

        }

        alert(`Order placed successfully! Order ID: ${result.orderId}`);

        cart = [];

        updateCart();

        toggleCart();

    } catch (error) {

        console.error("Checkout error:", error);

        alert(error.message || "Unable to place your order.");

    }

}


// ==========================================
// BASIC HTML ESCAPING
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[character]);

}


// ==========================================
// INITIALIZE APPLICATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    fetchProducts();

    updateCart();

});
