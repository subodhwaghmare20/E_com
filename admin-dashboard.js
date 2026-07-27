// Admin Dashboard for Go Kart E-Commerce
// Comprehensive admin panel with product, order, customer, and inventory management

document.addEventListener('DOMContentLoaded', function () {
    // Enforce admin gating
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser || currentUser.email !== 'admin@gokart.com') {
        window.location.href = 'index.html';
        return;
    }
    initializeAdminDashboard();
    setupEventListeners();
    loadDashboardData();
});

// Initialize admin dashboard
function initializeAdminDashboard() {
    // Check if user is admin (in a real app, this would check server-side)
    checkAdminAccess();

    // Setup tab navigation
    setupTabNavigation();

    // Setup sidebar toggle for mobile
    setupSidebarToggle();

    // Load initial data
    loadProducts();
    loadOrders();
    loadCustomers();
    loadInventory();
}

// Check admin access
function checkAdminAccess() {
    // In a real application, this would verify admin credentials
    // For now, we'll just check if we're on the admin page
    console.log('Admin access verified');
}

// Setup tab navigation
function setupTabNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');
    const pageTitle = document.getElementById('pageTitle');

    navItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();

            const targetTab = this.getAttribute('data-tab');

            // Remove active class from all items and tabs
            navItems.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(tab => tab.classList.remove('active'));

            // Add active class to clicked item and corresponding tab
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');

            // Update page title
            pageTitle.textContent = this.querySelector('span').textContent;

            // Load tab-specific data
            loadTabData(targetTab);
        });
    });
}

// Setup sidebar toggle for mobile
function setupSidebarToggle() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.querySelector('.admin-sidebar');

    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function () {
            sidebar.classList.toggle('show');
        });
    }
}

// Setup event listeners
function setupEventListeners() {
    // Add product form
    const addProductForm = document.getElementById('addProductForm');
    if (addProductForm) {
        addProductForm.addEventListener('submit', handleAddProduct);
    }

    // Inventory form
    const inventoryForm = document.getElementById('inventoryForm');
    if (inventoryForm) {
        inventoryForm.addEventListener('submit', handleInventoryUpdate);
    }

    // Bulk inventory form
    const bulkInventoryForm = document.getElementById('bulkInventoryForm');
    if (bulkInventoryForm) {
        bulkInventoryForm.addEventListener('submit', handleBulkInventoryImport);
    }

    // Inventory search and filters
    const inventorySearch = document.getElementById('inventorySearch');
    if (inventorySearch) {
        inventorySearch.addEventListener('input', () => loadInventory());
    }

    const inventoryCategoryFilter = document.getElementById('inventoryCategoryFilter');
    if (inventoryCategoryFilter) {
        inventoryCategoryFilter.addEventListener('change', () => loadInventory());
    }

    const inventoryStatusFilter = document.getElementById('inventoryStatusFilter');
    if (inventoryStatusFilter) {
        inventoryStatusFilter.addEventListener('change', () => loadInventory());
    }

    // General settings form
    const generalSettingsForm = document.getElementById('generalSettingsForm');
    if (generalSettingsForm) {
        generalSettingsForm.addEventListener('submit', handleGeneralSettings);
    }

    // Notification settings form
    const notificationSettingsForm = document.getElementById('notificationSettingsForm');
    if (notificationSettingsForm) {
        notificationSettingsForm.addEventListener('submit', handleNotificationSettings);
    }

    // Search and filter inputs
    setupSearchAndFilters();
}

// Setup search and filter functionality
function setupSearchAndFilters() {
    // Product search
    const productSearch = document.getElementById('productSearch');
    if (productSearch) {
        productSearch.addEventListener('input', filterProducts);
    }

    // Category filter
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }

    // Order status filter
    const orderStatusFilter = document.getElementById('orderStatusFilter');
    if (orderStatusFilter) {
        orderStatusFilter.addEventListener('change', filterOrders);
    }

    // Customer search
    const customerSearch = document.getElementById('customerSearch');
    if (customerSearch) {
        customerSearch.addEventListener('input', filterCustomers);
    }
}

// Load tab-specific data
function loadTabData(tabName) {
    switch (tabName) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'products':
            loadProducts();
            break;
        case 'orders':
            loadOrders();
            break;
        case 'customers':
            loadCustomers();
            break;
        case 'inventory':
            loadInventory();
            break;
        case 'analytics':
            loadAnalytics();
            break;
        case 'settings':
            loadSettings();
            break;
    }
}

// Load dashboard data
function loadDashboardData() {
    // Load statistics
    loadDashboardStats();

    // Load recent orders
    loadRecentOrders();

    // Load top products
    loadTopProducts();
}

// Load dashboard statistics
function loadDashboardStats() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const products = JSON.parse(localStorage.getItem('products')) || [];

    // Calculate totals
    const totalOrders = orders.length;
    const totalCustomers = users.length;
    const totalProducts = products.length;
    const totalRevenue = orders.reduce((sum, order) => sum + (order.total || 0), 0);

    // Update UI
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalCustomers').textContent = totalCustomers;
    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('totalRevenue').textContent = `₹${totalRevenue}`;
}

// Load recent orders
function loadRecentOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const recentOrders = orders.slice(-5).reverse(); // Last 5 orders

    const recentOrdersList = document.getElementById('recentOrdersList');
    if (!recentOrdersList) return;

    if (recentOrders.length === 0) {
        recentOrdersList.innerHTML = '<p>No orders yet</p>';
        return;
    }

    let html = '<div class="recent-orders">';
    recentOrders.forEach(order => {
        const orderDate = new Date(order.orderDate).toLocaleDateString();
        html += `
            <div class="recent-order-item">
                <div class="order-info">
                    <strong>Order #${order.orderId}</strong>
                    <span>${orderDate}</span>
                </div>
                <div class="order-amount">₹${order.total}</div>
            </div>
        `;
    });
    html += '</div>';

    recentOrdersList.innerHTML = html;
}

// Load top products
function loadTopProducts() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const topProducts = products.slice(0, 5); // Top 5 products

    const topProductsList = document.getElementById('topProductsList');
    if (!topProductsList) return;

    if (topProducts.length === 0) {
        topProductsList.innerHTML = '<p>No products available</p>';
        return;
    }

    let html = '<div class="top-products">';
    topProducts.forEach(product => {
        const price = price.convertToINR(product.price);
        html += `
            <div class="top-product-item">
                <img src="${product.thumbnail}" alt="${product.title}" class="product-thumb">
                <div class="product-info">
                    <strong>${product.title}</strong>
                    <span>₹${price}</span>
                </div>
            </div>
        `;
    });
    html += '</div>';

    topProductsList.innerHTML = html;
}

// Load products
function loadProducts() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    displayProducts(products);
    populateCategoryFilter(products);
}

// Display products in table
function displayProducts(products) {
    const tbody = document.getElementById('productsTableBody');
    if (!tbody) return;

    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No products found</td></tr>';
        return;
    }

    let html = '';
    products.forEach(product => {
        const price = price.convertToINR(product.price);
        const stockStatus = product.stock > 0 ? 'In Stock' : 'Out of Stock';
        const statusClass = product.stock > 0 ? 'status-delivered' : 'status-cancelled';

        html += `
            <tr>
                <td><img src="${product.thumbnail}" alt="${product.title}" class="product-image"></td>
                <td>${product.title}</td>
                <td>${product.category}</td>
                <td>₹${price}</td>
                <td>${product.stock}</td>
                <td><span class="status-badge ${statusClass}">${stockStatus}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-secondary" onclick="editProduct(${product.id})">
                            <i class="fa-solid fa-edit"></i>
                        </button>
                        <button class="btn btn-small btn-danger" onclick="deleteProduct(${product.id})">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Populate category filter
function populateCategoryFilter(products) {
    const categoryFilter = document.getElementById('categoryFilter');
    if (!categoryFilter) return;

    const categories = [...new Set(products.map(p => p.category))];

    let html = '<option value="">All Categories</option>';
    categories.forEach(category => {
        html += `<option value="${category}">${category}</option>`;
    });

    categoryFilter.innerHTML = html;
}

// Filter products
function filterProducts() {
    const searchTerm = document.getElementById('productSearch').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const products = JSON.parse(localStorage.getItem('products')) || [];

    let filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || product.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    displayProducts(filteredProducts);
}

// Load orders
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    displayOrders(orders);
}

// Display orders in table
function displayOrders(orders) {
    const tbody = document.getElementById('ordersTableBody');
    if (!tbody) return;

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No orders found</td></tr>';
        return;
    }

    let html = '';
    orders.forEach(order => {
        const orderDate = new Date(order.orderDate).toLocaleDateString();
        const totalItems = order.items ? order.items.length : 0;
        const status = getOrderStatus(order);

        html += `
            <tr>
                <td>${order.orderId}</td>
                <td>${order.customer.firstName} ${order.customer.lastName}</td>
                <td>${orderDate}</td>
                <td>${totalItems} items</td>
                <td>₹${order.total}</td>
                <td><span class="status-badge status-${status.toLowerCase()}">${status}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-secondary" onclick="viewOrderDetails('${order.orderId}')">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                        <button class="btn btn-small btn-primary" onclick="updateOrderStatus('${order.orderId}')">
                            <i class="fa-solid fa-edit"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Get order status
function getOrderStatus(order) {
    // In a real app, this would come from the order data
    // For now, we'll assign random statuses for demonstration
    const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered'];
    return statuses[Math.floor(Math.random() * statuses.length)];
}

// Filter orders
function filterOrders() {
    const statusFilter = document.getElementById('orderStatusFilter').value;
    const dateFilter = document.getElementById('orderDateFilter').value;
    const orders = JSON.parse(localStorage.getItem('orders')) || [];

    let filteredOrders = orders.filter(order => {
        const matchesStatus = !statusFilter || getOrderStatus(order).toLowerCase() === statusFilter;
        const matchesDate = !dateFilter || order.orderDate.includes(dateFilter);

        return matchesStatus && matchesDate;
    });

    displayOrders(filteredOrders);
}

// Load customers
function loadCustomers() {
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];

    // Enhance user data with order information
    const customers = users.map(user => {
        const userOrders = orders.filter(order => order.customer.email === user.email);
        const totalSpent = userOrders.reduce((sum, order) => sum + (order.total || 0), 0);

        return {
            ...user,
            orderCount: userOrders.length,
            totalSpent: totalSpent,
            joinedDate: user.createdAt || new Date().toISOString()
        };
    });

    displayCustomers(customers);
}

// Display customers in table
function displayCustomers(customers) {
    const tbody = document.getElementById('customersTableBody');
    if (!tbody) return;

    if (customers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center">No customers found</td></tr>';
        return;
    }

    let html = '';
    customers.forEach(customer => {
        const joinedDate = new Date(customer.joinedDate).toLocaleDateString();

        html += `
            <tr>
                <td>${customer.firstName} ${customer.lastName}</td>
                <td>${customer.email}</td>
                <td>${customer.phone || 'N/A'}</td>
                <td>${customer.orderCount}</td>
                <td>₹${customer.totalSpent}</td>
                <td>${joinedDate}</td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-secondary" onclick="viewCustomerDetails('${customer.id}')">
                            <i class="fa-solid fa-eye"></i>
                        </button>
                        <button class="btn btn-small btn-primary" onclick="editCustomer('${customer.id}')">
                            <i class="fa-solid fa-edit"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Filter customers
function filterCustomers() {
    const searchTerm = document.getElementById('customerSearch').value.toLowerCase();
    const statusFilter = document.getElementById('customerStatusFilter').value;
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];

    let filteredUsers = users.filter(user => {
        const matchesSearch = user.firstName.toLowerCase().includes(searchTerm) ||
            user.lastName.toLowerCase().includes(searchTerm) ||
            user.email.toLowerCase().includes(searchTerm);

        // For now, all users are considered active
        const matchesStatus = !statusFilter || statusFilter === 'active';

        return matchesSearch && matchesStatus;
    });

    // Enhance with order data
    const customers = filteredUsers.map(user => {
        const userOrders = orders.filter(order => order.customer.email === user.email);
        const totalSpent = userOrders.reduce((sum, order) => sum + (order.total || 0), 0);

        return {
            ...user,
            orderCount: userOrders.length,
            totalSpent: totalSpent,
            joinedDate: user.createdAt || new Date().toISOString()
        };
    });

    displayCustomers(customers);
}

// Load inventory
function loadInventory() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    displayInventory(products);
    updateInventoryAlerts(products);
    updateInventorySummary(products);
    populateInventoryProductSelect(products);
    loadInventoryAnalytics(products);
}

// Display inventory in table
function displayInventory(products) {
    const tbody = document.getElementById('inventoryTableBody');
    if (!tbody) return;

    if (products.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No products found</td></tr>';
        return;
    }

    let html = '';
    products.forEach(product => {
        const status = getInventoryStatus(product);
        const lastUpdated = new Date().toLocaleDateString(); // In real app, this would come from product data

        html += `
            <tr>
                <td>${product.title}</td>
                <td>${product.stock}</td>
                <td>10</td> <!-- Min stock level -->
                <td>${lastUpdated}</td>
                <td><span class="status-badge status-${status.toLowerCase()}">${status}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-primary" onclick="updateProductStock(${product.id})">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Get inventory status
function getInventoryStatus(product) {
    if (product.stock === 0) return 'Out of Stock';
    if (product.stock <= 10) return 'Low Stock';
    return 'In Stock';
}

// Update inventory alerts
function updateInventoryAlerts(products) {
    const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 10).length;
    const outOfStockCount = products.filter(p => p.stock === 0).length;

    document.getElementById('lowStockCount').textContent = lowStockCount;
    document.getElementById('outOfStockCount').textContent = outOfStockCount;

    // Show/hide alerts based on counts
    document.getElementById('lowStockAlert').style.display = lowStockCount > 0 ? 'flex' : 'none';
    document.getElementById('outOfStockAlert').style.display = outOfStockCount > 0 ? 'flex' : 'none';
}

// Populate inventory product select
function populateInventoryProductSelect(products) {
    const select = document.getElementById('inventoryProduct');
    if (!select) return;

    let html = '<option value="">Select Product</option>';
    products.forEach(product => {
        html += `<option value="${product.id}">${product.title} (Current: ${product.stock})</option>`;
    });

    select.innerHTML = html;
}

// Update inventory summary cards
function updateInventorySummary(products) {
    const totalProducts = products.length;
    const totalStock = products.reduce((sum, product) => sum + (product.stock || 0), 0);
    const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 10).length;
    const outOfStockCount = products.filter(p => p.stock === 0).length;

    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('totalStock').textContent = totalStock;
    document.getElementById('lowStockCount').textContent = lowStockCount;
    document.getElementById('outOfStockCount').textContent = outOfStockCount;
}

// Load inventory analytics
function loadInventoryAnalytics(products) {
    // Stock levels by category
    const categoryStock = {};
    products.forEach(product => {
        if (!categoryStock[product.category]) {
            categoryStock[product.category] = 0;
        }
        categoryStock[product.category] += product.stock || 0;
    });

    // Update category chart placeholder
    const categoryChart = document.getElementById('stockCategoryChart');
    if (categoryChart) {
        categoryChart.innerHTML = `
            <div class="category-stock-list">
                ${Object.entries(categoryStock).map(([category, stock]) => `
                    <div class="category-stock-item">
                        <span class="category-name">${category}</span>
                        <span class="stock-amount">${stock} units</span>
                        <div class="stock-bar">
                            <div class="stock-fill" style="width: ${Math.min((stock / Math.max(...Object.values(categoryStock))) * 100, 100)}%"></div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }

    // Stock movement chart (simulated data)
    const movementChart = document.getElementById('stockMovementChart');
    if (movementChart) {
        const last30Days = Array.from({ length: 30 }, (_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - i);
            return date.toLocaleDateString();
        }).reverse();

        movementChart.innerHTML = `
            <div class="stock-movement-chart">
                <div class="chart-labels">
                    ${last30Days.map((date, i) =>
            i % 5 === 0 ? `<span class="chart-label">${date}</span>` : ''
        ).join('')}
                </div>
                <div class="chart-bars">
                    ${last30Days.map(() => {
            const height = Math.random() * 100 + 20;
            return `<div class="chart-bar" style="height: ${height}%"></div>`;
        }).join('')}
                </div>
            </div>
        `;
    }
}

// Enhanced inventory display with filtering
function displayInventory(products) {
    const tbody = document.getElementById('inventoryTableBody');
    if (!tbody) return;

    // Apply filters
    const searchTerm = document.getElementById('inventorySearch')?.value.toLowerCase() || '';
    const categoryFilter = document.getElementById('inventoryCategoryFilter')?.value || '';
    const statusFilter = document.getElementById('inventoryStatusFilter')?.value || '';

    let filteredProducts = products.filter(product => {
        const matchesSearch = product.title.toLowerCase().includes(searchTerm);
        const matchesCategory = !categoryFilter || product.category === categoryFilter;
        const matchesStatus = !statusFilter || getInventoryStatus(product).toLowerCase().replace(' ', '-') === statusFilter;

        return matchesSearch && matchesCategory && matchesStatus;
    });

    if (filteredProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">No products found</td></tr>';
        return;
    }

    let html = '';
    filteredProducts.forEach(product => {
        const status = getInventoryStatus(product);
        const lastUpdated = new Date().toLocaleDateString();
        const reorderPoint = Math.ceil((product.stock || 0) * 0.2); // 20% of current stock

        html += `
            <tr>
                <td>
                    <div class="product-info">
                        <img src="${product.thumbnail || 'https://via.placeholder.com/40x40'}" alt="${product.title}" class="product-image">
                        <span>${product.title}</span>
                    </div>
                </td>
                <td>${product.category || 'N/A'}</td>
                <td>
                    <span class="stock-amount ${product.stock <= 10 ? 'low-stock' : ''}">${product.stock || 0}</span>
                </td>
                <td>10</td>
                <td>${reorderPoint}</td>
                <td>${lastUpdated}</td>
                <td><span class="status-badge status-${status.toLowerCase().replace(' ', '-')}">${status}</span></td>
                <td>
                    <div class="action-buttons">
                        <button class="btn btn-small btn-primary" onclick="updateProductStock(${product.id})">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                        <button class="btn btn-small btn-secondary" onclick="viewInventoryHistory(${product.id})">
                            <i class="fa-solid fa-history"></i>
                        </button>
                        <button class="btn btn-small btn-warning" onclick="setReorderPoint(${product.id})">
                            <i class="fa-solid fa-cog"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Enhanced inventory alerts with reorder notifications
function updateInventoryAlerts(products) {
    const lowStockCount = products.filter(p => p.stock > 0 && p.stock <= 10).length;
    const outOfStockCount = products.filter(p => p.stock === 0).length;
    const reorderCount = products.filter(p => p.stock <= 5).length; // Products that need reordering

    document.getElementById('lowStockCount').textContent = lowStockCount;
    document.getElementById('outOfStockCount').textContent = outOfStockCount;
    document.getElementById('reorderCount').textContent = reorderCount;

    // Show/hide alerts based on counts
    document.getElementById('lowStockAlert').style.display = lowStockCount > 0 ? 'flex' : 'none';
    document.getElementById('outOfStockAlert').style.display = outOfStockCount > 0 ? 'flex' : 'none';
    document.getElementById('reorderAlert').style.display = reorderCount > 0 ? 'flex' : 'none';
}

// Load analytics
function loadAnalytics() {
    // Set default date range (last 30 days)
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 30);

    document.getElementById('startDate').value = startDate.toISOString().split('T')[0];
    document.getElementById('endDate').value = endDate.toISOString().split('T')[0];

    // Load initial charts
    generateReport();
}

// Load settings
function loadSettings() {
    // Load current settings from localStorage
    const settings = JSON.parse(localStorage.getItem('adminSettings')) || {
        siteName: 'Go Kart',
        adminEmail: 'admin@gokart.com',
        currency: 'INR',
        orderNotifications: true,
        stockNotifications: true,
        customerNotifications: false
    };

    // Populate form fields
    document.getElementById('siteName').value = settings.siteName;
    document.getElementById('adminEmail').value = settings.adminEmail;
    document.getElementById('currency').value = settings.currency;
    document.getElementById('orderNotifications').checked = settings.orderNotifications;
    document.getElementById('stockNotifications').checked = settings.stockNotifications;
    document.getElementById('customerNotifications').checked = settings.customerNotifications;
}

// Modal functions
function openAddProductModal() {
    document.getElementById('addProductModal').classList.add('show');
}

function openInventoryModal() {
    document.getElementById('inventoryModal').classList.add('show');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('show');
}

// Form handlers
function handleAddProduct(e) {
    e.preventDefault();

    const formData = {
        id: Date.now(), // Simple ID generation
        title: document.getElementById('productName').value,
        category: document.getElementById('productCategory').value,
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        description: document.getElementById('productDescription').value,
        thumbnail: document.getElementById('productImage').value || 'https://via.placeholder.com/300x300',
        rating: 0,
        discountPercentage: 0,
        brand: 'Go Kart',
        createdAt: new Date().toISOString()
    };

    // Add to products
    const products = JSON.parse(localStorage.getItem('products')) || [];
    products.push(formData);
    localStorage.setItem('products', JSON.stringify(products));

    // Close modal and refresh
    closeModal('addProductModal');
    e.target.reset();
    loadProducts();

    // Show success message
    showNotification('Product added successfully!', 'success');
}

function handleInventoryUpdate(e) {
    e.preventDefault();

    const productId = parseInt(document.getElementById('inventoryProduct').value);
    const quantity = parseInt(document.getElementById('inventoryQuantity').value);
    const minStock = parseInt(document.getElementById('inventoryMinStock').value);
    const reorderPoint = parseInt(document.getElementById('inventoryReorderPoint').value) || Math.ceil(quantity * 0.2);
    const notes = document.getElementById('inventoryNotes').value;

    if (!productId || !quantity) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Update product stock
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const productIndex = products.findIndex(p => p.id === productId);

    if (productIndex !== -1) {
        const previousStock = products[productIndex].stock || 0;
        products[productIndex].stock = previousStock + quantity;
        products[productIndex].minStock = minStock;
        products[productIndex].reorderPoint = reorderPoint;
        products[productIndex].lastUpdated = new Date().toISOString();

        // Save to localStorage
        localStorage.setItem('products', JSON.stringify(products));

        // Log inventory movement
        logInventoryMovement(productId, 'add', quantity, previousStock, products[productIndex].stock, notes);

        // Close modal and refresh
        closeModal('inventoryModal');
        e.target.reset();
        loadInventory();

        showNotification('Inventory updated successfully!', 'success');
    } else {
        showNotification('Product not found', 'error');
    }
}

function handleGeneralSettings(e) {
    e.preventDefault();

    const settings = {
        siteName: document.getElementById('siteName').value,
        adminEmail: document.getElementById('adminEmail').value,
        currency: document.getElementById('currency').value
    };

    // Save settings
    const adminSettings = JSON.parse(localStorage.getItem('adminSettings')) || {};
    Object.assign(adminSettings, settings);
    localStorage.setItem('adminSettings', JSON.stringify(adminSettings));

    showNotification('General settings saved successfully!', 'success');
}

function handleNotificationSettings(e) {
    e.preventDefault();

    const settings = {
        orderNotifications: document.getElementById('orderNotifications').checked,
        stockNotifications: document.getElementById('stockNotifications').checked,
        customerNotifications: document.getElementById('customerNotifications').checked
    };

    // Save settings
    const adminSettings = JSON.parse(localStorage.getItem('adminSettings')) || {};
    Object.assign(adminSettings, settings);
    localStorage.setItem('adminSettings', JSON.stringify(adminSettings));

    showNotification('Notification settings saved successfully!', 'success');
}

// Utility functions
function refreshProducts() {
    loadProducts();
    showNotification('Products refreshed', 'info');
}

function refreshOrders() {
    loadOrders();
    showNotification('Orders refreshed', 'info');
}

function generateReport() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    if (!startDate || !endDate) {
        showNotification('Please select date range', 'error');
        return;
    }

    // In a real app, this would generate actual charts
    // For now, we'll just show a success message
    showNotification('Report generated successfully!', 'success');
}

function exportCustomers() {
    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.length === 0) {
        showNotification('No customers to export', 'error');
        return;
    }

    // Create CSV content
    let csv = 'Name,Email,Phone,Joined Date\n';
    users.forEach(user => {
        const joinedDate = user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A';
        csv += `${user.firstName} ${user.lastName},${user.email},${user.phone || 'N/A'},${joinedDate}\n`;
    });

    // Download CSV file
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'customers.csv';
    a.click();
    window.URL.revokeObjectURL(url);

    showNotification('Customers exported successfully!', 'success');
}

// Action functions (placeholder implementations)
function editProduct(productId) {
    showNotification('Edit product functionality coming soon!', 'info');
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        const products = JSON.parse(localStorage.getItem('products')) || [];
        const filteredProducts = products.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(filteredProducts));

        loadProducts();
        showNotification('Product deleted successfully!', 'success');
    }
}

function viewOrderDetails(orderId) {
    showNotification('Order details functionality coming soon!', 'info');
}

function updateOrderStatus(orderId) {
    showNotification('Update order status functionality coming soon!', 'info');
}

function viewCustomerDetails(customerId) {
    showNotification('Customer details functionality coming soon!', 'info');
}

function editCustomer(customerId) {
    showNotification('Edit customer functionality coming soon!', 'info');
}

function updateProductStock(productId) {
    openInventoryModal();
    document.getElementById('inventoryProduct').value = productId;
}

// Enhanced Inventory Management Functions

// Log inventory movement for tracking
function logInventoryMovement(productId, action, quantity, previousStock, newStock, notes = '') {
    const movements = JSON.parse(localStorage.getItem('inventoryMovements')) || [];
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(p => p.id === productId);

    const movement = {
        id: Date.now(),
        productId: productId,
        productName: product ? product.title : 'Unknown Product',
        action: action, // 'add', 'remove', 'adjust'
        quantity: quantity,
        previousStock: previousStock,
        newStock: newStock,
        notes: notes,
        timestamp: new Date().toISOString(),
        adminUser: 'admin@gokart.com'
    };

    movements.unshift(movement); // Add to beginning of array
    localStorage.setItem('inventoryMovements', JSON.stringify(movements));
}

// View inventory history for a specific product
function viewInventoryHistory(productId) {
    const movements = JSON.parse(localStorage.getItem('inventoryMovements')) || [];
    const productMovements = movements.filter(m => m.productId === productId);

    if (productMovements.length === 0) {
        showNotification('No inventory history found for this product', 'info');
        return;
    }

    // Populate history modal
    populateInventoryHistoryModal(productMovements);
    document.getElementById('inventoryHistoryModal').classList.add('show');
}

// Populate inventory history modal
function populateInventoryHistoryModal(movements) {
    const tbody = document.getElementById('inventoryHistoryTableBody');
    if (!tbody) return;

    let html = '';
    movements.forEach(movement => {
        const date = new Date(movement.timestamp).toLocaleDateString();
        const time = new Date(movement.timestamp).toLocaleTimeString();

        html += `
            <tr>
                <td>${date} ${time}</td>
                <td>${movement.productName}</td>
                <td>
                    <span class="status-badge status-${movement.action}">
                        ${movement.action.charAt(0).toUpperCase() + movement.action.slice(1)}
                    </span>
                </td>
                <td>${movement.quantity}</td>
                <td>${movement.previousStock}</td>
                <td>${movement.newStock}</td>
                <td>${movement.notes || '-'}</td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Set reorder point for a product
function setReorderPoint(productId) {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(p => p.id === productId);

    if (!product) {
        showNotification('Product not found', 'error');
        return;
    }

    const newReorderPoint = prompt(`Set reorder point for ${product.title} (current: ${product.reorderPoint || 10}):`, product.reorderPoint || 10);

    if (newReorderPoint !== null && !isNaN(newReorderPoint)) {
        product.reorderPoint = parseInt(newReorderPoint);
        product.lastUpdated = new Date().toISOString();

        localStorage.setItem('products', JSON.stringify(products));
        loadInventory();

        showNotification('Reorder point updated successfully!', 'success');
    }
}

// View low stock products
function viewLowStockProducts() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const lowStockProducts = products.filter(p => p.stock > 0 && p.stock <= 10);

    if (lowStockProducts.length === 0) {
        showNotification('No low stock products found', 'info');
        return;
    }

    // Filter inventory table to show only low stock products
    document.getElementById('inventoryStatusFilter').value = 'low-stock';
    loadInventory();
    showNotification(`Showing ${lowStockProducts.length} low stock products`, 'info');
}

// View out of stock products
function viewOutOfStockProducts() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const outOfStockProducts = products.filter(p => p.stock === 0);

    if (outOfStockProducts.length === 0) {
        showNotification('No out of stock products found', 'info');
        return;
    }

    // Filter inventory table to show only out of stock products
    document.getElementById('inventoryStatusFilter').value = 'out-of-stock';
    loadInventory();
    showNotification(`Showing ${outOfStockProducts.length} out of stock products`, 'info');
}

// View products that need reordering
function viewReorderProducts() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const reorderProducts = products.filter(p => p.stock <= (p.reorderPoint || 10));

    if (reorderProducts.length === 0) {
        showNotification('No products need reordering', 'info');
        return;
    }

    showNotification(`Found ${reorderProducts.length} products that need reordering`, 'info');

    // You could open a modal here to show reorder suggestions
    const reorderList = reorderProducts.map(p => `${p.title} (Current: ${p.stock}, Reorder at: ${p.reorderPoint || 10})`).join('\n');
    alert(`Products that need reordering:\n\n${reorderList}`);
}

// Refresh inventory data
function refreshInventory() {
    loadInventory();
    showNotification('Inventory refreshed', 'info');
}

// Export inventory data
function exportInventory() {
    const products = JSON.parse(localStorage.getItem('products')) || [];

    if (products.length === 0) {
        showNotification('No inventory data to export', 'error');
        return;
    }

    // Create CSV content
    let csv = 'Product,Category,Current Stock,Min Stock,Reorder Point,Last Updated,Status\n';
    products.forEach(product => {
        const status = getInventoryStatus(product);
        const lastUpdated = product.lastUpdated ? new Date(product.lastUpdated).toLocaleDateString() : 'N/A';
        csv += `"${product.title}","${product.category || 'N/A'}","${product.stock || 0}","${product.minStock || 10}","${product.reorderPoint || Math.ceil((product.stock || 0) * 0.2)}","${lastUpdated}","${status}"\n`;
    });

    // Download CSV file
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventory.csv';
    a.click();
    window.URL.revokeObjectURL(url);

    showNotification('Inventory exported successfully!', 'success');
}

// Open bulk inventory modal
function openBulkInventoryModal() {
    document.getElementById('bulkInventoryModal').classList.add('show');
}

// Download inventory template
function downloadInventoryTemplate() {
    const template = 'Product ID,Quantity,Action,Notes\n1,50,add,Restocking\n2,25,add,New shipment';

    const blob = new Blob([template], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'inventory_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);

    showNotification('Template downloaded successfully!', 'info');
}

// Handle bulk inventory import
function handleBulkInventoryImport(e) {
    e.preventDefault();

    const fileInput = document.getElementById('bulkInventoryFile');
    const action = document.getElementById('bulkInventoryAction').value;
    const notes = document.getElementById('bulkInventoryNotes').value;

    if (!fileInput.files[0]) {
        showNotification('Please select a file to import', 'error');
        return;
    }

    const file = fileInput.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
        try {
            const csv = e.target.result;
            const lines = csv.split('\n');
            const headers = lines[0].split(',');

            let successCount = 0;
            let errorCount = 0;

            // Process each line (skip header)
            for (let i = 1; i < lines.length; i++) {
                if (lines[i].trim() === '') continue;

                const values = lines[i].split(',');
                const productId = parseInt(values[0]);
                const quantity = parseInt(values[1]);
                const actionType = values[2] || action;
                const lineNotes = values[3] || notes;

                if (isNaN(productId) || isNaN(quantity)) {
                    errorCount++;
                    continue;
                }

                // Update product stock
                const products = JSON.parse(localStorage.getItem('products')) || [];
                const productIndex = products.findIndex(p => p.id === productId);

                if (productIndex !== -1) {
                    const previousStock = products[productIndex].stock || 0;
                    let newStock = previousStock;

                    switch (actionType) {
                        case 'add':
                            newStock = previousStock + quantity;
                            break;
                        case 'update':
                            newStock = quantity;
                            break;
                        case 'replace':
                            newStock = previousStock + quantity;
                            break;
                        default:
                            newStock = previousStock + quantity;
                    }

                    products[productIndex].stock = newStock;
                    products[productIndex].lastUpdated = new Date().toISOString();

                    // Log inventory movement
                    logInventoryMovement(productId, actionType, quantity, previousStock, newStock, lineNotes);

                    successCount++;
                } else {
                    errorCount++;
                }
            }

            // Save updated products
            localStorage.setItem('products', JSON.stringify(products));

            // Close modal and refresh
            closeModal('bulkInventoryModal');
            e.target.reset();
            loadInventory();

            if (errorCount > 0) {
                showNotification(`Bulk import completed with ${successCount} successes and ${errorCount} errors`, 'warning');
            } else {
                showNotification(`Bulk import completed successfully! ${successCount} products updated`, 'success');
            }

        } catch (error) {
            showNotification('Error processing CSV file: ' + error.message, 'error');
        }
    };

    reader.readAsText(file);
}

// Notification system
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fa-solid fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        border-left: 4px solid #2ecc71;
        color: #27ae60;
    }
    
    .notification-error {
        border-left: 4px solid #e74c3c;
        color: #c0392b;
    }
    
    .notification-warning {
        border-left: 4px solid #f39c12;
        color: #e67e22;
    }
    
    .notification-info {
        border-left: 4px solid #3498db;
        color: #2980b9;
    }
    
    .notification i {
        font-size: 1.2rem;
    }
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
