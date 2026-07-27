// Common Utilities for Go Kart E-Commerce
// This file contains shared functions used across multiple pages

// Authentication utilities
const auth = {
    // Check if user is logged in
    isLoggedIn() {
        return localStorage.getItem('currentUser') !== null;
    },

    // Get current user data
    getCurrentUser() {
        const userData = localStorage.getItem('currentUser');
        return userData ? JSON.parse(userData) : null;
    },

    // Logout user
    logout() {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('rememberMe');
        window.location.href = 'index.html';
    }
};

// Cart utilities
const cart = {
    // Get cart items
    getCart() {
        return JSON.parse(localStorage.getItem('cart')) || [];
    },

    // Update cart badge
    updateCartBadge() {
        const badge = document.getElementById('cartBadge');
        if (!badge) return;

        const cartItems = this.getCart();
        const totalItems = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);

        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.style.display = 'inline-block';
            badge.classList.remove('pop-badge');
            void badge.offsetWidth; // trigger reflow for animation
            badge.classList.add('pop-badge');
        } else {
            badge.style.display = 'none';
        }
    },

    // Add item to cart
    addToCart(product) {
        const cartItems = this.getCart();
        cartItems.push(product);
        localStorage.setItem('cart', JSON.stringify(cartItems));
        this.updateCartBadge();
    },

    // Remove item from cart
    removeFromCart(index) {
        const cartItems = this.getCart();
        cartItems.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cartItems));
        this.updateCartBadge();
    },

    // Clear cart
    clearCart() {
        localStorage.removeItem('cart');
        this.updateCartBadge();
    }
};

// UI utilities
const ui = {
    // Update authentication UI
    updateAuthUI() {
        const authSection = document.getElementById('authSection');
        if (!authSection) return;

        const currentUser = (window.auth && window.auth.getCurrentUser)
            ? window.auth.getCurrentUser()
            : auth.getCurrentUser();

        if (currentUser) {
            // User is logged in
            authSection.innerHTML = `
                <div class="user-menu">
                    <a href="#" id="userMenuToggle"><i class="fa-solid fa-user-circle"></i> ${currentUser.firstName}</a>
                    <div class="dropdown-menu" id="userDropdown">
                        <a href="profile.html"><i class="fa-solid fa-user"></i> My Profile</a>
                        <a href="orders.html"><i class="fa-solid fa-shopping-bag"></i> My Orders</a>
                        <a href="wishlist.html"><i class="fa-solid fa-heart"></i> Wishlist</a>
                        <a href="#" onclick="auth.logout()"><i class="fa-solid fa-sign-out-alt"></i> Logout</a>
                    </div>
                </div>
            `;

            this.setupUserMenu();
        } else {
            // User is not logged in
            authSection.innerHTML = `
                <a href="login.html" id="loginLink"><i class="fa-solid fa-sign-in-alt"></i> Login</a>
            `;
        }
    },

    // Setup user menu functionality
    setupUserMenu() {
        const userMenuToggle = document.getElementById('userMenuToggle');
        if (userMenuToggle) {
            userMenuToggle.addEventListener('click', this.toggleUserMenu);
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            const dropdown = document.getElementById('userDropdown');
            const toggle = document.getElementById('userMenuToggle');

            if (dropdown && !dropdown.contains(e.target) && !toggle.contains(e.target)) {
                dropdown.classList.remove('show');
            }
        });
    },

    // Toggle user menu dropdown
    toggleUserMenu() {
        const dropdown = document.getElementById('userDropdown');
        dropdown.classList.toggle('show');
    }
};

// Price utilities
const price = {
    // Convert USD to INR (80x multiplier)
    convertToINR(usdPrice) {
        return Math.ceil(usdPrice * 80);
    },

    // Format price with INR symbol
    formatINR(price) {
        return `₹${price}`;
    }
};

// Navigation utilities
const navigation = {
    // Navigate to page
    goTo(page) {
        window.location.href = page;
    },

    // Go back
    goBack() {
        window.history.back();
    },

    // Go index
    goindex() {
        window.location.href = 'index.html';
    }
};

// Form utilities
const form = {
    // Validate required fields
    validateRequired(fields) {
        for (const fieldId of fields) {
            const field = document.getElementById(fieldId);
            if (!field || !field.value.trim()) {
                if (field) field.focus();
                return false;
            }
        }
        return true;
    },

    // Validate email format
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    },

    // Validate phone number
    validatePhone(phone) {
        return phone.length >= 10;
    },

    // Show notification
    showNotification(message, type = 'info') {
        // Implementation can be added here for consistent notifications
        console.log(`${type.toUpperCase()}: ${message}`);
    }
};

// Export utilities for use in other files
if (!window.auth) {
    window.auth = auth;
}
window.cart = cart;
window.ui = ui;
window.price = price;
window.navigation = navigation;
window.form = form;
