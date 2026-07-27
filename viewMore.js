document.addEventListener('DOMContentLoaded', () => {
  const productId = localStorage.getItem('productId');
  const products = JSON.parse(localStorage.getItem('products'));
  const productDetails = document.getElementById('productDetails');

  if (products && productId) {
    const product = products.find((v) => v.id == productId);
    if (product) {
      renderProductDetails(product);
    } else {
      productDetails.innerHTML = `
        <h1>Product Not Found</h1>
        `;
    }
  } else {
    productDetails.innerHTML = `
        <h1>Product Not Found</h1>
        `;
  }

  cart.updateCartBadge();
});

function updateCartBadge() { cart.updateCartBadge(); }

window.addEventListener('storage', cart.updateCartBadge);

function addedToCart(product) {
  const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
  currentCart.push(product);
  localStorage.setItem('cart', JSON.stringify(currentCart));
  updateCartBadge();
  if (window.auth && auth.showNotification) {
    auth.showNotification('Product added to cart successfully!', 'success');
  }
}

// ----- Reviews & Ratings -----

function renderProductDetails(product) {
  const productDetails = document.getElementById('productDetails');
  const inr = price.convertToINR(product.price);
  const formatted = price.formatINR(inr);

  const { averageRating, totalReviews } = computeRatingStats(product);
  const ratingStars = renderStars(averageRating);

  const reviewsHtml = renderReviewsList(product);

  productDetails.innerHTML = `
    <h1>${product.title}</h1>
    <div class='product-details'>
      <div class='product-image'>
        <img src='${product.thumbnail}' alt='${product.title}'>
      </div>
      <div class='product-info'>
        <p>Description: ${product.description}</p>
        <p>Category: ${product.category}</p>
        <p>Discount: ${product.discountPercentage}%</p>
        <p><strong>Rating:</strong> ${ratingStars} (${averageRating.toFixed(1)} / 5, ${totalReviews} review${totalReviews === 1 ? '' : 's'})</p>
        <p class='red'>Price: ${formatted}</p>
        <button class='btn btn-primary' id='addToCart'>Add to Cart</button>
        <button class='btn btn-secondary' id='backToHome'>Back to Home</button>
      </div>
    </div>

    <section>
      <h1>Reviews</h1>
      ${reviewsHtml}
      ${renderReviewForm()}
    </section>
  `;

  document.getElementById('addToCart').addEventListener('click', () => {
    addedToCart(product);
  });
  document.getElementById('backToHome').addEventListener('click', () => {
    window.location.href = 'index.html';
  });

  const reviewForm = document.getElementById('reviewForm');
  if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => handleSubmitReview(e, product.id));
  }
}

function renderStars(ratingValue) {
  const fullStars = Math.round(ratingValue);
  return '★'.repeat(fullStars) + '☆'.repeat(5 - fullStars);
}

function computeRatingStats(product) {
  const reviews = Array.isArray(product.reviews) ? product.reviews : [];
  if (reviews.length === 0) {
    return { averageRating: product.rating || 0, totalReviews: 0 };
  }
  const sum = reviews.reduce((acc, r) => acc + (parseInt(r.rating, 10) || 0), 0);
  const average = sum / reviews.length;
  return { averageRating: average, totalReviews: reviews.length };
}

function renderReviewsList(product) {
  const reviews = Array.isArray(product.reviews) ? product.reviews : [];
  if (reviews.length === 0) {
    return '<p>No reviews yet for this product.</p>';
  }
  return reviews
    .map((r) => {
      const stars = renderStars(r.rating);
      return `
        <div class='review'>
          <div class='review-header'>
            <span class='reviewer'>${r.reviewerName || 'Anonymous'}</span>
            <span class='review-rating'>${stars}</span>
            <span class='review-date'>${new Date(r.date).toLocaleDateString()}</span>
          </div>
          <div class='review-comment'>${r.comment}</div>
        </div>
      `;
    })
    .join('');
}

function renderReviewForm() {
  const currentUser = window.auth && auth.getCurrentUser ? auth.getCurrentUser() : null;
  const defaultName = currentUser ? currentUser.firstName : '';
  return `
    <div class='review-form'>
      <h2>Add a Review</h2>
      <form id='reviewForm'>
        <div class='form-group'>
          <label for='reviewerName'>Name</label>
          <input type='text' id='reviewerName' placeholder='Your name' value='${defaultName}' />
        </div>
        <div class='form-group'>
          <label for='reviewRating'>Rating</label>
          <select id='reviewRating' required>
            <option value=''>Select rating</option>
            <option value='5'>★★★★★ (5)</option>
            <option value='4'>★★★★☆ (4)</option>
            <option value='3'>★★★☆☆ (3)</option>
            <option value='2'>★★☆☆☆ (2)</option>
            <option value='1'>★☆☆☆☆ (1)</option>
          </select>
        </div>
        <div class='form-group'>
          <label for='reviewComment'>Comment</label>
          <textarea id='reviewComment' rows='3' placeholder='Share your experience...' required></textarea>
        </div>
        <button type='submit' class='btn btn-primary'>Submit Review</button>
      </form>
    </div>
  `;
}

function handleSubmitReview(e, productId) {
  e.preventDefault();

  const currentUser = window.auth && auth.getCurrentUser ? auth.getCurrentUser() : null;
  if (!currentUser) {
    if (window.auth && auth.showNotification) {
      auth.showNotification('Please login to add a review', 'error');
    }
    window.location.href = 'login.html';
    return;
  }

  const nameInput = document.getElementById('reviewerName');
  const ratingSelect = document.getElementById('reviewRating');
  const commentInput = document.getElementById('reviewComment');

  const reviewerName = (nameInput.value || currentUser.firstName || 'Anonymous').trim();
  const rating = parseInt(ratingSelect.value, 10);
  const comment = commentInput.value.trim();

  if (!rating || rating < 1 || rating > 5 || comment.length === 0) {
    if (window.auth && auth.showNotification) {
      auth.showNotification('Please provide a rating and a comment', 'error');
    }
    return;
  }

  const products = JSON.parse(localStorage.getItem('products')) || [];
  const productIndex = products.findIndex((p) => p.id == productId);
  if (productIndex === -1) return;

  if (!Array.isArray(products[productIndex].reviews)) {
    products[productIndex].reviews = [];
  }

  const newReview = {
    reviewerName,
    rating,
    comment,
    date: new Date().toISOString()
  };

  products[productIndex].reviews.push(newReview);

  // Update average rating on product
  const stats = computeRatingStats(products[productIndex]);
  products[productIndex].rating = parseFloat(stats.averageRating.toFixed(1));

  localStorage.setItem('products', JSON.stringify(products));

  // Rerender details with updated reviews
  renderProductDetails(products[productIndex]);

  if (window.auth && auth.showNotification) {
    auth.showNotification('Thank you for your review!', 'success');
  }
}
