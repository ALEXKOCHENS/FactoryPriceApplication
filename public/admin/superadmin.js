// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  if (document.body.classList.contains("light-theme")) {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
  }

  // Update charts with new theme
  updateChartColors();
});

// Mobile Menu Toggle
const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");

menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("active");
});

// Navigation
const navLinks = document.querySelectorAll(".nav-link");
const contentSections = document.querySelectorAll(".content-section");

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    // Remove active class from all links and sections
    navLinks.forEach((l) => l.classList.remove("active"));
    contentSections.forEach((s) => s.classList.remove("active"));

    // Add active class to clicked link
    link.classList.add("active");

    // Show corresponding section
    const sectionId = link.getAttribute("data-section");
    document.getElementById(sectionId).classList.add("active");
  });
});

// Tabs
const tabs = document.querySelectorAll(".tab");
const tabContents = document.querySelectorAll(".tab-content");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const tabId = tab.getAttribute("data-tab");

    // Remove active class from all tabs and contents
    tabs.forEach((t) => t.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    // Add active class to clicked tab and corresponding content
    tab.classList.add("active");
    document.getElementById(tabId).classList.add("active");
  });
});

// Modal
const addSellerBtn = document.getElementById("add-seller-btn");
const addSellerModal = document.getElementById("add-seller-modal");
const closeSellerModal = document.getElementById("close-seller-modal");
const cancelSellerBtn = document.getElementById("cancel-seller-btn");

// Create Admin Modal
const addAdminBtn = document.getElementById("add-admin-btn");
const createAdminModal = document.getElementById("create-admin-modal");
const closeAdminModal = document.getElementById("close-admin-modal");
const cancelAdminCreation = document.getElementById("cancel-admin-creation");
const createAdminForm = document.getElementById("create-admin-form");
const autoGeneratePassword = document.getElementById("auto-generate-password");
const generatedPasswordDisplay = document.getElementById("generated-password-display");
const adminSuccessMessage = document.getElementById("admin-success-message");

addSellerBtn.addEventListener("click", () => {
  addSellerModal.classList.add("active");
});

// Create Admin Modal Events
addAdminBtn.addEventListener("click", () => {
  createAdminModal.classList.add("active");
  generateSecurePassword();
});

closeAdminModal.addEventListener("click", () => {
  createAdminModal.classList.remove("active");
  resetAdminForm();
});

cancelAdminCreation.addEventListener("click", () => {
  createAdminModal.classList.remove("active");
  resetAdminForm();
});

closeSellerModal.addEventListener("click", () => {
  addSellerModal.classList.remove("active");
});

cancelSellerBtn.addEventListener("click", () => {
  addSellerModal.classList.remove("active");
});

// Document Viewer Modal
const documentViewerModal = document.getElementById("document-viewer-modal");
const closeDocumentModal = document.getElementById("close-document-modal");
const closeDocumentBtn = document.getElementById("close-document-btn");

function viewSellerDocuments(sellerId) {
  documentViewerModal.classList.add("active");
}

closeDocumentModal.addEventListener("click", () => {
  documentViewerModal.classList.remove("active");
});

closeDocumentBtn.addEventListener("click", () => {
  documentViewerModal.classList.remove("active");
});

// Confirmation Modal
const confirmationModal = document.getElementById("confirmation-modal");
const confirmActionBtn = document.getElementById("confirm-action-btn");
const cancelActionBtn = document.getElementById("cancel-action-btn");
const confirmationTitle = document.getElementById("confirmation-title");
const confirmationText = document.getElementById("confirmation-text");

let currentAction = null;
let currentSellerId = null;

function showConfirmation(title, text, action, sellerId) {
  confirmationTitle.textContent = title;
  confirmationText.textContent = text;
  currentAction = action;
  currentSellerId = sellerId;
  confirmationModal.classList.add("active");
}

confirmActionBtn.addEventListener("click", () => {
  if (currentAction && currentSellerId) {
    currentAction(currentSellerId);
  }
  confirmationModal.classList.remove("active");
});

cancelActionBtn.addEventListener("click", () => {
  confirmationModal.classList.remove("active");
});

// Seller Management Functions
function editSeller(sellerId) {
  alert(`Editing seller: ${sellerId}`);
  // In a real application, this would open an edit form with seller details
}

function suspendSeller(sellerId) {
  showConfirmation(
    "Suspend Seller",
    `Are you sure you want to suspend seller ${sellerId}?`,
    performSuspendSeller,
    sellerId
  );
}

function performSuspendSeller(sellerId) {
  // In a real application, this would make an API call to suspend the seller
  alert(`Seller ${sellerId} has been suspended`);
  // Update UI to reflect the change
  updateSellerStatus(sellerId, "suspended");
}

function deleteSeller(sellerId) {
  showConfirmation(
    "Delete Seller",
    `Are you sure you want to delete seller ${sellerId}? This action cannot be undone.`,
    performDeleteSeller,
    sellerId
  );
}

function performDeleteSeller(sellerId) {
  // In a real application, this would make an API call to delete the seller
  alert(`Seller ${sellerId} has been deleted`);
  // Update UI to reflect the change
  updateSellerStatus(sellerId, "deleted");
}

function approveSeller(sellerId) {
  showConfirmation(
    "Approve Seller",
    `Are you sure you want to approve seller ${sellerId}?`,
    performApproveSeller,
    sellerId
  );
}

function performApproveSeller(sellerId) {
  // In a real application, this would make an API call to approve the seller
  alert(`Seller ${sellerId} has been approved`);
  // Update UI to reflect the change
  updateSellerStatus(sellerId, "approved");
}

function rejectSeller(sellerId) {
  showConfirmation(
    "Reject Seller",
    `Are you sure you want to reject seller ${sellerId}?`,
    performRejectSeller,
    sellerId
  );
}

function performRejectSeller(sellerId) {
  // In a real application, this would make an API call to reject the seller
  alert(`Seller ${sellerId} has been rejected`);
  // Update UI to reflect the change
  updateSellerStatus(sellerId, "rejected");
}

function reactivateSeller(sellerId) {
  showConfirmation(
    "Reactivate Seller",
    `Are you sure you want to reactivate seller ${sellerId}?`,
    performReactivateSeller,
    sellerId
  );
}

function performReactivateSeller(sellerId) {
  // In a real application, this would make an API call to reactivate the seller
  alert(`Seller ${sellerId} has been reactivated`);
  // Update UI to reflect the change
  updateSellerStatus(sellerId, "active");
}

function restoreSeller(sellerId) {
  showConfirmation(
    "Restore Seller",
    `Are you sure you want to restore seller ${sellerId}?`,
    performRestoreSeller,
    sellerId
  );
}

function performRestoreSeller(sellerId) {
  // In a real application, this would make an API call to restore the seller
  alert(`Seller ${sellerId} has been restored`);
  // Update UI to reflect the change
  updateSellerStatus(sellerId, "active");
}

function updateSellerStatus(sellerId, status) {
  // This is a simplified implementation
  // In a real application, this would update the database and refresh the UI
  console.log(`Updated seller ${sellerId} to status: ${status}`);
}

// Form Submission
const addSellerForm = document.getElementById("add-seller-form");

addSellerForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // In a real application, you would send this data to the server
  alert("Seller added successfully!");
  addSellerModal.classList.remove("active");
  addSellerForm.reset();
});

// Create Admin Form Submission
createAdminForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  
  if (validateAdminForm()) {
    const formData = getAdminFormData();
    
    try {
      const submitBtn = document.getElementById("create-admin-submit");
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating...';
      submitBtn.disabled = true;
      
      await createAdminAccount(formData);
      
      createAdminForm.style.display = 'none';
      adminSuccessMessage.style.display = 'block';
      
      setTimeout(() => {
        createAdminModal.classList.remove("active");
        resetAdminForm();
        // Refresh admin list
        if (window.adminList) {
          window.adminList.refreshList();
        }
      }, 3000);
      
    } catch (error) {
      alert('Error creating admin account: ' + error.message);
      const submitBtn = document.getElementById("create-admin-submit");
      submitBtn.innerHTML = '<i class="fas fa-user-plus"></i> Create Admin Account';
      submitBtn.disabled = false;
    }
  }
});

function generateSecurePassword() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let password = '';
  for (let i = 0; i < 12; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  generatedPasswordDisplay.textContent = `Generated Password: ${password}`;
  generatedPasswordDisplay.style.display = 'block';
  return password;
}

autoGeneratePassword.addEventListener('change', function() {
  if (this.checked) {
    generateSecurePassword();
  } else {
    generatedPasswordDisplay.style.display = 'none';
  }
});

function validateAdminForm() {
  let isValid = true;
  
  const fullName = document.getElementById('admin-fullname');
  const fullNameError = document.getElementById('fullname-error');
  if (!fullName.value.trim()) {
    fullNameError.style.display = 'block';
    isValid = false;
  } else {
    fullNameError.style.display = 'none';
  }
  
  const email = document.getElementById('admin-email');
  const emailError = document.getElementById('email-error');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.value.trim() || !emailRegex.test(email.value)) {
    emailError.textContent = email.value.trim() ? 'Invalid email format' : 'Email is required';
    emailError.style.display = 'block';
    isValid = false;
  } else {
    emailError.style.display = 'none';
  }
  
  const role = document.getElementById('admin-role');
  const roleError = document.getElementById('role-error');
  if (!role.value) {
    roleError.style.display = 'block';
    isValid = false;
  } else {
    roleError.style.display = 'none';
  }
  
  return isValid;
}

function getAdminFormData() {
  const fullName = document.getElementById('admin-fullname').value.trim();
  const nameParts = fullName.split(' ');
  
  return {
    firstName: nameParts[0],
    lastName: nameParts.slice(1).join(' ') || nameParts[0],
    email: document.getElementById('admin-email').value.trim(),
    phone: document.getElementById('admin-phone').value.trim(),
    role: document.getElementById('admin-role').value,
    department: document.getElementById('admin-department')?.value?.trim() || null,
    sendCredentials: document.getElementById('send-credentials').checked
  };
}

async function createAdminAccount(formData) {
  const response = await fetch('/api/v1/admin/invites/create', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
    },
    body: JSON.stringify({
      fullName: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      role: formData.role,
      department: formData.department || null,
      sendWelcomeEmail: formData.sendCredentials
    })
  });
  
  const data = await response.json();
  
  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Failed to create admin');
  }
  
  return data;
}

function resetAdminForm() {
  createAdminForm.reset();
  createAdminForm.style.display = 'block';
  adminSuccessMessage.style.display = 'none';
  generatedPasswordDisplay.style.display = 'none';
  
  const submitBtn = document.getElementById("create-admin-submit");
  submitBtn.innerHTML = '<i class="fas fa-user-plus"></i> Create Admin Account';
  submitBtn.disabled = false;
  
  document.querySelectorAll('.error-message').forEach(error => {
    error.style.display = 'none';
  });
  
  if (autoGeneratePassword.checked) {
    generateSecurePassword();
  }
}

document.getElementById('admin-fullname').addEventListener('input', validateAdminForm);
document.getElementById('admin-email').addEventListener('input', validateAdminForm);
document.getElementById('admin-role').addEventListener('change', validateAdminForm);

// Search Functionality
function setupSearch(inputId, tableSelector) {
  const searchInput = document.getElementById(inputId);
  if (!searchInput) return;

  searchInput.addEventListener("input", function () {
    const filter = this.value.toLowerCase();
    const table = document.querySelector(tableSelector);
    const rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      const text = row.textContent.toLowerCase();
      if (text.indexOf(filter) > -1) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    }
  });
}

// Initialize all search functionality
document.addEventListener("DOMContentLoaded", function () {
  setupSearch("search-sellers", "#all-sellers table");
  setupSearch("search-buyers", "#all-buyers table");
  setupSearch("search-products", "#all-products table");
  setupSearch("search-orders", "#all-orders table");
  setupSearch("search-transactions", "#all-transactions table");
  setupSearch("search-tickets", "#all-tickets table");
  setupSearch("search-analytics", "#analytics table");
  setupSearch("search-notifications", "#all-notifications .activity-list");
  setupSearch("search-settings", "#general-settings");
  setupSearch("search-admins", "#all-admins table");
  setupSearch("search-logs", "#activity-logs table");
  setupSearch("search-feedback", "#all-feedback table");
  setupSearch("search-commission", "#commission-rates table");
});

// Initialize Charts
let salesChart, revenueChart, trafficChart, demographicsChart, performanceChart;

// Initialize the dashboard when page loads
document.addEventListener("DOMContentLoaded", function () {
  initCharts();
  
  // Initialize admin management if user is authenticated
  if (localStorage.getItem('adminToken')) {
    // Initialize admin management after a short delay to ensure DOM is ready
    setTimeout(() => {
      if (window.adminManagement) {
        window.adminManagement.loadAllAdmins();
      }
    }, 500);
  }
  
  // Close modals when clicking outside
  window.addEventListener('click', function(event) {
    if (event.target === createAdminModal) {
      createAdminModal.classList.remove('active');
      resetAdminForm();
    }
  });
});

function initCharts() {
  // Sales Chart
  const salesCtx = document.getElementById("salesChart").getContext("2d");
  salesChart = new Chart(salesCtx, {
    type: "line",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [
        {
          label: "Sales",
          data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
          borderColor: getComputedStyle(
            document.documentElement
          ).getPropertyValue("--accent-color"),
          backgroundColor: "rgba(255, 215, 0, 0.1)",
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
        tooltip: {
          mode: "index",
          intersect: false,
          callbacks: {
            label: function (context) {
              return `UGX ${context.parsed.y.toLocaleString()}`;
            },
          },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: "rgba(255, 255, 255, 0.1)",
          },
          ticks: {
            callback: function (value) {
              return "UGX " + value.toLocaleString();
            },
          },
        },
        x: {
          grid: {
            color: "rgba(255, 255, 255, 0.1)",
          },
        },
      },
    },
  });

  // Revenue Chart
  const revenueCtx = document.getElementById("revenueChart").getContext("2d");
  revenueChart = new Chart(revenueCtx, {
    type: "doughnut",
    data: {
      labels: ["Electronics", "Fashion", "Home & Garden", "Beauty", "Sports"],
      datasets: [
        {
          data: [35, 25, 20, 12, 8],
          backgroundColor: [
            getComputedStyle(document.documentElement).getPropertyValue(
              "--success-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--info-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--warning-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--accent-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--danger-color"
            ),
          ],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: "circle",
          },
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return `${context.label}: ${context.parsed}%`;
            },
          },
        },
      },
    },
  });

  // Traffic Chart
  const trafficCtx = document.getElementById("trafficChart").getContext("2d");
  trafficChart = new Chart(trafficCtx, {
    type: "bar",
    data: {
      labels: ["Direct", "Social", "Referral", "Email", "Search"],
      datasets: [
        {
          label: "Traffic Sources",
          data: [35, 25, 20, 12, 8],
          backgroundColor: [
            getComputedStyle(document.documentElement).getPropertyValue(
              "--success-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--info-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--warning-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--accent-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--danger-color"
            ),
          ],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: "rgba(255, 255, 255, 0.1)",
          },
          ticks: {
            callback: function (value) {
              return value + "%";
            },
          },
        },
        x: {
          grid: {
            color: "rgba(255, 255, 255, 0.1)",
          },
        },
      },
    },
  });

  // Demographics Chart
  const demographicsCtx = document
    .getElementById("demographicsChart")
    .getContext("2d");
  demographicsChart = new Chart(demographicsCtx, {
    type: "pie",
    data: {
      labels: ["18-24", "25-34", "35-44", "45-54", "55+"],
      datasets: [
        {
          data: [25, 35, 20, 12, 8],
          backgroundColor: [
            getComputedStyle(document.documentElement).getPropertyValue(
              "--success-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--info-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--warning-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--accent-color"
            ),
            getComputedStyle(document.documentElement).getPropertyValue(
              "--danger-color"
            ),
          ],
          borderWidth: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: "circle",
          },
        },
      },
    },
  });

  // Performance Chart
  const performanceCtx = document
    .getElementById("performanceChart")
    .getContext("2d");
  performanceChart = new Chart(performanceCtx, {
    type: "line",
    data: {
      labels: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
      ],
      datasets: [
        {
          label: "Revenue",
          data: [
            45000, 52000, 48000, 62000, 58000, 70000, 75000, 72000, 80000,
            85000,
          ],
          borderColor: getComputedStyle(
            document.documentElement
          ).getPropertyValue("--accent-color"),
          backgroundColor: "rgba(255, 215, 0, 0.1)",
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        },
        {
          label: "Orders",
          data: [800, 950, 870, 1100, 1050, 1250, 1350, 1300, 1450, 1500],
          borderColor: getComputedStyle(
            document.documentElement
          ).getPropertyValue("--info-color"),
          backgroundColor: "rgba(33, 150, 243, 0.1)",
          borderWidth: 2,
          fill: true,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          mode: "index",
          intersect: false,
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: {
            color: "rgba(255, 255, 255, 0.1)",
          },
          ticks: {
            callback: function (value) {
              return "UGX " + value.toLocaleString();
            },
          },
        },
        x: {
          grid: {
            color: "rgba(255, 255, 255, 0.1)",
          },
        },
      },
    },
  });
}

// Update chart colors when theme changes
function updateChartColors() {
  // Update sales chart
  salesChart.data.datasets[0].borderColor = getComputedStyle(
    document.documentElement
  ).getPropertyValue("--accent-color");
  salesChart.options.scales.y.grid.color = document.body.classList.contains(
    "light-theme"
  )
    ? "rgba(0, 0, 0, 0.1)"
    : "rgba(255, 255, 255, 0.1)";
  salesChart.options.scales.x.grid.color = document.body.classList.contains(
    "light-theme"
  )
    ? "rgba(0, 0, 0, 0.1)"
    : "rgba(255, 255, 255, 0.1)";
  salesChart.update();

  // Update revenue chart
  revenueChart.data.datasets[0].backgroundColor = [
    getComputedStyle(document.documentElement).getPropertyValue(
      "--success-color"
    ),
    getComputedStyle(document.documentElement).getPropertyValue("--info-color"),
    getComputedStyle(document.documentElement).getPropertyValue(
      "--warning-color"
    ),
    getComputedStyle(document.documentElement).getPropertyValue(
      "--accent-color"
    ),
    getComputedStyle(document.documentElement).getPropertyValue(
      "--danger-color"
    ),
  ];
  revenueChart.update();

  // Update traffic chart
  trafficChart.data.datasets[0].backgroundColor = [
    getComputedStyle(document.documentElement).getPropertyValue(
      "--success-color"
    ),
    getComputedStyle(document.documentElement).getPropertyValue("--info-color"),
    getComputedStyle(document.documentElement).getPropertyValue(
      "--warning-color"
    ),
    getComputedStyle(document.documentElement).getPropertyValue(
      "--accent-color"
    ),
    getComputedStyle(document.documentElement).getPropertyValue(
      "--danger-color"
    ),
  ];
  trafficChart.options.scales.y.grid.color = document.body.classList.contains(
    "light-theme"
  )
    ? "rgba(0, 0, 0, 0.1)"
    : "rgba(255, 255, 255, 0.1)";
  trafficChart.options.scales.x.grid.color = document.body.classList.contains(
    "light-theme"
  )
    ? "rgba(0, 0, 0, 0.1)"
    : "rgba(255, 255, 255, 0.1)";
  trafficChart.update();

  // Update demographics chart
  demographicsChart.data.datasets[0].backgroundColor = [
    getComputedStyle(document.documentElement).getPropertyValue(
      "--success-color"
    ),
    getComputedStyle(document.documentElement).getPropertyValue("--info-color"),
    getComputedStyle(document.documentElement).getPropertyValue(
      "--warning-color"
    ),
    getComputedStyle(document.documentElement).getPropertyValue(
      "--accent-color"
    ),
    getComputedStyle(document.documentElement).getPropertyValue(
      "--danger-color"
    ),
  ];
  demographicsChart.update();

  // Update performance chart
  performanceChart.data.datasets[0].borderColor = getComputedStyle(
    document.documentElement
  ).getPropertyValue("--accent-color");
  performanceChart.data.datasets[1].borderColor = getComputedStyle(
    document.documentElement
  ).getPropertyValue("--info-color");
  performanceChart.options.scales.y.grid.color =
    document.body.classList.contains("light-theme")
      ? "rgba(0, 0, 0, 0.1)"
      : "rgba(255, 255, 255, 0.1)";
  performanceChart.options.scales.x.grid.color =
    document.body.classList.contains("light-theme")
      ? "rgba(0, 0, 0, 0.1)"
      : "rgba(255, 255, 255, 0.1)";
  performanceChart.update();
}

// Chart Period Toggle
const chartActions = document.querySelectorAll(".chart-action");

chartActions.forEach((action) => {
  action.addEventListener("click", () => {
    // Remove active class from all actions
    chartActions.forEach((a) => a.classList.remove("active"));
    // Add active class to clicked action
    action.classList.add("active");

    // Update chart based on selected period
    const period = action.getAttribute("data-period");
    updateSalesChart(period);
  });
});

function updateSalesChart(period) {
  // Chart updates are now handled by dashboard-data.js
  if (window.dashboardData) {
    window.dashboardData.updateSalesChart(period);
  }
}

// Real-time data updates are now handled by dashboard-data.js
// This section is replaced by the dynamic dashboard system

// Helper function to format stat values
function formatStatValue(value, index) {
  if (index === 0) {
    // Revenue
    return "UGX " + value.toLocaleString();
  } else if (index === 2) {
    // Conversion Rate
    return (value / 1000).toFixed(1) + "%";
  } else if (index === 3) {
    // Bounce Rate
    return value.toFixed(1) + "%";
  }
  return value.toLocaleString();
}

// Logout functionality
const confirmLogoutBtn = document.getElementById("confirm-logout-btn");
const cancelLogoutBtn = document.getElementById("cancel-logout-btn");

confirmLogoutBtn.addEventListener("click", () => {
  alert("You have been logged out successfully!");
  // In a real application, this would redirect to login page
  // window.location.href = "login.html";
});

cancelLogoutBtn.addEventListener("click", () => {
  // Navigate back to dashboard
  navLinks.forEach((l) => l.classList.remove("active"));
  contentSections.forEach((s) => s.classList.remove("active"));
  document.querySelector('[data-section="dashboard"]').classList.add("active");
  document.getElementById("dashboard").classList.add("active");
});
