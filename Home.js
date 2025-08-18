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
    .then((res) => {
      return res.json();
    })
    .then((val) => {
      products = val.products;
      localStorage.setItem('products', JSON.stringify(products));
      fetchProduct(products);
    });
}

function fetchProduct(product) {
  console.log(product);
  let output = "";
  product.map((v) => {
    let price = price.convertToINR(v.price);
    output += `<div class="card">
            <img src="${v.thumbnail}" alt="" />
           <div class="details">
            <h2>${v.title}</h2>
            <h3>Price: ${price.formatINR(price)}</h3>
            <h4>Rating: ${v.rating}</h4>
            <h4>Stock: ${v.stock}</h4>
             <p class="category">${v.category}</p>
             </div>
             <button class="btn btn-primary" onclick="viewMore(${v.id})">View More</button>
            </div>
            
    `;
  });
  document.getElementById('root').innerHTML = output;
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

function updateCartBadge() {
  cart.updateCartBadge();
}

// Call on load
checkAuthAndUpdateUI();
updateCartBadge();

// Patch add to cart logic to update badge
window.addEventListener('storage', updateCartBadge);

fetchData();
