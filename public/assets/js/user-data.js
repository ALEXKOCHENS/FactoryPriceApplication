// User Data Management for Account Page

// Smart API Configuration
function getApiBaseUrl() {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;

  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "http://localhost:3000/api";
  }

  return `${protocol}//${hostname}/api`;
}

const API_BASE_URL = getApiBaseUrl();

// Authentication helpers
function getAccessToken() {
  return localStorage.getItem('accessToken');
}

function getRefreshToken() {
  return localStorage.getItem('refreshToken');
}

function isAuthenticated() {
  return !!getAccessToken();
}

function getCurrentUser() {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}

// API call with token refresh
async function apiCall(endpoint, options = {}) {
  const token = getAccessToken();
  
  if (!token) {
    throw new Error('No access token available');
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
      ...options.headers
    }
  });

  if (response.status === 401) {
    // Try to refresh token
    const refreshed = await refreshAccessToken();
    if (refreshed) {
      // Retry the original request
      return fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAccessToken()}`,
          ...options.headers
        }
      });
    } else {
      // Redirect to login
      window.location.href = 'login.html';
      return;
    }
  }

  return response;
}

// Refresh access token
async function refreshAccessToken() {
  const refreshToken = getRefreshToken();
  
  if (!refreshToken) {
    return false;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ refreshToken })
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      return true;
    }
  } catch (error) {
    console.error('Token refresh failed:', error);
  }

  return false;
}

// Load user profile data
async function loadUserProfile() {
  if (!isAuthenticated()) {
    redirectToLogin();
    return;
  }

  try {
    const user = getCurrentUser();
    
    if (user) {
      updateUserInterface(user);
    }

    // Fetch fresh user data from API
    const response = await apiCall('/users/profile');
    
    if (response && response.ok) {
      const data = await response.json();
      
      if (data.success) {
        updateUserInterface(data.user);
        // Update stored user data
        localStorage.setItem('user', JSON.stringify(data.user));
      }
    }
  } catch (error) {
    console.error('Failed to load user profile:', error);
    // Use cached data if available
    const user = getCurrentUser();
    if (user) {
      updateUserInterface(user);
    }
  }
}

// Update UI with user data
function updateUserInterface(user) {
  // Update name displays
  const userName = user.name || user.full_name || 'User';
  const elements = ['userName', 'mobileUserName', 'desktopUserName'];
  elements.forEach(id => {
    const element = document.getElementById(id);
    if (element) element.textContent = userName;
  });

  // Update email displays
  const userEmail = user.email || 'Not set';
  const emailElements = ['mobileUserEmail', 'desktopUserEmail'];
  emailElements.forEach(id => {
    const element = document.getElementById(id);
    if (element) element.textContent = userEmail;
  });

  // Update welcome message
  const welcomeElement = document.getElementById('welcomeMessage');
  if (welcomeElement) {
    welcomeElement.textContent = `Hello, ${userName}`;
  }

  // Update wallet balance (default to 0 if not set)
  const walletBalance = user.walletBalance || 0;
  const formattedBalance = `UGX ${walletBalance.toLocaleString()}`;
  const balanceElements = ['walletBalance', 'mobileWalletBalance', 'desktopWalletBalance'];
  balanceElements.forEach(id => {
    const element = document.getElementById(id);
    if (element) element.textContent = formattedBalance;
  });

  // Update order count (default to 0)
  const orderCount = user.orderCount || 0;
  const orderElement = document.getElementById('orderCount');
  if (orderElement) orderElement.textContent = orderCount;

  // Update points (default to 0)
  const points = user.points || 0;
  const pointsElement = document.getElementById('pointsCount');
  if (pointsElement) pointsElement.textContent = points;

  // Update membership badge
  const membershipBadge = document.querySelector('.badge');
  if (membershipBadge) {
    const membership = user.membership || 'Basic Member';
    membershipBadge.textContent = membership;
  }

  // Load dynamic data
  loadUserOrders();
  loadUserWishlist();
  loadUserAddresses();
}

// Redirect to login
function redirectToLogin() {
  window.location.href = 'login.html';
}

// Logout function
function logout() {
  const refreshToken = getRefreshToken();
  
  // Call logout API
  if (refreshToken) {
    fetch(`${API_BASE_URL}/auth/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ refreshToken })
    }).catch(error => {
      console.error('Logout API call failed:', error);
    });
  }

  // Clear local storage
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
  
  // Redirect to login
  redirectToLogin();
}

// Initialize user data on page load
document.addEventListener('DOMContentLoaded', function() {
  if (isAuthenticated()) {
    loadUserProfile();
  } else {
    redirectToLogin();
  }
});

// Load user orders
async function loadUserOrders() {
  try {
    const response = await apiCall('/users/orders');
    
    if (response && response.ok) {
      const data = await response.json();
      
      if (data.success && data.orders && data.orders.length > 0) {
        updateOrdersUI(data.orders);
      }
    }
  } catch (error) {
    console.error('Failed to load orders:', error);
  }
}

// Load user wishlist
async function loadUserWishlist() {
  try {
    const response = await apiCall('/users/wishlist');
    
    if (response && response.ok) {
      const data = await response.json();
      
      if (data.success && data.wishlist && data.wishlist.length > 0) {
        updateWishlistUI(data.wishlist);
      }
    }
  } catch (error) {
    console.error('Failed to load wishlist:', error);
  }
}

// Load user addresses
async function loadUserAddresses() {
  try {
    const response = await apiCall('/users/addresses');
    
    if (response && response.ok) {
      const data = await response.json();
      
      if (data.success && data.addresses && data.addresses.length > 0) {
        updateAddressesUI(data.addresses);
      }
    }
  } catch (error) {
    console.error('Failed to load addresses:', error);
  }
}

// Update orders UI
function updateOrdersUI(orders) {
  const mobileContainer = document.getElementById('mobileOrdersList');
  const desktopContainer = document.getElementById('desktopOrdersContainer');
  const recentContainer = document.getElementById('recentOrdersContainer');
  
  const orderHTML = orders.map(order => `
    <div class="mobile-order-item">
      <div>
        <div style="font-weight: 600; margin-bottom: 0.25rem">#${order.id}</div>
        <div style="font-size: 0.8rem; color: var(--text-secondary)">${order.items}</div>
      </div>
      <div style="text-align: right">
        <div style="color: var(--info-color); font-size: 0.8rem">${order.status}</div>
        <div style="font-weight: 600">UGX ${order.total.toLocaleString()}</div>
      </div>
    </div>
  `).join('');
  
  if (mobileContainer) mobileContainer.innerHTML = orderHTML;
  if (desktopContainer) {
    desktopContainer.innerHTML = `
      <table class="order-table">
        <thead>
          <tr><th>Order #</th><th>Date</th><th>Total</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${orders.map(order => `
            <tr>
              <td>#${order.id}</td>
              <td>${new Date(order.date).toLocaleDateString()}</td>
              <td>UGX ${order.total.toLocaleString()}</td>
              <td>${order.status}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }
}

// Update wishlist UI
function updateWishlistUI(wishlist) {
  const mobileContainer = document.getElementById('mobileWishlistItems');
  const desktopContainer = document.getElementById('desktopWishlistContainer');
  
  const wishlistHTML = wishlist.map(item => `
    <div class="mobile-wishlist-item">
      <img src="${item.image || 'https://via.placeholder.com/60'}" alt="${item.name}" />
      <div class="mobile-item-details">
        <h5>${item.name}</h5>
        <p style="color: var(--text-secondary); font-size: 0.8rem">Added ${item.addedDate}</p>
        <div style="font-weight: 600; color: var(--accent-color)">UGX ${item.price.toLocaleString()}</div>
      </div>
    </div>
  `).join('');
  
  if (mobileContainer) mobileContainer.innerHTML = wishlistHTML;
  if (desktopContainer) {
    desktopContainer.innerHTML = `
      <div class="wishlist-items">
        ${wishlist.map(item => `
          <div class="wishlist-item">
            <img src="${item.image || 'https://via.placeholder.com/80'}" alt="${item.name}" />
            <div class="item-details">
              <h4>${item.name}</h4>
              <p style="color: var(--text-secondary)">Added ${item.addedDate}</p>
              <div class="item-price">UGX ${item.price.toLocaleString()}</div>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }
}

// Update addresses UI
function updateAddressesUI(addresses) {
  const mobileContainer = document.getElementById('mobileAddressDisplay');
  const desktopContainer = document.getElementById('addressDisplay');
  
  const defaultAddress = addresses.find(addr => addr.isDefault) || addresses[0];
  
  const addressHTML = `
    <div style="padding: 1rem; border: 1px solid var(--border-color); border-radius: var(--border-radius);">
      <h4>${defaultAddress.name}</h4>
      <p>${defaultAddress.phone}</p>
      <p>${defaultAddress.street}</p>
      <p>${defaultAddress.city}, ${defaultAddress.region}</p>
    </div>
  `;
  
  if (mobileContainer) mobileContainer.innerHTML = addressHTML;
  if (desktopContainer) desktopContainer.innerHTML = addressHTML;
}

// Export functions for global use
window.loadUserProfile = loadUserProfile;
window.loadUserOrders = loadUserOrders;
window.loadUserWishlist = loadUserWishlist;
window.loadUserAddresses = loadUserAddresses;
window.logout = logout;
window.isAuthenticated = isAuthenticated;
window.getCurrentUser = getCurrentUser;