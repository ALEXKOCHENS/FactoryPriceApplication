// Voice assistant helper functions
function addToCart(productId) {
  // Use existing cart functionality
  if (typeof window.addToCart === 'function') {
    window.addToCart(productId);
  } else {
    // Fallback cart functionality
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ id: productId, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      cartCount.textContent = totalItems;
    }
    
    // Show success message
    const notification = document.createElement('div');
    notification.style.cssText = 'position:fixed;top:20px;right:20px;background:#4CAF50;color:white;padding:1rem;border-radius:8px;z-index:9999;';
    notification.textContent = 'Added to cart!';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  }
}

function addToWishlist(productId) {
  // Wishlist functionality
  let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
  
  if (!wishlist.includes(productId)) {
    wishlist.push(productId);
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    
    // Update wishlist count
    const wishlistCount = document.getElementById('wishlist-count');
    if (wishlistCount) {
      wishlistCount.textContent = wishlist.length;
    }
    
    // Show success message
    const notification = document.createElement('div');
    notification.style.cssText = 'position:fixed;top:20px;right:20px;background:#FF5722;color:white;padding:1rem;border-radius:8px;z-index:9999;';
    notification.textContent = 'Added to wishlist!';
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  }
}

function showProductDetails(productId) {
  // Use existing product details functionality if available
  if (typeof window.showProductDetails === 'function') {
    window.showProductDetails(productId);
  } else {
    console.log(`Showing details for product ${productId}`);
  }
}