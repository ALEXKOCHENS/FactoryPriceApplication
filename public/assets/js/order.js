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
const overlay = document.getElementById("overlay");

overlay.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "";
});

// Orders Filter Functionality
const filterBtns = document.querySelectorAll(".filter-btn");
const orderCards = document.querySelectorAll(".order-card");
const emptyState = document.getElementById("empty-state");
const ordersList = document.getElementById("orders-list");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"));

    // Add active class to clicked button
    btn.classList.add("active");

    // Get filter value
    const filter = btn.getAttribute("data-filter");

    // Filter orders
    let visibleCount = 0;

    orderCards.forEach((card) => {
      if (filter === "all" || card.getAttribute("data-status") === filter) {
        card.style.display = "block";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    // Show/hide empty state
    if (visibleCount === 0) {
      ordersList.style.display = "none";
      emptyState.style.display = "block";
    } else {
      ordersList.style.display = "flex";
      emptyState.style.display = "none";
    }
  });
});

// Order Action Buttons
const orderButtons = document.querySelectorAll(".order-actions .btn");
const cancelOrderModal = document.getElementById("cancel-order-modal");
const closeCancelModal = document.getElementById("close-cancel-modal");
const cancelConfirmNo = document.getElementById("cancel-confirm-no");
const cancelConfirmYes = document.getElementById("cancel-confirm-yes");
const cancelOrderInfo = document.getElementById("cancel-order-info");

const trackPackageModal = document.getElementById("track-package-modal");
const closeTrackModal = document.getElementById("close-track-modal");
const closeTrackBtn = document.getElementById("close-track-btn");
const trackOrderInfo = document.getElementById("track-order-info");

let currentOrderCard = null;

orderButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const orderCard = this.closest(".order-card");
    const orderId = orderCard.querySelector(".order-id").textContent;
    const action = this.getAttribute("data-action");

    if (action === "buy-again") {
      alert(`Adding items from ${orderId} to cart...`);
    } else if (action === "track-package") {
      // Show tracking modal
      trackOrderInfo.innerHTML = `
                        <div><strong>${orderId}</strong></div>
                        <div>Wireless Bluetooth Headphones</div>
                        <div>Estimated Delivery: December 18, 2023</div>
                    `;
      trackPackageModal.classList.add("active");
      document.body.style.overflow = "hidden";
    } else if (action === "view-invoice") {
      alert(`Opening invoice for ${orderId}...`);
    } else if (action === "rate-review") {
      alert(`Opening review form for ${orderId}...`);
    } else if (action === "cancel-order") {
      // Show cancel confirmation modal
      currentOrderCard = orderCard;
      cancelOrderInfo.innerHTML = `
                        <div><strong>${orderId}</strong></div>
                        <div>Design Thinking Handbook & Ceramic Coffee Mug</div>
                        <div>Total: $61.97</div>
                    `;
      cancelOrderModal.classList.add("active");
      document.body.style.overflow = "hidden";
    }
  });
});

// Cancel Order Modal Handlers
closeCancelModal.addEventListener("click", () => {
  cancelOrderModal.classList.remove("active");
  document.body.style.overflow = "";
});

cancelConfirmNo.addEventListener("click", () => {
  cancelOrderModal.classList.remove("active");
  document.body.style.overflow = "";
});

cancelConfirmYes.addEventListener("click", () => {
  if (currentOrderCard) {
    // Change status to cancelled
    const statusElement = currentOrderCard.querySelector(".order-status");
    statusElement.textContent = "Cancelled";
    statusElement.className = "order-status status-cancelled";

    // Update data-status attribute
    currentOrderCard.setAttribute("data-status", "cancelled");

    // Remove cancel button
    const cancelBtn = currentOrderCard.querySelector(
      '[data-action="cancel-order"]'
    );
    if (cancelBtn) {
      cancelBtn.remove();
    }

    // Show success message
    alert("Order has been cancelled successfully.");
  }

  cancelOrderModal.classList.remove("active");
  document.body.style.overflow = "";
});

// Track Package Modal Handlers
closeTrackModal.addEventListener("click", () => {
  trackPackageModal.classList.remove("active");
  document.body.style.overflow = "";
});

closeTrackBtn.addEventListener("click", () => {
  trackPackageModal.classList.remove("active");
  document.body.style.overflow = "";
});

// Start Shopping Button
const startShoppingBtn = document.getElementById("start-shopping-btn");
startShoppingBtn.addEventListener("click", () => {
  alert("Redirecting to shopping page...");
});

// Close modals when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === cancelOrderModal) {
    cancelOrderModal.classList.remove("active");
    document.body.style.overflow = "";
  }
  if (e.target === trackPackageModal) {
    trackPackageModal.classList.remove("active");
    document.body.style.overflow = "";
  }
});

// Get the back to top button
document.addEventListener("DOMContentLoaded", function () {
  const backToTopButton = document.querySelector(".back-to-top");

  // Function to show/hide the button based on scroll position
  function toggleBackToTopButton() {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  }

  // Function to scroll to top smoothly
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  // Add scroll event listener
  window.addEventListener("scroll", toggleBackToTopButton);

  // Add click event listener to the button
  backToTopButton.addEventListener("click", function (e) {
    e.preventDefault();
    scrollToTop();
  });

  // Initialize the button visibility
  toggleBackToTopButton();
});
