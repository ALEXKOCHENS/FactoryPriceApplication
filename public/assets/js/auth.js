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

// Secure logout function
async function logout() {
    try {
        const token = localStorage.getItem('accessToken');
        if (token) {
            await fetch(`${API_BASE_URL}/auth/logout`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                credentials: 'include'
            });
        }
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        // Clear all authentication data
        clearAuthData();
        
        // Clear any cached user data
        sessionStorage.clear();
        
        // Redirect to home page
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

// Enhanced user interface update with security checks
function updateUserInterface() {
    if (!isAuthenticated()) {
        // Clear any displayed user data for security
        clearUserInterface();
        return;
    }
    
    const user = getCurrentUser();
    if (!user) {
        clearUserInterface();
        return;
    }
    
    // Validate user data before displaying
    if (!user.email || !user.name) {
        console.warn('Invalid user data detected');
        clearAuthData();
        return;
    }
    
    // Update user name displays
    const nameElements = [
        'mobile-user-name',
        'desktop-user-name',
        'userName'
    ];
    
    nameElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = sanitizeText(user.name) || 'Not set';
        }
    });
    
    // Update email displays
    const emailElements = [
        'mobile-user-email', 
        'desktop-user-email',
        'mobileUserEmail',
        'desktopUserEmail'
    ];
    
    emailElements.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = sanitizeText(user.email) || 'Not set';
        }
    });
}

// Clear user interface for security
function clearUserInterface() {
    const elementsTolear = [
        'userName', 'mobileUserName', 'desktopUserName',
        'mobileUserEmail', 'desktopUserEmail',
        'walletBalance', 'mobileWalletBalance', 'desktopWalletBalance',
        'orderCount', 'pointsCount'
    ];
    
    elementsTolear.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = 'Not available';
        }
    });
    
    // Reset badge
    const badge = document.querySelector('.badge');
    if (badge) {
        badge.textContent = 'Guest';
        badge.style.backgroundColor = '#6b7280';
    }
}

// Sanitize text to prevent XSS
function sanitizeText(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Enhanced authentication initialization with security checks
document.addEventListener('DOMContentLoaded', function() {
    // Check for token expiration
    checkTokenExpiration();
    
    const isAccountPage = window.location.pathname.includes('useracc.html');
    const userIsAuthenticated = requireAuth({ redirectToLogin: false });
    
    if (isAccountPage && !userIsAuthenticated) {
        // Clear any existing user data and show guest interface
        clearUserInterface();
        return;
    }
    
    // Update interface for authenticated users
    updateUserInterface();
    
    // Set up periodic token validation
    setInterval(checkTokenExpiration, 60000); // Check every minute
});

// Check token expiration and refresh if needed
function checkTokenExpiration() {
    const token = localStorage.getItem('accessToken');
    if (!token) return;
    
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const currentTime = Date.now() / 1000;
        
        // If token expires in less than 5 minutes, try to refresh
        if (payload.exp - currentTime < 300) {
            refreshTokenIfNeeded();
        }
    } catch (error) {
        console.error('Invalid token format');
        clearAuthData();
    }
}

// Refresh token if needed
async function refreshTokenIfNeeded() {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
        clearAuthData();
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ refreshToken })
        });
        
        if (response.ok) {
            const data = await response.json();
            if (data.success) {
                localStorage.setItem('accessToken', data.accessToken);
                if (data.refreshToken) {
                    localStorage.setItem('refreshToken', data.refreshToken);
                }
            }
        } else {
            clearAuthData();
        }
    } catch (error) {
        console.error('Token refresh failed:', error);
        clearAuthData();
    }
}