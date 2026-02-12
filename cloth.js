// API endpoint — using Fake Store API for demo
const API_URL = "https://fakestoreapi.com/products?limit=20";

const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");

// Fetch products from API
async function fetchProducts() {
    try {
        const response = await fetch(API_URL);
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        productsContainer.innerHTML = "<p>Error loading products.</p>";
        console.error("API Error:", error);
    }
}

// Display products in UI
function displayProducts(products) {
    productsContainer.innerHTML = "";
    products.forEach((product) => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}" />
            <h3>${product.title}</h3>
            <p>$${product.price.toFixed(2)}</p>
        `;

        productsContainer.appendChild(card);
    });
}

// Filter products on search
searchInput.addEventListener("input", async () => {
    const filterText = searchInput.value.toLowerCase();
    try {
        const response = await fetch(API_URL);
        const products = await response.json();
        const filtered = products.filter(p =>
            p.title.toLowerCase().includes(filterText)
        );
        displayProducts(filtered);
    } catch (error) {
        console.error(error);
    }
});

// Load products on page load
fetchProducts();
