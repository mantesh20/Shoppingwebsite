// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 79.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
        description: "High-quality wireless headphones with noise cancellation"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 199.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
        description: "Feature-rich smartwatch with health tracking"
    },
    {
        id: 3,
        name: "Laptop Backpack",
        category: "accessories",
        price: 49.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
        description: "Durable backpack with laptop compartment"
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "clothing",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
        description: "Comfortable running shoes for all terrains"
    },
    {
        id: 5,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 59.99,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop",
        description: "Portable bluetooth speaker with amazing sound"
    },
    {
        id: 6,
        name: "Winter Jacket",
        category: "clothing",
        price: 129.99,
        image: "https://th.bing.com/th/id/OIP.K_YgjuITrlcq7o6kzc4rfwHaHa?w=208&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        description: "Warm and stylish winter jacket"
    },
    {
        id: 7,
        name: "Sunglasses",
        category: "accessories",
        price: 39.99,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&h=500&fit=crop",
        description: "UV protection sunglasses with modern design"
    },
    {
        id: 8,
        name: "Tablet",
        category: "electronics",
        price: 299.99,
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=500&fit=crop",
        description: "10-inch tablet with high-resolution display"
    },
    {
        id: 9,
        name: "Yoga Mat",
        category: "accessories",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=500&h=500&fit=crop",
        description: "Non-slip yoga mat for all exercise types"
    },
    {
        id: 10,
        name: "Denim Jeans",
        category: "clothing",
        price: 69.99,
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop",
        description: "Classic fit denim jeans"
    },
    {
        id: 11,
        name: "Coffee Maker",
        category: "electronics",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&h=500&fit=crop",
        description: "Programmable coffee maker with thermal carafe"
    },
    {
        id: 12,
        name: "Leather Wallet",
        category: "accessories",
        price: 34.99,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop",
        description: "Genuine leather bifold wallet"
    },
    {
        id: 13,
        name: "Gaming Mouse",
        category: "electronics",
        price: 45.99,
        image: "https://th.bing.com/th/id/OIP.3OP8kCsQdSveWihXni_bCQHaHa?w=209&h=209&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
        description: "RGB gaming mouse with precision tracking"
    },
    {
        id: 14,
        name: "Sports T-Shirt",
        category: "clothing",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
        description: "Breathable sports t-shirt for workouts"
    }
];


// API Configuration
const API_BASE_URL = window.location.origin === 'http://localhost:5000' ? 
    'http://localhost:5000/api' : 
    '/api';

// Shopping Cart
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const checkoutModal = document.getElementById('checkoutModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartCount = document.querySelector('.cart-count');
const categoryFilter = document.getElementById('categoryFilter');
const sortFilter = document.getElementById('sortFilter');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const contactForm = document.getElementById('contactForm');
const checkoutForm = document.getElementById('checkoutForm');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Loading ShopHub...');
    console.log('Products data:', products);
    loadProducts();
    updateCartUI();
    
    // Event Listeners
    cartBtn.addEventListener('click', openCartModal);
    categoryFilter.addEventListener('change', filterAndSortProducts);
    sortFilter.addEventListener('change', filterAndSortProducts);
    searchInput.addEventListener('input', filterAndSortProducts);
    searchBtn.addEventListener('click', searchProducts);
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchProducts();
    });
    contactForm.addEventListener('submit', handleContactForm);
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            closeCartModal();
        }
    });
    
    // Close modal with X button
    document.querySelector('.close').addEventListener('click', closeCartModal);
    document.querySelector('.close-checkout').addEventListener('click', closeCheckoutModal);
    
    // Checkout form submission
    checkoutForm.addEventListener('submit', handleCheckout);
    
    // Debug: Check if all elements exist
    console.log('DOM Elements loaded:', {
        productsGrid: !!productsGrid,
        cartBtn: !!cartBtn,
        cartModal: !!cartModal
    });
});

// Load Products
function loadProducts(productsToShow = products) {
    console.log(`Loading ${productsToShow.length} products...`);
    productsGrid.innerHTML = '';
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = '<p class="loading">No products found</p>';
        return;
    }
    
    productsToShow.forEach((product, index) => {
        console.log(`Creating card for product ${index + 1}: ${product.name}`);
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
    
    console.log(`Successfully loaded ${productsToShow.length} products`);
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    
    // Multiple image sources for reliability
    const imageSources = [
        product.image,
        `https://picsum.photos/seed/${product.name.replace(/\s+/g, '')}/500/500`,
        `https://via.placeholder.com/500x500/cccccc/666666?text=${encodeURIComponent(product.name)}`,
        `https://source.unsplash.com/500x500/?${encodeURIComponent(product.name)}`
    ];
    
    card.innerHTML = `
        <div class="product-image-container">
            <img src="${imageSources[0]}" 
                 alt="${product.name}" 
                 class="product-image" 
                 loading="lazy"
                 onerror="this.onerror=null; this.src='${imageSources[1]}'; console.log('Trying fallback 1 for ${product.name}');"
                 onload="console.log('Successfully loaded image for ${product.name}'); this.style.opacity='1';"
                 style="opacity: 0; transition: opacity 0.3s ease;">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-category">${product.category}</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
    
    // Add additional error handling
    const img = card.querySelector('.product-image');
    let currentSource = 0;
    
    img.addEventListener('error', function() {
        currentSource++;
        if (currentSource < imageSources.length) {
            console.log(`Image ${currentSource} failed for ${product.name}, trying source ${currentSource + 1}`);
            this.src = imageSources[currentSource];
        } else {
            console.error(`All image sources failed for ${product.name}`);
            this.src = `https://via.placeholder.com/500x500/ff0000/ffffff?text=Image+Error`;
        }
    });
    
    return card;
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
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
    
    updateCartUI();
    showToast(`${product.name} added to cart!`);
}

// Update Cart UI
function updateCartUI() {
    updateCartCount();
    updateCartModal();
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Update Cart Modal
function updateCartModal() {
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="loading">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }
    
    cart.forEach(item => {
        const cartItem = createCartItem(item);
        cartItems.appendChild(cartItem);
    });
    
    updateCartTotal();
}

// Create Cart Item
function createCartItem(item) {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="cart-item-image">
        <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
        </div>
        <div class="quantity-controls">
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
            <span>${item.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
        </div>
        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
    `;
    return cartItem;
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    showToast('Item removed from cart', 'warning');
}

// Update Cart Total
function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toFixed(2);
}

// Open Cart Modal
function openCartModal() {
    cartModal.style.display = 'block';
}

// Close Cart Modal
function closeCartModal() {
    cartModal.style.display = 'none';
}

// Filter and Sort Products
function filterAndSortProducts() {
    let filteredProducts = [...products];
    
    // Filter by category
    const category = categoryFilter.value;
    if (category !== 'all') {
        filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    // Also filter by search if there's a search term
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    }
    
    // Sort products
    const sortBy = sortFilter.value;
    switch (sortBy) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }
    
    console.log(`Filtered products: ${filteredProducts.length} items`);
    loadProducts(filteredProducts);
}

// Search Products
function searchProducts() {
    // Reset category filter to "all" when searching
    categoryFilter.value = 'all';
    filterAndSortProducts();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (confirm(`Confirm your order:\n${itemCount} items\nTotal: $${total.toFixed(2)}`)) {
        cart = [];
        updateCartUI();
        closeCartModal();
        showToast('Order placed successfully! Thank you for your purchase.');
    }
}

// Show Checkout Form
function showCheckoutForm() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }
    
    closeCartModal();
    updateCheckoutSummary();
    checkoutModal.style.display = 'block';
}

// Close Checkout Modal
function closeCheckoutModal() {
    checkoutModal.style.display = 'none';
}

// Back to Cart
function backToCart() {
    closeCheckoutModal();
    openCartModal();
}

// Update Checkout Summary
function updateCheckoutSummary() {
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 5.00;
    const total = subtotal + deliveryFee;
    
    document.getElementById('summaryItems').textContent = itemCount;
    document.getElementById('summarySubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('summaryDelivery').textContent = `$${deliveryFee.toFixed(2)}`;
    document.getElementById('summaryTotal').textContent = `$${total.toFixed(2)}`;
}

// Handle Checkout Form Submission
function handleCheckout(e) {
    e.preventDefault();
    
    // Get form values
    const fullName = document.getElementById('fullName').value;
    const mobile = document.getElementById('mobile').value;
    const email = document.getElementById('checkoutEmail').value;
    const address = document.getElementById('address').value;
    const orderNotes = document.getElementById('orderNotes').value;
    
    // Validate mobile number (basic validation)
    const mobileRegex = /^[+]?[\d\s\-\(\)]+$/;
    if (!mobileRegex.test(mobile.replace(/\s/g, ''))) {
        showToast('Please enter a valid mobile number', 'error');
        return;
    }
    
    // Create order object
    const order = {
        id: Date.now(),
        date: new Date().toLocaleString(),
        customer: {
            fullName,
            mobile,
            email,
            address
        },
        items: cart,
        orderNotes,
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        deliveryFee: 5.00,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 5.00
    };
    
    console.log('Order placed:', order);
    
    // Simulate order processing
    showToast('Processing order...', 'success');
    
    setTimeout(() => {
        // Clear cart and close modals
        cart = [];
        updateCartUI();
        closeCheckoutModal();
        checkoutForm.reset();
        
        // Show success message
        showToast(`Order #${order.id} placed successfully! Delivery to ${address}`, 'success');
        
        // Store order in localStorage (for order history)
        const orders = JSON.parse(localStorage.getItem('shophub-orders') || '[]');
        orders.push(order);
        localStorage.setItem('shophub-orders', JSON.stringify(orders));
        
    }, 2000);
}

// Handle Contact Form
async function handleContactForm(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    try {
        // Send to backend
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, message })
        });
        
        const result = await response.json();
        
        if (result.success) {
            showToast('Message sent successfully! We\'ll get back to you soon.');
            contactForm.reset();
            console.log('✅ Contact message saved to MongoDB:', result.data);
        } else {
            showToast(result.message || 'Failed to send message', 'error');
        }
    } catch (error) {
        console.error('❌ Contact form error:', error);
        showToast('Failed to send message. Please try again.', 'error');
    }
}

// Scroll to Products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Go to Home (reset all filters and show all products)
function goToHome() {
    // Reset all filters
    categoryFilter.value = 'all';
    sortFilter.value = 'default';
    searchInput.value = '';
    
    // Load all products
    loadProducts();
    
    // Scroll to top/home section
    document.getElementById('home').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
    
    console.log('Home button clicked - showing all products');
}

// Show Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        
        if (target) {
            // If clicking Home, reset filters and show all products
            if (targetId === 'home') {
                categoryFilter.value = 'all';
                sortFilter.value = 'default';
                searchInput.value = '';
                loadProducts();
            }
            
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header Scroll Effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const header = document.querySelector('.header');
    
    if (currentScroll > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
    
    lastScroll = currentScroll;
});

// Lazy Loading for Images
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.style.opacity = '0';
            img.onload = () => {
                img.style.transition = 'opacity 0.3s';
                img.style.opacity = '1';
            };
            observer.unobserve(img);
        }
    });
});

// Observe all product images
document.addEventListener('DOMContentLoaded', () => {
    const productImages = document.querySelectorAll('.product-image');
    productImages.forEach(img => imageObserver.observe(img));
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cartModal.style.display === 'block') {
        closeCartModal();
    }
});

// Local Storage for Cart (Optional Enhancement)
function saveCartToLocalStorage() {
    localStorage.setItem('shophub-cart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('shophub-cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Auto-save cart to localStorage
document.addEventListener('DOMContentLoaded', () => {
    loadCartFromLocalStorage();
    
    // Save cart whenever it changes
    const originalAddToCart = addToCart;
    const originalUpdateQuantity = updateQuantity;
    const originalRemoveFromCart = removeFromCart;
    
    addToCart = function(productId) {
        originalAddToCart(productId);
        saveCartToLocalStorage();
    };
    
    updateQuantity = function(productId, change) {
        originalUpdateQuantity(productId, change);
        saveCartToLocalStorage();
    };
    
    removeFromCart = function(productId) {
        originalRemoveFromCart(productId);
        saveCartToLocalStorage();
    };
})