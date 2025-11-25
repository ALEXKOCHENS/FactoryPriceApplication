// Toggle bottom sheet for mobile
function toggleBottomSheet() {
  const bottomSheet = document.getElementById("bottomSheet");
  const overlay = document.getElementById("overlay");

  bottomSheet.classList.toggle("active");
  overlay.classList.toggle("active");
}

// Modal functions
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.add("active");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove("active");
}

// Set active tab in auth modal
function setActiveTab(tab) {
  const loginTab = document.querySelector(".form-tab:nth-child(1)");
  const registerTab = document.querySelector(".form-tab:nth-child(2)");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  if (tab === "login") {
    loginTab.classList.add("active");
    registerTab.classList.remove("active");
    loginForm.classList.add("active");
    registerForm.classList.remove("active");
  } else {
    loginTab.classList.remove("active");
    registerTab.classList.add("active");
    loginForm.classList.remove("active");
    registerForm.classList.add("active");
  }
}

// Toggle more section in support modal
function toggleMoreSection() {
  const moreContent = document.getElementById("moreContent");
  const moreChevron = document.getElementById("moreChevron");

  moreContent.classList.toggle("active");
  moreChevron.classList.toggle("fa-chevron-down");
  moreChevron.classList.toggle("fa-chevron-up");
}

// Form submission with spinner
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const loginBtn = document.getElementById("loginBtn");
  const loginText = document.getElementById("loginText");

  loginBtn.disabled = true;
  loginText.innerHTML = '<span class="spinner"></span> Logging in...';

  // Simulate API call
  setTimeout(() => {
    loginBtn.disabled = false;
    loginText.textContent = "Login";
    alert("Login successful!");
    closeModal("authModal");
  }, 2000);
});

document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const registerBtn = document.getElementById("registerBtn");
    const registerText = document.getElementById("registerText");

    registerBtn.disabled = true;
    registerText.innerHTML =
      '<span class="spinner"></span> Creating account...';

    // Simulate API call
    setTimeout(() => {
      registerBtn.disabled = false;
      registerText.textContent = "Create Account";
      alert("Account created successfully!");
      closeModal("authModal");
    }, 2000);
  });

// Add hover effects to dashboard cards
document.addEventListener("DOMContentLoaded", function () {
  const dashboardCards = document.querySelectorAll(".dashboard-card");

  dashboardCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05)";
      this.style.boxShadow = "0 6px 12px rgba(0,0,0,0.6)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)";
      this.style.boxShadow = "0 4px 8px rgba(0,0,0,0.5)";
    });
  });
});
