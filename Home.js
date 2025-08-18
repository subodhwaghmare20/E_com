let products = [];

// Check authentication status and update UI
function checkAuthAndUpdateUI() {
  ui.updateAuthUI();
  checkAdminAccess();
}

// Check if user has admin access
function checkAdminAccess() {
  const currentUser = auth.getCurrentUser();
  const adminSection = document.getElementById('adminSection');

  if (currentUser && currentUser.email === 'admin@gokart.com') {
    adminSection.style.display = 'block';
  } else {
    adminSection.style.display = 'none';
  }
}

function fetchData() {
  fetch('https://dummyjson.com/products')
    .then((res) => res.json())
    .then((val) => {
      products = (val && val.products) ? val.products : [];
      localStorage.setItem('products', JSON.stringify(products));
      fetchProduct(products);
    })
    .catch(() => {
      const cached = JSON.parse(localStorage.getItem('products')) || [];
      products = cached;
      fetchProduct(products);
    });
}

function fetchProduct(product) {
  let output = '';
  product.forEach((v) => {
    const inr = price.convertToINR(v.price);
    const formatted = price.formatINR(inr);
    output += `<div class="card">
            <img src="${v.thumbnail}" alt="${v.title}" />
           <div class="details">
            <h2>${v.title}</h2>
            <h3>Price: ${formatted}</h3>
            <h4>Rating: ${v.rating} ${renderStars(v.rating)}</h4>
            <h4>Stock: ${v.stock}</h4>
             <p class="category">${v.category}</p>
             </div>
             <button class="btn btn-primary" onclick="viewMore(${v.id})">View More</button>
            </div>`;
  });
  const root = document.getElementById('root');
  if (root) root.innerHTML = output;
}

function renderStars(ratingValue) {
  const rounded = Math.round(Number(ratingValue) || 0);
  return '★'.repeat(rounded) + '☆'.repeat(5 - rounded);
}

document.getElementById('searchProduct').addEventListener('input', (e) => {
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
  localStorage.setItem('productId', productId);
  window.location.href = 'ViewMore.html';
}
document.getElementById('open').addEventListener('click', () => {
  window.location.href = 'cart.html';
});

function updateCartBadge() { cart.updateCartBadge(); }

// Call on load
checkAuthAndUpdateUI();
updateCartBadge();

// Patch add to cart logic to update badge
window.addEventListener('storage', cart.updateCartBadge);

fetchData();
