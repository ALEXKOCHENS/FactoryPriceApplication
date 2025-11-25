// Smart API Configuration - Auto-detects Railway backend
function getApiBaseUrl() {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:3000/api';
  }
  
  return `${protocol}//${hostname}/api`;
}

const API_BASE_URL = getApiBaseUrl();

// Check if user is authenticated
function isAuthenticated() {
    const token = localStorage.getItem('accessToken');
    const user = localStorage.getItem('user');
    return !!(token && user);
}

// Get current user data
function getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
}

// Clear authentication data
function clearAuthData() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
}

// Logout function
async function logout() {
    try {
        await fetch(`${API_BASE_URL}/auth/logout`, {
            method: 'POST',
            credentials: 'include'
        });
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        clearAuthData();
        window.location.href = 'index.html';
    }
}

// Redirect to login if not authenticated
function requireAuth(options = {}) {
    const { redirectToLogin = true } = options;
    
    if (!isAuthenticated()) {
        if (redirectToLogin) {
            window.location.href = 'login.html';
        }
        return false;
    }
    return true;
}

// Update user interface with user data
function updateUserInterface() {
    if (!isAuthenticated()) {
        // Show login/register options
        return;
    }
    
    const user = getCurrentUser();
    if (!user) return;
    
    // Update user name displays
    const nameElements = [
        'mobile-user-name',
        'desktop-user-name'
    ];
    
    nameElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = user.name || 'Not set';
        }
    });
    
    // Update email displays
    const emailElements = [
        'mobile-user-email', 
        'desktop-user-email'
    ];
    
    emailElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = user.email || 'Not set';
        }
    });
    
    // Update phone displays
    const phoneElements = [
        'mobile-user-phone',
        'desktop-user-phone'
    ];
    
    phoneElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = user.phone || 'Not set';
        }
    });
}

// Initialize authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    const isAccountPage = window.location.pathname.includes('useracc.html');
    const userIsAuthenticated = requireAuth({ redirectToLogin: !isAccountPage });
    
    if (isAccountPage && !userIsAuthenticated) {
        // Allow the account page to load for guests without forcing the login screen.
        // The page itself contains prompts/modals for authentication when needed.
        updateUserInterface();
        return;
    }
    
    // Update interface for all pages (will no-op for guests)
    updateUserInterface();
});