// Orders Management System for Go Kart E-Commerce

document.addEventListener('DOMContentLoaded', function () {
    checkAuthAndUpdateUI();
    loadOrders();
    setupFilters();
    cart.updateCartBadge();
});

// Check authentication status and update UI
function checkAuthAndUpdateUI() { ui.updateAuthUI(); }

function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('show');
}

// Load orders
function loadOrders() {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    // Get orders from localStorage
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const userOrders = orders.filter(order => order.customer && order.customer.email === currentUser.email);

    updateOrderStats(userOrders);
    displayOrders(userOrders);
}

// Display orders
function displayOrders(orders) {
    const ordersList = document.getElementById('ordersList');

    if (!orders || orders.length === 0) {
        ordersList.innerHTML = `
            <div class="empty-orders">
                <i class="fa-solid fa-shopping-bag"></i>
                <h3>No orders yet</h3>
                <p>Start shopping to see your order history here!</p>
                <a href="index.html" class="btn-primary">
                    <i class="fa-solid fa-shopping-cart"></i> Start Shopping
                </a>
            </div>
        `;
        return;
    }

    let ordersHtml = '';
    orders.forEach((order, index) => {
        const orderDate = new Date(order.orderDate).toLocaleDateString();
        const orderStatus = getOrderStatus(order);
        const orderItems = order.items || [];

        let itemsHtml = '';
        orderItems.forEach(item => {
            const inr = price.convertToINR(item.price);
            itemsHtml += `
                <div class="order-item">
                    <img src="${item.thumbnail}" alt="${item.title}" class="item-image">
                    <div class="item-details">
                        <div class="item-name">${item.title}</div>
                        <div class="item-price">${price.formatINR(inr)}</div>
                        <div class="item-quantity">Qty: ${item.quantity || 1}</div>
                    </div>
                </div>
            `;
        });

        ordersHtml += `
            <div class="order-card" data-status="${orderStatus.toLowerCase()}">
                <div class="order-header">
                    <div class="order-info">
                        <div class="order-id">Order #${order.orderId}</div>
                        <div class="order-date">${orderDate}</div>
                    </div>
                    <div class="order-status ${orderStatus.toLowerCase()}">${orderStatus}</div>
                </div>
                
                <div class="order-items">
                    ${itemsHtml}
                </div>
                
                <div class="order-summary">
                    <div class="order-total">Total: ${price.formatINR(order.total)}</div>
                    <div class="order-actions">
                        <a href="#" class="btn-secondary" onclick="viewOrderDetails('${order.orderId}')">
                            <i class="fa-solid fa-eye"></i> View Details
                        </a>
                        <a href="#" class="btn-primary" onclick="trackOrder('${order.orderId}')">
                            <i class="fa-solid fa-truck"></i> Track Order
                        </a>
                    </div>
                </div>
            </div>
        `;
    });

    ordersList.innerHTML = ordersHtml;
}

// Get order status (simulated)
function getOrderStatus(order) {
    const orderDate = new Date(order.orderDate);
    const now = new Date();
    const daysSinceOrder = Math.floor((now - orderDate) / (1000 * 60 * 60 * 24));

    if (daysSinceOrder < 1) {
        return 'Pending';
    } else if (daysSinceOrder < 3) {
        return 'Shipped';
    } else {
        return 'Delivered';
    }
}

// Setup filter functionality
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');
            filterOrders(filter);
        });
    });
}

// Filter orders
function filterOrders(status) {
    const orderCards = document.querySelectorAll('.order-card');

    orderCards.forEach(card => {
        const cardStatus = card.getAttribute('data-status');

        if (status === 'all' || cardStatus === status) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// View order details
function viewOrderDetails(orderId) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = orders.find(o => o.orderId === orderId);

    if (order) {
        // Create a detailed view modal or redirect to order details page
        const orderDetails = `
Order ID: ${order.orderId}
Date: ${new Date(order.orderDate).toLocaleDateString()}
Customer: ${order.customer.firstName} ${order.customer.lastName}
Email: ${order.customer.email}
Phone: ${order.customer.phone}
Address: ${order.customer.address}, ${order.customer.city}, ${order.customer.state} ${order.customer.zipCode}
Total: ₹${order.total}
        `;

        alert(orderDetails);
    }
}

// Track order
function trackOrder(orderId) {
    auth.showNotification('Order tracking feature coming soon!', 'info');
}

// Update cart badge
function updateCartBadge() { cart.updateCartBadge(); }

// Update order statistics
function updateOrderStats(orders) {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(order => getOrderStatus(order) === 'Pending').length;
    const shippedOrders = orders.filter(order => getOrderStatus(order) === 'Shipped').length;
    const deliveredOrders = orders.filter(order => getOrderStatus(order) === 'Delivered').length;

    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('pendingOrders').textContent = pendingOrders;
    document.getElementById('shippedOrders').textContent = shippedOrders;
    document.getElementById('deliveredOrders').textContent = deliveredOrders;
}

// Global logout function
function logout() {
    auth.logout();
}
