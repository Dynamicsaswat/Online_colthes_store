// script.js

// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Product Data
const products = [
     {
                id: 1,
                name: "Classic White T-Shirt",
                price: 24.99,
                image: "./img/white shirt.jpg",
                category: "men",
                featured: true
            },
            {
                id: 2,
                name: "Women's Floral Dress",
                price: 49.99,
                image: "./img/women dress.jpg",
                category: "women",
                featured: true
            },
            {
                id: 3,
                name: "Denim Jacket",
                price: 59.99,
                image: "./img/Denim Jacket.jpg",
                category: "men",
                featured: true
            },
            {
                id: 4,
                name: "Summer Shorts",
                price: 34.99,
                image: "./img/summer shorts.jpg",
                category: "women",
                featured: true
            },
            {
                id: 5,
                name: "Kids Hoodie",
                price: 29.99,
                image: "./img/kids hoddie.jpg",
                category: "kids",
                featured: true
            },
            {
                id: 6,
                name: "Formal Shirt",
                price: 44.99,
                image: "./img/formal shirt.jpg",
                category: "men",
                featured: false
            },
            {
                id: 7,
                name: "Summer Skirt",
                price: 39.99,
                image: "./img/summer skirts.jpg",
                category: "women",
                featured: false
            },
            {
                id: 8,
                name: "Kids T-Shirt",
                price: 19.99,
                image: "./img/kids t-shirts.jpg",
                category: "kids",
                featured: false
            }
];

// Load Featured Products on Home Page
function loadFeaturedProducts() {
    const featuredProductsContainer = document.getElementById('featuredProducts');
    if (!featuredProductsContainer) return;
    
    const featured = products.filter(product => product.featured);
    
    featuredProductsContainer.innerHTML = featured.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to Cart</button>
                    <button class="btn btn-outline view-details" data-id="${product.id}">Details</button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add event listeners to Add to Cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const productId = parseInt(this.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Cart Management Functions
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already in cart
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCountElements = document.querySelectorAll('#cartCount');
    
    cartCountElements.forEach(element => {
        element.textContent = cart.length;
    });
}

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: var(--primary-color);
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        z-index: 10000;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Newsletter Form Submission
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // In a real app, you would send this to a server
        // For demo, we'll just show a message
        showNotification('Thank you for subscribing to our newsletter!');
        this.reset();
    });
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
<script>
let products = [];

document.addEventListener("DOMContentLoaded", () => {
    fetchProducts();

    document.getElementById("categoryFilter").addEventListener("change", filterProducts);
    document.getElementById("sortFilter").addEventListener("change", filterProducts);
    document.getElementById("searchInput").addEventListener("input", filterProducts);
});

async function fetchProducts() {
    try {
        const response = await fetch("products.json");
        products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error("Error fetching products:", error);
    }
}

function displayProducts(productList) {
    const productsGrid = document.getElementById("productsGrid");

    productsGrid.innerHTML = productList.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                    Add to Cart
                </button>
            </div>
        </div>
    `).join("");

    document.querySelectorAll(".add-to-cart").forEach(btn => {
        btn.addEventListener("click", () => {
            addToCart(parseInt(btn.dataset.id));
        });
    });
}
