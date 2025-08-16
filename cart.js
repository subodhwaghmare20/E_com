document.addEventListener("DOMContentLoaded", () => {
  checkAuthAndUpdateUI();
  displayCart();
  updateCartBadge();
});

// Check authentication status and update UI
function checkAuthAndUpdateUI() {
  const currentUser = auth.getCurrentUser();
  const authSection = document.getElementById('authSection');

  if (currentUser) {
    // User is logged in
    authSection.innerHTML = `
            <div class="user-menu">
                <a href="#" id="userMenuToggle"><i class="fa-solid fa-user-circle"></i> ${currentUser.firstName}</a>
                <div class="dropdown-menu" id="userDropdown">
                    <a href="profile.html"><i class="fa-solid fa-user"></i> My Profile</a>
                    <a href="orders.html"><i class="fa-solid fa-shopping-bag"></i> My Orders</a>
                    <a href="wishlist.html"><i class="fa-solid fa-heart"></i> Wishlist</a>
                    <a href="#" onclick="logout()"><i class="fa-solid fa-sign-out-alt"></i> Logout</a>
                </div>
            </div>
        `;

    // Setup user menu toggle
    const userMenuToggle = document.getElementById('userMenuToggle');
    if (userMenuToggle) {
      userMenuToggle.addEventListener('click', toggleUserMenu);
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', function (e) {
      const dropdown = document.getElementById('userDropdown');
      const toggle = document.getElementById('userMenuToggle');

      if (dropdown && !dropdown.contains(e.target) && !toggle.contains(e.target)) {
        dropdown.classList.remove('show');
      }
    });
  } else {
    // User is not logged in
    authSection.innerHTML = `
            <a href="login.html" id="loginLink"><i class="fa-solid fa-sign-in-alt"></i> Login</a>
        `;
  }
}

function toggleUserMenu() {
  const dropdown = document.getElementById('userDropdown');
  dropdown.classList.toggle('show');
}

function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartContent = document.getElementById("cartContent");
  let totalPrice = document.getElementById("totalPrice");
  let cartCount = document.getElementById("cartCount");

  if (cart.length === 0) {
    cartContent.innerHTML = '<div class="empty-cart"><i class="fa-solid fa-shopping-cart"></i><h2>Your cart is empty.</h2><p>Add some products to get started!</p></div>';
    totalPrice.innerHTML = "";
    cartCount.textContent = "0 items";
    return;
  }

  let html = '<div class="cart-list">';
  let total = 0;
  let totalItems = 0;

  cart.forEach((item, idx) => {
    let price = item.price ? Math.ceil(item.price * 80) : 0;
    let quantity = item.quantity || 1;
    let itemTotal = price * quantity;
    total += itemTotal;
    totalItems += quantity;

    html += `
      <div class="cart-item">
        <img src="${item.thumbnail}" alt="${item.title}" class="cart-thumb" />
        <div class="cart-info">
          <h3>${item.title}</h3>
          <p>Price: ₹${price}</p>
          <p>Category: ${item.category || "N/A"}</p>
          <p>Brand: ${item.brand || "N/A"}</p>
          <div class="quantity-controls">
            <button class="quantity-btn" onclick="updateQuantity(${idx}, -1)">-</button>
            <span class="quantity-display">${quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${idx}, 1)">+</button>
          </div>
          <p class="item-total">Total: ₹${itemTotal}</p>
          <button class="remove-btn" onclick="removeFromCart(${idx})">Remove</button>
        </div>
      </div>
    `;
  });
  html += '</div>';
  cartContent.innerHTML = html;
  totalPrice.innerHTML = `<h2>Total: ₹${total}</h2>`;
  cartCount.textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
}

function updateQuantity(idx, change) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[idx]) {
    cart[idx].quantity = (cart[idx].quantity || 1) + change;
    if (cart[idx].quantity <= 0) {
      removeFromCart(idx);
    } else {
      localStorage.setItem("cart", JSON.stringify(cart));
      displayCart();
      updateCartBadge();
    }
  }
}

function clearCart() {
  if (confirm("Are you sure you want to clear your cart?")) {
    localStorage.removeItem("cart");
    displayCart();
    updateCartBadge();
  }
}

function proceedToCheckout() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  window.location.href = "checkout.html";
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
      void badge.offsetWidth; // trigger reflow for animation
      badge.classList.add('pop-badge');
    } else {
      badge.style.display = 'none';
    }
  }
}

window.removeFromCart = function (idx) {
  let cartItems = document.getElementsByClassName("cart-item");
  if (cartItems[idx]) {
    cartItems[idx].classList.add("removing");
    setTimeout(() => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.splice(idx, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      displayCart();
      updateCartBadge();
    }, 500);
  }
};

// Listen for storage changes to update badge
window.addEventListener('storage', updateCartBadge);
