document.addEventListener("DOMContentLoaded", () => {
    displayOrderSummary();
    updateCartBadge();
});

function displayOrderSummary() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const orderItems = document.getElementById("orderItems");
    
    if (cart.length === 0) {
        window.location.href = "cart.html";
        return;
    }
    
    let html = '';
    let subtotal = 0;
    
    cart.forEach(item => {
        const price = item.price ? Math.ceil(item.price * 80) : 0;
        const quantity = item.quantity || 1;
        const itemTotal = price * quantity;
        subtotal += itemTotal;
        
        html += `
            <div class="order-item">
                <img src="${item.thumbnail}" alt="${item.title}">
                <div class="order-item-info">
                    <h4>${item.title}</h4>
                    <p>Qty: ${quantity} × ₹${price}</p>
                </div>
                <div class="order-item-price">₹${itemTotal}</div>
            </div>
        `;
    });
    
    orderItems.innerHTML = html;
    
    const shipping = 50;
    const tax = Math.round(subtotal * 0.18); // 18% tax
    const total = subtotal + shipping + tax;
    
    document.getElementById("subtotal").textContent = `₹${subtotal}`;
    document.getElementById("shipping").textContent = `₹${shipping}`;
    document.getElementById("tax").textContent = `₹${tax}`;
    document.getElementById("total").textContent = `₹${total}`;
}

function validateForm() {
    const requiredFields = [
        'firstName', 'lastName', 'email', 'phone', 'address', 
        'city', 'state', 'zipCode', 'cardNumber', 'expiry', 'cvv', 'cardName'
    ];
    
    for (const fieldId of requiredFields) {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            field.focus();
            alert(`Please fill in ${fieldId.replace(/([A-Z])/g, ' $1').toLowerCase()}`);
            return false;
        }
    }
    
    // Basic email validation
    const email = document.getElementById('email').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        document.getElementById('email').focus();
        return false;
    }
    
    // Basic phone validation
    const phone = document.getElementById('phone').value;
    if (phone.length < 10) {
        alert('Please enter a valid phone number');
        document.getElementById('phone').focus();
        return false;
    }
    
    // Basic card validation
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    if (cardNumber.length < 13 || cardNumber.length > 19) {
        alert('Please enter a valid card number');
        document.getElementById('cardNumber').focus();
        return false;
    }
    
    return true;
}

function placeOrder() {
    if (!validateForm()) {
        return;
    }
    
    const orderData = {
        customer: {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            zipCode: document.getElementById('zipCode').value
        },
        payment: {
            cardNumber: document.getElementById('cardNumber').value,
            expiry: document.getElementById('expiry').value,
            cardName: document.getElementById('cardName').value
        },
        items: JSON.parse(localStorage.getItem("cart")) || [],
        orderDate: new Date().toISOString(),
        orderId: generateOrderId(),
        total: calculateTotal()
    };
    
    // Store order in localStorage (in a real app, this would be sent to a server)
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(orderData);
    localStorage.setItem("orders", JSON.stringify(orders));
    
    // Clear cart
    localStorage.removeItem("cart");
    
    // Show success message and redirect
    alert(`Order placed successfully! Order ID: ${orderData.orderId}`);
    window.location.href = "order-confirmation.html?orderId=" + orderData.orderId;
}

function calculateTotal() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const subtotal = cart.reduce((sum, item) => {
        const price = item.price ? Math.ceil(item.price * 80) : 0;
        const quantity = item.quantity || 1;
        return sum + (price * quantity);
    }, 0);
    
    const shipping = 50;
    const tax = Math.round(subtotal * 0.18);
    return subtotal + shipping + tax;
}

function generateOrderId() {
    return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

function backToCart() {
    window.location.href = "cart.html";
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
