let products = [];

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

function fetchData() {
  fetch("https://dummyjson.com/products")
    .then((res) => {
      return res.json();
    })
    .then((val) => {
      products = val.products;
      localStorage.setItem("products", JSON.stringify(products));
      fetchProduct(products);
    });
}

function fetchProduct(product) {
  console.log(product);
  let output = "";
  product.map((v) => {
    let price = Math.ceil(v.price * 80);
    output += `<div class="card">
            <img src="${v.thumbnail}" alt="" />
           <div class="details">
            <h2>${v.title}</h2>
            <h3>Price: ₹${price}</h3>
            <h4>Rating: ${v.rating}</h4>
            <h4>Stock: ${v.stock}</h4>
             <p class="category">${v.category}</p>
             </div>
             <button class="btn" onclick="viewMore(${v.id})">ViewMore</button>
            </div>
            
    `;
  });
  document.getElementById("root").innerHTML = output;
}

document.getElementById("searchProduct").addEventListener("input", (e) => {
  let searchValue = e.target.value;
  let filteredProducts = products.filter((v) => {
    return (
      v.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      v.category.toLowerCase().includes(searchValue.toLowerCase())
    );
  });
  fetchProduct(filteredProducts);
});

function viewMore(productId) {
  localStorage.setItem("productId", productId);
  window.location.href = "ViewMore.html";
}
document.getElementById("open").addEventListener("click", () => {
  window.location.href = "cart.html";
});

function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (badge) {
    if (cart.length > 0) {
      badge.textContent = cart.length;
      badge.style.display = "inline-block";
      badge.classList.remove("pop-badge");
      void badge.offsetWidth; // trigger reflow for animation
      badge.classList.add("pop-badge");
    } else {
      badge.style.display = "none";
    }
  }
}

// Call on load
checkAuthAndUpdateUI();
updateCartBadge();

// Patch add to cart logic to update badge
window.addEventListener("storage", updateCartBadge);

fetchData();
