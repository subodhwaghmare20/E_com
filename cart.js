document.addEventListener("DOMContentLoaded", () => {
  ui.updateAuthUI();
  displayCart();
  cart.updateCartBadge();
});

// Check authentication status and update UI
function checkAuthAndUpdateUI() { ui.updateAuthUI(); }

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
    const inr = item.price ? price.convertToINR(item.price) : 0;
    let quantity = item.quantity || 1;
    let itemTotal = inr * quantity;
    total += itemTotal;
    totalItems += quantity;

    html += `
      <div class="cart-item">
        <img src="${item.thumbnail}" alt="${item.title}" class="cart-thumb" />
        <div class="cart-info">
          <h3>${item.title}</h3>
          <p>Price: ${price.formatINR(inr)}</p>
          <p>Category: ${item.category || "N/A"}</p>
          <p>Brand: ${item.brand || "N/A"}</p>
          <div class="quantity-controls">
            <button class="quantity-btn" onclick="updateQuantity(${idx}, -1)">-</button>
            <span class="quantity-display">${quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${idx}, 1)">+</button>
          </div>
          <p class="item-total">Total: ${price.formatINR(itemTotal)}</p>
          <button class="remove-btn" onclick="removeFromCart(${idx})">Remove</button>
        </div>
      </div>
    `;
  });
  html += '</div>';
  cartContent.innerHTML = html;
  totalPrice.innerHTML = `<h2>Total: ${price.formatINR(total)}</h2>`;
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

function updateCartBadge() { cart.updateCartBadge(); }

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
window.addEventListener('storage', cart.updateCartBadge);
