// Admin List Management
class AdminList {
  constructor() {
    this.admins = [];
    this.refreshInterval = null;
    this.init();
  }

  init() {
    this.loadAdmins();
    this.startAutoRefresh();
  }

  async loadAdmins() {
    try {
      const response = await fetch('/api/v1/admin/invites/list', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        this.admins = data.admins || [];
        this.updateAdminTable();
      } else {
        console.error('Failed to load admins:', response.status);
      }
    } catch (error) {
      console.error('Failed to load admins:', error);
    }
  }

  updateAdminTable() {
    const tableBody = document.querySelector('#all-admins tbody');
    if (!tableBody) return;

    tableBody.innerHTML = '';

    this.admins.forEach(admin => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>#AD-${admin.id}</td>
        <td>${admin.fullName}</td>
        <td>${admin.email}</td>
        <td>${this.formatRole(admin.role)}</td>
        <td><span class="status-badge ${this.getStatusClass(admin.status)}">${this.formatStatus(admin.status)}</span></td>
        <td>${admin.lastLogin || 'Never'}</td>
        <td>
          <div class="action-buttons">
            <button class="action-btn btn-primary" onclick="editAdmin('${admin.id}')"><i class="fas fa-edit"></i></button>
            <button class="action-btn btn-warning" onclick="suspendAdmin('${admin.id}')"><i class="fas fa-pause"></i></button>
          </div>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  formatRole(role) {
    const roleMap = {
      'finance_admin': 'Finance Admin',
      'product_admin': 'Product Admin',
      'support_admin': 'Support Admin',
      'super_admin': 'Super Admin'
    };
    return roleMap[role] || role;
  }

  formatStatus(status) {
    const statusMap = {
      'pending_verification': 'Pending Verification',
      'email_verified': 'Email Verified',
      'password_set': 'Password Set',
      'active': 'Active',
      'suspended': 'Suspended'
    };
    return statusMap[status] || status;
  }

  getStatusClass(status) {
    const classMap = {
      'pending_verification': 'status-pending',
      'email_verified': 'status-info',
      'password_set': 'status-warning',
      'active': 'status-active',
      'suspended': 'status-suspended'
    };
    return classMap[status] || 'status-pending';
  }

  startAutoRefresh() {
    this.refreshInterval = setInterval(() => {
      this.loadAdmins();
    }, 30000); // Refresh every 30 seconds
  }

  stopAutoRefresh() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = null;
    }
  }

  refreshList() {
    this.loadAdmins();
  }
}

// Initialize admin list when page loads
document.addEventListener('DOMContentLoaded', function() {
  window.adminList = new AdminList();
});

// Admin management functions
function editAdmin(adminId) {
  alert(`Editing admin: ${adminId}`);
}

function suspendAdmin(adminId) {
  if (confirm(`Are you sure you want to suspend admin ${adminId}?`)) {
    alert(`Admin ${adminId} has been suspended`);
  }
}