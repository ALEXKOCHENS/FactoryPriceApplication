class ApiService {
  constructor() {
    this.baseUrl = '/api'; // Base URL for all API endpoints
  }

  // Helper method to make API requests
  async request(method, endpoint, data = null) {
    const url = `${this.baseUrl}${endpoint}`;
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      method,
      headers,
      credentials: 'include', // Important for cookies
    };

    if (data) {
      config.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, config);
      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || 'Something went wrong');
      }

      return responseData;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Helper methods for different HTTP methods
  get(endpoint) {
    return this.request('GET', endpoint);
  }

  post(endpoint, data) {
    return this.request('POST', endpoint, data);
  }

  put(endpoint, data) {
    return this.request('PUT', endpoint, data);
  }

  delete(endpoint) {
    return this.request('DELETE', endpoint);
  }

  patch(endpoint, data) {
    return this.request('PATCH', endpoint, data);
  }
  constructor() {
    this.baseUrl = '/api'; // Base URL for all API endpoints
  }

  // Helper method to make API requests
  async request(method, endpoint, data = null) {
    const url = `${this.baseUrl}${endpoint}`;
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config = {
      method,
      headers,
      credentials: 'include', // Important for cookies
    };

    if (data) {
      config.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url, config);
      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.message || 'Something went wrong');
      }

      return responseData;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Helper methods for different HTTP methods
  get(endpoint) {
    return this.request('GET', endpoint);
  }

  post(endpoint, data) {
    return this.request('POST', endpoint, data);
  }

  put(endpoint, data) {
    return this.request('PUT', endpoint, data);
  }

  delete(endpoint) {
    return this.request('DELETE', endpoint);
  }

  patch(endpoint, data) {
    return this.request('PATCH', endpoint, data);
  }
  // Admin Authentication Methods
  async loginAdmin(email, password) {
    try {
      const response = await this.post('/admin/login', { email, password });
      if (response.token) {
        localStorage.setItem('token', response.token);
        if (response.refreshToken) {
          localStorage.setItem('refreshToken', response.refreshToken);
        }
      }
      return response;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  async registerAdmin(adminData) {
    try {
      const response = await this.post('/admin/register', adminData);
      return response;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  }

  async getProfile() {
    try {
      return await this.get('/admin/me');
    } catch (error) {
      console.error('Failed to fetch profile:', error);
      throw error;
    }
  }

  async updateProfile(profileData) {
    try {
      return await this.patch('/admin/me', profileData);
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    }
  }

  async changePassword(currentPassword, newPassword) {
    try {
      return await this.post('/admin/change-password', {
        currentPassword,
        newPassword
      });
    } catch (error) {
      console.error('Failed to change password:', error);
      throw error;
    }
  }

  async logout() {
    try {
      await this.post('/admin/logout');
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      return { success: true };
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    }
  }

  async refreshToken() {
    try {
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
      const response = await this.post('/admin/refresh-token', { refreshToken });
      if (response.token) {
        localStorage.setItem('token', response.token);
      }
      return response;
    } catch (error) {
      console.error('Token refresh failed:', error);
      throw error;
    }
  }

  async registerAdmin(adminData) {
    try {
      const response = await this.post('/admin/register', adminData);
      return response;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  }

  async getAdminProfile() {
    try {
      const response = await this.get('/admin/me');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch admin profile:', error);
      throw error;
    }
  }

  async updateAdminProfile(profileData) {
    try {
      const response = await this.patch('/admin/me', profileData);
      return response.data;
    } catch (error) {
      console.error('Failed to update profile:', error);
      throw error;
    }
  }

  async changeAdminPassword(currentPassword, newPassword) {
    try {
      const response = await this.post('/admin/change-password', {
        currentPassword,
        newPassword
      });
      return response;
    } catch (error) {
      console.error('Failed to change password:', error);
      throw error;
    }
  }

  async logoutAdmin() {
    try {
      await this.post('/admin/logout');
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
    } catch (error) {
      console.error('Logout failed:', error);
      throw error;
    }
  }
  constructor() {
    this.baseUrl = '/api/v1';
    this.refreshingToken = null;
  }

  async request(endpoint, options = {}) {
    // Add CSRF token to all requests
    const csrfToken = this.getCsrfToken();
    if (csrfToken) {
      options.headers = {
        ...options.headers,
        'X-CSRF-Token': csrfToken
      };
    }
    const url = `${this.baseUrl}${endpoint}`;
    
    // Set default headers
    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers
    };

    // Add authorization header if token exists
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
        credentials: 'include' // Important for cookies
      });

      // Handle 401 Unauthorized (token expired)
      if (response.status === 401 && !endpoint.includes('refresh-token')) {
        try {
          const newToken = await this.refreshToken();
          if (newToken) {
            // Update the token in localStorage
            localStorage.setItem('token', newToken);
            
            // Update the authorization header
            headers['Authorization'] = `Bearer ${newToken}`;
            
            // Retry the original request with the new token
            const retryResponse = await fetch(url, {
              ...options,
              headers,
              credentials: 'include'
            });
            return this.handleResponse(retryResponse);
          }
        } catch (refreshError) {
          // If refresh fails, redirect to login
          this.handleUnauthenticated();
          throw new Error('Session expired. Please log in again.');
        }
      }

      return this.handleResponse(response);
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async handleResponse(response) {
    const data = await response.json();
    
    if (!response.ok) {
      const error = new Error(data.message || 'Something went wrong');
      error.status = response.status;
      throw error;
    }
    
    return data;
  }

  getCsrfToken() {
    // Get CSRF token from meta tag
    const meta = document.querySelector('meta[name="csrf-token"]');
    return meta ? meta.getAttribute('content') : '';
  }

  async refreshToken() {
    // Prevent multiple simultaneous refresh attempts
    if (this.refreshingToken) {
      return this.refreshingToken;
    }

    try {
      this.refreshingToken = fetch(`${this.baseUrl}/auth/refresh-token`, {
        method: 'POST',
        credentials: 'include'
      })
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to refresh token');
        }
        return response.json();
      })
      .then(data => data.token);

      const newToken = await this.refreshingToken;
      return newToken;
    } catch (error) {
      console.error('Token refresh failed:', error);
      this.handleUnauthenticated();
      return null;
    } finally {
      this.refreshingToken = null;
    }
  }

  handleUnauthenticated() {
    // Clear auth state
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('adminRole');
    localStorage.removeItem('token');
    
    // Redirect to login page if not already there
    if (!window.location.pathname.includes('adminlogin.html')) {
      window.location.href = '/adminlogin.html';
    }
  }
}

// Create and export a singleton instance
const apiService = new ApiService();

// Make the API service available globally
window.api = apiService;

// Helper functions for common HTTP methods
const apiClient = {
  get: (endpoint, options = {}) => apiService.request(endpoint, { ...options, method: 'GET' }),
  post: (endpoint, data, options = {}) => 
    apiService.request(endpoint, { 
      ...options, 
      method: 'POST', 
      body: JSON.stringify(data) 
    }),
  put: (endpoint, data, options = {}) => 
    apiService.request(endpoint, { 
      ...options, 
      method: 'PUT', 
      body: JSON.stringify(data) 
    }),
  delete: (endpoint, options = {}) => 
    apiService.request(endpoint, { ...options, method: 'DELETE' })
};
// Make the API client available globally
window.apiClient = apiClient;
