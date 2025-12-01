// Dynamic Dashboard Data Management
class DashboardData {
  constructor() {
    this.apiBaseUrl = this.getApiBaseUrl();
    this.refreshInterval = 30000; // 30 seconds
    this.intervalId = null;
    this.isAuthenticated = false;
  }

  getApiBaseUrl() {
    const hostname = window.location.hostname;
    const protocol = window.location.protocol;
    
    if (hostname === "localhost" || hostname === "127.0.0.1") {
      return "http://localhost:3000/api";
    }
    
    return `${protocol}//${hostname}/api`;
  }

  getAdminToken() {
    return localStorage.getItem('adminToken');
  }

  async apiCall(endpoint, options = {}) {
    const token = this.getAdminToken();
    
    if (!token) {
      throw new Error('No admin token available');
    }

    const response = await fetch(`${this.apiBaseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...options.headers
      }
    });

    if (response.status === 401) {
      this.isAuthenticated = false;
      window.location.href = 'adminlogin.html';
      return;
    }

    return response;
  }

  async loadDashboardStats() {
    try {
      const response = await this.apiCall('/admin/dashboard/stats');
      
      if (response && response.ok) {
        const data = await response.json();
        
        if (data.success) {
          this.updateStatsUI(data.stats);
          return data.stats;
        }
      }
    } catch (error) {
      console.error('Failed to load dashboard stats:', error);
      this.showError('Failed to load dashboard statistics');
    }
  }

  async loadUserStats() {
    try {
      const response = await this.apiCall('/admin/users/stats');
      
      if (response && response.ok) {
        const data = await response.json();
        
        if (data.success) {
          this.updateUserStatsUI(data.stats);
          
          // Also update the main dashboard stats with new customers
          this.updateMainDashboardCustomers(data.stats);
          return data.stats;
        }
      }
    } catch (error) {
      console.error('Failed to load user stats:', error);
      // Show error in UI
      this.showError('Failed to load customer statistics');
    }
  }

  updateMainDashboardCustomers(stats) {
    // Update the main dashboard "New Customers" stat card
    const newCustomersCard = document.querySelector('.stat-card:nth-child(3)');
    if (newCustomersCard) {
      const valueElement = newCustomersCard.querySelector('.stat-value');
      const changeElement = newCustomersCard.querySelector('.stat-change');
      
      if (valueElement) {
        valueElement.textContent = stats.newCustomers ? stats.newCustomers.toLocaleString() : '0';
      }
      
      if (changeElement && stats.change !== undefined) {
        const isPositive = stats.change >= 0;
        changeElement.className = `stat-change ${isPositive ? 'positive' : 'negative'}`;
        changeElement.innerHTML = `
          <i class="fas fa-${isPositive ? 'arrow-up' : 'arrow-down'}"></i> 
          ${Math.abs(stats.change)}% from last period
        `;
      }
    }
  }

  async loadAdminStats() {
    try {
      const response = await this.apiCall('/admin/admins/stats');
      
      if (response && response.ok) {
        const data = await response.json();
        
        if (data.success) {
          this.updateAdminStatsUI(data.stats);
          return data.stats;
        }
      }
    } catch (error) {
      console.error('Failed to load admin stats:', error);
    }
  }

  updateStatsUI(stats) {
    // Update Total Revenue
    const revenueElement = document.querySelector('.stat-card:nth-child(1) .stat-value');
    if (revenueElement) {
      revenueElement.textContent = `UGX ${stats.totalRevenue.toLocaleString()}`;
    }

    // Update Total Orders
    const ordersElement = document.querySelector('.stat-card:nth-child(2) .stat-value');
    if (ordersElement) {
      ordersElement.textContent = stats.totalOrders.toLocaleString();
    }

    // Update New Customers
    const customersElement = document.querySelector('.stat-card:nth-child(3) .stat-value');
    if (customersElement) {
      customersElement.textContent = stats.newCustomers.toLocaleString();
    }

    // Update Products Sold
    const productsElement = document.querySelector('.stat-card:nth-child(4) .stat-value');
    if (productsElement) {
      productsElement.textContent = stats.productsSold.toLocaleString();
    }

    // Update change indicators
    this.updateChangeIndicators(stats);
  }

  updateUserStatsUI(stats) {
    // Update New Customers (3rd stat card)
    const customersElement = document.querySelector('.stat-card:nth-child(3) .stat-value');
    if (customersElement) {
      customersElement.textContent = stats.newCustomers ? stats.newCustomers.toLocaleString() : stats.totalUsers.toLocaleString();
    }

    const changeElement = document.querySelector('.stat-card:nth-child(3) .stat-change');
    if (changeElement && stats.change !== undefined) {
      const isPositive = stats.change >= 0;
      changeElement.className = `stat-change ${isPositive ? 'positive' : 'negative'}`;
      changeElement.innerHTML = `
        <i class="fas fa-${isPositive ? 'arrow-up' : 'arrow-down'}"></i> 
        ${Math.abs(stats.change)}% from last period
      `;
    }

    // Update recent activity with new customer registrations
    this.updateRecentActivity(stats);
  }

  updateRecentActivity(stats) {
    const activityList = document.querySelector('.activity-list');
    if (activityList && stats.newToday > 0) {
      const newCustomerActivity = `
        <li class="activity-item">
          <div class="activity-icon success">
            <i class="fas fa-user-plus"></i>
          </div>
          <div class="activity-content">
            <div class="activity-text">${stats.newToday} new customer${stats.newToday > 1 ? 's' : ''} registered today</div>
            <div class="activity-time">Today</div>
          </div>
        </li>
      `;
      
      // Replace the "0 Activity" placeholder or add to existing activities
      if (activityList.innerHTML.includes('0 Activity')) {
        activityList.innerHTML = newCustomerActivity;
      } else {
        activityList.insertAdjacentHTML('afterbegin', newCustomerActivity);
      }
    }
  }

  updateAdminStatsUI(stats) {
    // Update admin management section if visible
    const adminSection = document.getElementById('admin');
    if (adminSection && adminSection.classList.contains('active')) {
      this.updateAdminCounts(stats);
    }
  }

  updateAdminCounts(stats) {
    // Update active admins count
    const activeAdminsElement = document.querySelector('#active-admins-count');
    if (activeAdminsElement) {
      activeAdminsElement.textContent = stats.activeAdmins || 0;
    }

    // Update suspended admins count
    const suspendedAdminsElement = document.querySelector('#suspended-admins-count');
    if (suspendedAdminsElement) {
      suspendedAdminsElement.textContent = stats.suspendedAdmins || 0;
    }

    // Update total admins count
    const totalAdminsElement = document.querySelector('#total-admins-count');
    if (totalAdminsElement) {
      totalAdminsElement.textContent = stats.totalAdmins || 0;
    }
  }

  updateChangeIndicators(stats) {
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach((card, index) => {
      const changeElement = card.querySelector('.stat-change');
      if (changeElement && stats.changes && stats.changes[index] !== undefined) {
        const change = stats.changes[index];
        const isPositive = change >= 0;
        
        changeElement.className = `stat-change ${isPositive ? 'positive' : 'negative'}`;
        changeElement.innerHTML = `
          <i class="fas fa-${isPositive ? 'arrow-up' : 'arrow-down'}"></i> 
          ${Math.abs(change)}% from last period
        `;
      }
    });
  }

  showError(message) {
    // Create or update error notification
    let errorDiv = document.getElementById('dashboard-error');
    if (!errorDiv) {
      errorDiv = document.createElement('div');
      errorDiv.id = 'dashboard-error';
      errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #ff4444;
        color: white;
        padding: 15px;
        border-radius: 5px;
        z-index: 1000;
        max-width: 300px;
      `;
      document.body.appendChild(errorDiv);
    }
    
    errorDiv.textContent = message;
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
      if (errorDiv.parentNode) {
        errorDiv.parentNode.removeChild(errorDiv);
      }
    }, 5000);
  }

  startRealTimeUpdates() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }

    this.intervalId = setInterval(() => {
      this.loadDashboardStats();
      this.loadUserStats();
      this.loadAdminStats();
    }, this.refreshInterval);
  }

  stopRealTimeUpdates() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  async initialize() {
    const token = this.getAdminToken();
    if (!token) {
      // For testing, allow access without token
      console.warn('No admin token found, using test mode');
    }

    this.isAuthenticated = true;
    
    // Load initial data
    await this.loadDashboardStats();
    await this.loadUserStats();
    await this.loadAdminStats();
    
    // Start real-time updates
    this.startRealTimeUpdates();
    
    // Show success message
    console.log('Dashboard initialized with real-time customer data');
  }
}

// Initialize dashboard data management
window.dashboardData = new DashboardData();

// Auto-initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Small delay to ensure other scripts are loaded
  setTimeout(() => {
    window.dashboardData.initialize();
  }, 1000);
});

// Stop updates when page is hidden
document.addEventListener('visibilitychange', function() {
  if (document.hidden) {
    window.dashboardData.stopRealTimeUpdates();
  } else {
    window.dashboardData.startRealTimeUpdates();
  }
});