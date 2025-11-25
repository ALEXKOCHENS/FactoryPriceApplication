import apiClient from './api-client.js';

class AuthService {
  // Check if user is authenticated
  isAuthenticated() {
    return !!apiClient.token;
  }

  // Check if user has specific role
  hasRole(role) {
    const user = this.getCurrentUser();
    return user?.role === role || user?.isSuperAdmin;
  }

  // Get current user from localStorage
  getCurrentUser() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // Set current user in localStorage
  setCurrentUser(user) {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }

  // Handle successful login
  handleLoginSuccess(response) {
    const { token, user } = response.data;
    
    if (token) {
      apiClient.setToken(token);
    }
    
    if (user) {
      this.setCurrentUser(user);
    }
    
    return user;
  }

  // Handle logout
  async logout() {
    try {
      await apiClient.logout();
    } finally {
      this.setCurrentUser(null);
      window.location.href = '/admin/login';
    }
  }

  // Check if user is logged in and redirect if not
  requireAuth(requiredRole) {
    return (to, from, next) => {
      if (!this.isAuthenticated()) {
        return next({
          path: '/admin/login',
          query: { redirect: to.fullPath }
        });
      }

      if (requiredRole && !this.hasRole(requiredRole)) {
        return next({ path: '/admin/unauthorized' });
      }

      return next();
    };
  }
}

// Create and export a singleton instance
const authService = new AuthService();

export default authService;
