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

// FAQ Accordion Functionality
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", () => {
    // Close all other FAQ items
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("active");
      }
    });

    // Toggle current item
    item.classList.toggle("active");
  });
});

// Shipping Calculator Functionality
const calculateBtn = document.getElementById("calculate-shipping");
const shippingResult = document.getElementById("shipping-result");
const shippingCost = document.getElementById("shipping-cost");
const deliveryEstimate = document.getElementById("delivery-estimate");
const distanceValue = document.getElementById("distance-value");

calculateBtn.addEventListener("click", calculateShipping);

function calculateShipping() {
  const shippingMethod = document.getElementById("shipping-method").value;
  const distance = parseFloat(document.getElementById("distance").value) || 0;
  const orderValue =
    parseFloat(document.getElementById("order-value").value) || 0;

  let baseCost = 0;
  let deliveryDays = "2-3";

  // Calculate base cost based on shipping method
  if (shippingMethod === "standard") {
    baseCost = 3000 + distance * 1000;
    deliveryDays = "2-3";
  } else if (shippingMethod === "express") {
    baseCost = 2000 + distance * 2000;
    deliveryDays = "1-2";
  }

  // Apply free shipping for orders over shs.150,000 with standard shipping
  if (shippingMethod === "standard" && orderValue >= 150000) {
    baseCost = 0;
  }

  // Format and display results
  shippingCost.textContent =
    baseCost === 0 ? "FREE" : `shs.${baseCost.toLocaleString()}`;
  deliveryEstimate.textContent = `${deliveryDays} business days`;
  distanceValue.textContent = `${distance} km`;

  // Show results
  shippingResult.classList.add("active");
}

// Mobile Menu Functionality
const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const mobileMenuDropdown = document.getElementById("mobile-menu-dropdown");

mobileMenuToggle.addEventListener("click", (e) => {
  e.preventDefault();
  mobileMenuDropdown.classList.toggle("active");
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".mobile-menu")) {
    mobileMenuDropdown.classList.remove("active");
  }
});

// Back to Top Functionality
const backToTopButton = document.querySelector(".back-to-top");

function toggleBackToTopButton() {
  if (window.pageYOffset > 300) {
    backToTopButton.classList.add("show");
  } else {
    backToTopButton.classList.remove("show");
  }
}

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

window.addEventListener("scroll", toggleBackToTopButton);
backToTopButton.addEventListener("click", function (e) {
  e.preventDefault();
  scrollToTop();
});

// Initialize the button visibility
toggleBackToTopButton();
