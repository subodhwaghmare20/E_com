document.addEventListener("DOMContentLoaded", () => {
  let productId = localStorage.getItem('productId');
  let products = JSON.parse(localStorage.getItem('products'));
  let productDetails = document.getElementById('productDetails');
  if (products && productId) {
    let searchProduct = products.find((v) => {
      return v.id == productId;
    });
    if (searchProduct) {
      // Render reviews if available
      let reviewsHtml = "<h1>Reviews</h1>";
      if (
        Array.isArray(searchProduct.reviews) &&
        searchProduct.reviews.length > 0
      ) {
        reviewsHtml += searchProduct.reviews
          .map(
            (r) => `
          <div class="review">
            <div class="review-header">
              <span class="reviewer">${r.reviewerName || "Anonymous"}</span>
              <span class="review-rating">${"❤️".repeat(r.rating)}${"💗".repeat(
              5 - r.rating
            )}</span>
              <span class="review-date">${new Date(
                r.date
              ).toLocaleDateString()}</span>
            </div>
            <div class="review-comment">${r.comment}</div>
          </div>
        `
          )
          .join("");
      } else {
        reviewsHtml += "<p>No reviews yet for this product.</p>";
      }
      productDetails.innerHTML = `
        <h1>${searchProduct.title}</h1>
        <div class="product-details">
          <div class="product-image">
            <img src="${searchProduct.thumbnail}" alt="">
          </div>
          <div class="product-info">
            <p>Description: ${searchProduct.description}</p>
            <p>Category: ${searchProduct.category}</p>
            <p>Discount: ${searchProduct.discountPercentage}%</p>
            <p class="red">Price: ${searchProduct.price}</p>
            <button class="btn btn-primary" id="addToCart">Add to Cart</button>
            <button class="btn btn-secondary" id="backToHome">Back to Home</button>
         </div>
        </div>
        <section>
        ${reviewsHtml}
        </section>
        `;
      document.getElementById('addToCart').addEventListener('click', () => {
        addedToCart(searchProduct);
      });
      document.getElementById('backToHome').addEventListener('click', () => {
        window.location.href = 'Home.html';
      });
    } else {
      productDetails.innerHTML = `
        <h1>Product Not Found</h1>
        `;
    }
    console.log(searchProduct);
  } else {
    productDetails.innerHTML = `
        <h1>Product Not Found</h1>
        `;
  }
  updateCartBadge();
});

function updateCartBadge() {
  const badge = document.getElementById('cartBadge');
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (badge) {
    if (cart.length > 0) {
      badge.textContent = cart.length;
      badge.style.display = 'inline-block';
      badge.classList.remove('pop-badge');
      void badge.offsetWidth; // trigger reflow for animation
      badge.classList.add('pop-badge');
    } else {
      badge.style.display = 'none';
    }
  }
}

window.addEventListener('storage', updateCartBadge);

function addedToCart(product) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(product);
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartBadge();
  alert('Product added to cart successfully!');
}
