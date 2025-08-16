document.addEventListener("DOMContentLoaded", () => {
    displayOrderDetails();
    updateCartBadge();
});

function displayOrderDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId');
    
    if (!orderId) {
        window.location.href = "Home.html";
        return;
    }
    
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    const order = orders.find(o => o.orderId === orderId);
    
    if (!order) {
        window.location.href = "Home.html";
        return;
    }
    
    const orderInfo = document.getElementById("orderInfo");
    
    const orderDate = new Date(order.orderDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    const totalItems = order.items.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    orderInfo.innerHTML = `
        <div class="order-info-row">
            <span class="order-info-label">Order ID:</span>
            <span class="order-info-value">${order.orderId}</span>
        </div>
        <div class="order-info-row">
            <span class="order-info-label">Order Date:</span>
            <span class="order-info-value">${orderDate}</span>
        </div>
        <div class="order-info-row">
            <span class="order-info-label">Customer:</span>
            <span class="order-info-value">${order.customer.firstName} ${order.customer.lastName}</span>
        </div>
        <div class="order-info-row">
            <span class="order-info-label">Email:</span>
            <span class="order-info-value">${order.customer.email}</span>
        </div>
        <div class="order-info-row">
            <span class="order-info-label">Phone:</span>
            <span class="order-info-value">${order.customer.phone}</span>
        </div>
        <div class="order-info-row">
            <span class="order-info-label">Shipping Address:</span>
            <span class="order-info-value">${order.customer.address}, ${order.customer.city}, ${order.customer.state} ${order.customer.zipCode}</span>
        </div>
        <div class="order-info-row">
            <span class="order-info-label">Items:</span>
            <span class="order-info-value">${totalItems} item${totalItems !== 1 ? 's' : ''}</span>
        </div>
        <div class="order-info-row">
            <span class="order-info-label">Total Amount:</span>
            <span class="order-info-value">₹${order.total}</span>
        </div>
    `;
}

function continueShopping() {
    window.location.href = "Home.html";
}

function viewOrders() {
    // In a real app, this would navigate to an orders page
    alert("Orders page feature coming soon!");
    window.location.href = "Home.html";
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    if (badge) {
        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.style.display = 'inline-block';
            badge.classList.remove('pop-badge');
            void badge.offsetWidth;
            badge.classList.add('pop-badge');
        } else {
            badge.style.display = 'none';
        }
    }
}

// Listen for storage changes
window.addEventListener('storage', updateCartBadge);
