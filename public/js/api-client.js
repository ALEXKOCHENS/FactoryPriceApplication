// API Base URL
const API_BASE_URL = '/api/v1';

class ApiClient {
  constructor() {
    this.token = localStorage.getItem('token');
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  // Get auth headers
  getAuthHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  // Handle API response
  async handleResponse(response) {
    const data = await response.json();
    
    if (!response.ok) {
      const error = new Error(data.message || 'Something went wrong');
      error.response = data;
      throw error;
    }
    
    return data;
  }

  // Login admin
  async loginAdmin(email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ email, password }),
      credentials: 'include' // Important for cookies
    });
    
    const data = await this.handleResponse(response);
    
    // Store the access token
    if (data.data?.token) {
      this.setToken(data.data.token);
    }
    
    return data;
  }

  // Register new admin (super admin only)
  async registerAdmin(adminData) {
    const response = await fetch(`${API_BASE_URL}/admin/register`, {
      method: 'POST',
      headers: this.getAuthHeaders(),
      body: JSON.stringify(adminData)
    });
    
    return this.handleResponse(response);
  }

  // Get current user
  async getCurrentUser() {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: this.getAuthHeaders()
    });
    
    return this.handleResponse(response);
  }

  // Logout
  async logout() {
    try {
      await fetch(`${API_BASE_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
        headers: this.getAuthHeaders()
      });
    } finally {
      // Clear tokens and redirect to login
      this.setToken(null);
      window.location.href = '/admin/login';
    }
  }

  // Refresh token
  async refreshToken() {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/refresh-token`, {
        method: 'POST',
        credentials: 'include' // Important for sending refresh token cookie
      });
      
      const data = await this.handleResponse(response);
      
      if (data.data?.token) {
        this.setToken(data.data.token);
        return data.data.token;
      }
      
      return null;
    } catch (error) {
      console.error('Failed to refresh token:', error);
      this.logout();
      return null;
    }
  }
}

// Create and export a singleton instance
const apiClient = new ApiClient();

export default apiClient;
