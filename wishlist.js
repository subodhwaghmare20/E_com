// Wishlist Management System for Go Kart E-Commerce

document.addEventListener('DOMContentLoaded', function () {
    checkAuthAndUpdateUI();
    loadWishlist();
    cart.updateCartBadge();
});

// Check authentication status and update UI
function checkAuthAndUpdateUI() { ui.updateAuthUI(); }

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('show');
}

// Load wishlist
function loadWishlist() {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const userWishlist = wishlist.filter(item => item.userId === currentUser.id);

    displayWishlist(userWishlist);
}

// Display wishlist
function displayWishlist(wishlistItems) {
    const wishlistGrid = document.getElementById('wishlistGrid');
    const wishlistCount = document.getElementById('wishlistCount');

    // Update wishlist count
    if (wishlistCount) {
        wishlistCount.textContent = wishlistItems.length;
    }

    if (!wishlistItems || wishlistItems.length === 0) {
        wishlistGrid.innerHTML = `
            <div class="empty-wishlist">
                <i class="fa-solid fa-heart"></i>
                <h3>Your wishlist is empty</h3>
                <p>Start adding products to your wishlist to see them here!</p>
                <a href="index.html" class="btn-primary">
                    <i class="fa-solid fa-shopping-cart"></i> Start Shopping
                </a>
            </div>
        `;
        return;
    }

    let wishlistHtml = '';
    wishlistItems.forEach(item => {
        const inr = price.convertToINR(item.price);
        const rating = item.rating || 0;
        const stars = '★'.repeat(Math.floor(rating)) + '☆'.repeat(5 - Math.floor(rating));

        wishlistHtml += `
            <div class="wishlist-item" data-id="${item.id}">
                <img src="${item.thumbnail}" alt="${item.title}" class="item-image">
                <div class="item-details">
                    <div class="item-title">${item.title}</div>
                    <div class="item-price">${price.formatINR(inr)}</div>
                    <div class="item-category">${item.category}</div>
                    <div class="item-rating">
                        <span class="rating-stars">${stars}</span>
                        <span class="rating-text">(${rating})</span>
                    </div>
                </div>
                <div class="item-actions">
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                        <i class="fa-solid fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="remove-btn" onclick="removeFromWishlist(${item.id})">
                        <i class="fa-solid fa-trash"></i> Remove
                    </button>
                </div>
            </div>
        `;
    });

    wishlistGrid.innerHTML = wishlistHtml;
}

// Add item to cart
function addToCart(productId) {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) {
        auth.showNotification('Please login to add items to cart', 'error');
        return;
    }

    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const product = wishlist.find(item => item.id === productId && item.userId === currentUser.id);

    if (!product) {
        auth.showNotification('Product not found in wishlist', 'error');
        return;
    }

    // Add to cart
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    cart.updateCartBadge();

    auth.showNotification('Product added to cart!', 'success');
}

// Remove item from wishlist
function removeFromWishlist(productId) {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) {
        auth.showNotification('Please login to manage wishlist', 'error');
        return;
    }

    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const updatedWishlist = wishlist.filter(item => !(item.id === productId && item.userId === currentUser.id));

    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));

    // Remove from DOM with animation
    const wishlistItem = document.querySelector(`[data-id="${productId}"]`);
    if (wishlistItem) {
        wishlistItem.style.transform = 'scale(0.8)';
        wishlistItem.style.opacity = '0';
        setTimeout(() => {
            loadWishlist(); // Reload the wishlist
        }, 300);
    }

    auth.showNotification('Product removed from wishlist', 'success');
}

// Clear wishlist
function clearWishlist() {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) {
        auth.showNotification('Please login to manage wishlist', 'error');
        return;
    }

    if (!confirm('Are you sure you want to clear your wishlist?')) {
        return;
    }

    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const updatedWishlist = wishlist.filter(item => item.userId !== currentUser.id);

    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist));
    loadWishlist();

    auth.showNotification('Wishlist cleared successfully', 'success');
}

// Add all items to cart
function addAllToCart() {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) {
        auth.showNotification('Please login to add items to cart', 'error');
        return;
    }

    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const userWishlist = wishlist.filter(item => item.userId === currentUser.id);

    if (userWishlist.length === 0) {
        auth.showNotification('Your wishlist is empty', 'info');
        return;
    }

    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    let addedCount = 0;

    userWishlist.forEach(product => {
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity = (existingItem.quantity || 1) + 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        addedCount++;
    });

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();

    auth.showNotification(`${addedCount} products added to cart!`, 'success');
}

// Global function to add product to wishlist (called from other pages)
function addToWishlist(product) {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) {
        auth.showNotification('Please login to add items to wishlist', 'error');
        return;
    }

    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    const existingItem = wishlist.find(item => item.id === product.id && item.userId === currentUser.id);

    if (existingItem) {
        auth.showNotification('Product already in wishlist', 'info');
        return;
    }

    const wishlistItem = {
        ...product,
        userId: currentUser.id,
        addedAt: new Date().toISOString()
    };

    wishlist.push(wishlistItem);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));

    auth.showNotification('Product added to wishlist!', 'success');
}

// Check if product is in wishlist
function isInWishlist(productId) {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) return false;

    const wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    return wishlist.some(item => item.id === productId && item.userId === currentUser.id);
}

// Update cart badge
function updateCartBadge() { cart.updateCartBadge(); }

// Global logout function
function logout() {
    auth.logout();
}

// Export functions for use in other files
window.wishlist = {
    addToWishlist,
    isInWishlist,
    removeFromWishlist
};
