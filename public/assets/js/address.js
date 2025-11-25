// Theme Toggle Functionality
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const themeLabel = themeToggle.querySelector(".theme-label");

// Check for saved theme preference or default to dark
const currentTheme = localStorage.getItem("theme") || "dark";

// Apply the saved theme on page load
if (currentTheme === "light") {
  document.body.classList.add("light-theme");
  themeIcon.classList.remove("fa-moon");
  themeIcon.classList.add("fa-sun");
  themeLabel.textContent = "Light";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("light-theme")) {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
    themeLabel.textContent = "Light";
    localStorage.setItem("theme", "light");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
    themeLabel.textContent = "Dark";
    localStorage.setItem("theme", "dark");
  }
});

// Mobile Menu Functionality
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
const closeMenu = document.getElementById("close-menu");
const overlay = document.getElementById("overlay");

hamburger.addEventListener("click", () => {
  mobileMenu.classList.add("active");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
});

closeMenu.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
});

overlay.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
});

// Address Book Functionality
const addAddressBtn = document.getElementById("add-address-btn");
const addFirstAddressBtn = document.getElementById("add-first-address");
const addressModal = document.getElementById("address-modal");
const modalClose = document.getElementById("modal-close");
const cancelBtn = document.getElementById("cancel-btn");
const saveBtn = document.getElementById("save-btn");
const addressForm = document.getElementById("address-form");
const modalTitle = document.getElementById("modal-title");
const addressList = document.getElementById("address-list");
const emptyState = document.getElementById("empty-state");

// Show/hide empty state based on addresses
function checkEmptyState() {
  const addresses = document.querySelectorAll(".address-card");
  if (addresses.length === 0) {
    addressList.style.display = "none";
    emptyState.style.display = "block";
  } else {
    addressList.style.display = "grid";
    emptyState.style.display = "none";
  }
}

// Open modal for adding new address
addAddressBtn.addEventListener("click", () => {
  modalTitle.textContent = "Add New Address";
  addressForm.reset();
  addressModal.classList.add("active");
});

addFirstAddressBtn.addEventListener("click", () => {
  modalTitle.textContent = "Add New Address";
  addressForm.reset();
  addressModal.classList.add("active");
});

// Close modal
modalClose.addEventListener("click", () => {
  addressModal.classList.remove("active");
});

cancelBtn.addEventListener("click", () => {
  addressModal.classList.remove("active");
});

// Save address
saveBtn.addEventListener("click", () => {
  // In a real application, this would save to a backend
  // For demo purposes, we'll just close the modal
  addressModal.classList.remove("active");
  alert("Address saved successfully!");
});

// Edit address
document.querySelectorAll(".action-btn.edit").forEach((btn) => {
  btn.addEventListener("click", function () {
    const addressId = this.getAttribute("data-id");
    modalTitle.textContent = "Edit Address";
    // In a real app, you would load the address data here
    addressModal.classList.add("active");
  });
});

// Set default address
document.querySelectorAll(".action-btn.set-default").forEach((btn) => {
  btn.addEventListener("click", function () {
    const addressId = this.getAttribute("data-id");
    // Remove default from all addresses
    document.querySelectorAll(".address-card").forEach((card) => {
      card.classList.remove("default");
      const badge = card.querySelector(".default-badge");
      if (badge) badge.remove();
    });

    // Add default to selected address
    const card = this.closest(".address-card");
    card.classList.add("default");
    card.innerHTML =
      '<div class="default-badge">Default</div>' + card.innerHTML;

    alert("Default address updated!");
  });
});

// Delete address
document.querySelectorAll(".action-btn.delete").forEach((btn) => {
  btn.addEventListener("click", function () {
    const addressId = this.getAttribute("data-id");
    if (confirm("Are you sure you want to delete this address?")) {
      const card = this.closest(".address-card");
      card.style.opacity = "0";
      card.style.transform = "translateX(100px)";

      setTimeout(() => {
        card.remove();
        checkEmptyState();
      }, 300);
    }
  });
});

// Check empty state on page load
document.addEventListener("DOMContentLoaded", checkEmptyState);
