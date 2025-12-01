// Admin Management Module
class AdminManagement {
  constructor() {
    this.baseURL = '/api/v1/admin/management';
    this.token = localStorage.getItem('adminToken');
    this.init();
  }

  init() {
    this.bindEvents();
    this.loadCurrentAdmin();
    this.loadAllAdmins();
  }

  bindEvents() {
    // Tab switching
    const adminTabs = document.querySelectorAll('#admin .tab');
    adminTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-tab');
        this.switchTab(tabId);
      });
    });
  }

  async switchTab(tabId) {
    try {
      switch(tabId) {
        case 'all-admins':
          await this.loadAllAdmins();
          break;
        case 'active-admins':
          await this.loadActiveAdmins();
          break;
        case 'suspended-admins':
          await this.loadSuspendedAdmins();
          break;
      }
    } catch (error) {
      console.error('Error switching tab:', error);
    }
  }

  async loadCurrentAdmin() {
    try {
      const response = await fetch(`${this.baseURL}/me`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });
      
      const data = await response.json();
      if (data.status === 'success') {
        this.updateHeaderInfo(data.data);
      }
    } catch (error) {
      console.error('Error loading current admin:', error);
      // If token is invalid, redirect to login
      if (error.status === 401) {
        localStorage.removeItem('adminToken');
        window.location.href = '/admin/adminlogin.html';
      }
    }
  }

  updateHeaderInfo(admin) {
    const userNameElement = document.querySelector('.user-menu span');
    if (userNameElement) {
      userNameElement.textContent = `${admin.first_name} ${admin.last_name}`;
    }
  }

  async loadAllAdmins() {
    try {
      const response = await fetch(`${this.baseURL}`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });
      
      const data = await response.json();
      if (data.status === 'success') {
        this.renderAdmins(data.data, 'all-admins');
      }
    } catch (error) {
      console.error('Error loading all admins:', error);
    }
  }

  async loadActiveAdmins() {
    try {
      const response = await fetch(`${this.baseURL}/active`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });
      
      const data = await response.json();
      if (data.status === 'success') {
        this.renderAdmins(data.data, 'active-admins');
      }
    } catch (error) {
      console.error('Error loading active admins:', error);
    }
  }

  async loadSuspendedAdmins() {
    try {
      const response = await fetch(`${this.baseURL}/suspended`, {
        headers: {
          'Authorization': `Bearer ${this.token}`
        }
      });
      
      const data = await response.json();
      if (data.status === 'success') {
        this.renderAdmins(data.data, 'suspended-admins');
      }
    } catch (error) {
      console.error('Error loading suspended admins:', error);
    }
  }

  renderAdmins(admins, containerId) {
    const container = document.getElementById(containerId);
    const tbody = container.querySelector('tbody');
    
    if (!tbody) return;

    tbody.innerHTML = '';

    if (admins.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 20px;">
            No admins found
          </td>
        </tr>
      `;
      return;
    }

    admins.forEach(admin => {
      const row = this.createAdminRow(admin, containerId);
      tbody.appendChild(row);
    });
  }

  createAdminRow(admin, containerId) {
    const row = document.createElement('tr');
    
    const statusBadge = this.getStatusBadge(admin.status);
    const lastLogin = admin.last_login ? new Date(admin.last_login).toLocaleString() : 'Never';
    const createdAt = new Date(admin.created_at).toLocaleDateString();
    const adminId = admin.admin_id || admin.id;
    
    row.innerHTML = `
      <td>#${adminId.toString().substring(0, 8)}</td>
      <td>${admin.first_name || ''} ${admin.last_name || ''}</td>
      <td>${admin.email}</td>
      <td>${this.formatRole(admin.role)}</td>
      <td>${statusBadge}</td>
      <td>${lastLogin}</td>
      <td>
        <div class="action-buttons">
          ${this.getActionButtons(admin, containerId)}
        </div>
      </td>
    `;

    return row;
  }

  getStatusBadge(status) {
    const statusClasses = {
      'active': 'status-active',
      'pending': 'status-pending', 
      'suspended': 'status-suspended',
      'deleted': 'status-rejected'
    };

    const statusClass = statusClasses[status] || 'status-pending';
    return `<span class="status-badge ${statusClass}">${status.charAt(0).toUpperCase() + status.slice(1)}</span>`;
  }

  formatRole(role) {
    return role.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  getActionButtons(admin, containerId) {
    const buttons = [];
    const adminId = admin.admin_id || admin.id;
    
    // Edit button (always available)
    buttons.push(`<button class="action-btn btn-primary" onclick="adminManagement.editAdmin('${adminId}')"><i class="fas fa-edit"></i></button>`);
    
    if (admin.status === 'active') {
      buttons.push(`<button class="action-btn btn-warning" onclick="adminManagement.suspendAdmin('${adminId}')"><i class="fas fa-pause"></i></button>`);
    } else if (admin.status === 'suspended') {
      buttons.push(`<button class="action-btn btn-success" onclick="adminManagement.activateAdmin('${adminId}')"><i class="fas fa-play"></i></button>`);
    }
    
    // Don't show delete for super admin
    if (admin.role !== 'SUPER_ADMIN') {
      buttons.push(`<button class="action-btn btn-danger" onclick="adminManagement.deleteAdmin('${adminId}')"><i class="fas fa-trash"></i></button>`);
    }
    
    return buttons.join('');
  }

  async updateAdminStatus(adminId, status) {
    try {
      const response = await fetch(`${this.baseURL}/${adminId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.token}`
        },
        body: JSON.stringify({ status })
      });

      const data = await response.json();
      if (data.status === 'success') {
        // Refresh current tab
        const activeTab = document.querySelector('#admin .tab.active');
        if (activeTab) {
          this.switchTab(activeTab.getAttribute('data-tab'));
        }
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating admin status:', error);
      return false;
    }
  }

  async suspendAdmin(adminId) {
    if (confirm('Are you sure you want to suspend this admin?')) {
      const success = await this.updateAdminStatus(adminId, 'suspended');
      if (success) {
        alert('Admin suspended successfully');
      } else {
        alert('Failed to suspend admin');
      }
    }
  }

  async activateAdmin(adminId) {
    if (confirm('Are you sure you want to activate this admin?')) {
      const success = await this.updateAdminStatus(adminId, 'active');
      if (success) {
        alert('Admin activated successfully');
      } else {
        alert('Failed to activate admin');
      }
    }
  }

  async deleteAdmin(adminId) {
    if (confirm('Are you sure you want to delete this admin? This action cannot be undone.')) {
      const success = await this.updateAdminStatus(adminId, 'deleted');
      if (success) {
        alert('Admin deleted successfully');
      } else {
        alert('Failed to delete admin');
      }
    }
  }

  editAdmin(adminId) {
    alert(`Edit admin functionality will be implemented for admin: ${adminId}`);
    // TODO: Implement edit admin modal
  }

  refreshList() {
    const activeTab = document.querySelector('#admin .tab.active');
    if (activeTab) {
      this.switchTab(activeTab.getAttribute('data-tab'));
    }
  }
}

// Initialize admin management when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  window.adminManagement = new AdminManagement();
});