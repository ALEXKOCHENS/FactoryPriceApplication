// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const themeLabel = document.querySelector(".theme-label");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  if (document.body.classList.contains("light-theme")) {
    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
    themeLabel.textContent = "Light";
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
    themeLabel.textContent = "Dark";
  }
});

// Mobile Menu Toggle
const overlay = document.getElementById("overlay");

overlay.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
});

// FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    item.classList.toggle("active");
  });
});

// Quick Action Buttons
const startReturnBtn = document.getElementById("start-return-btn");
const trackReturnBtn = document.getElementById("track-return-btn");
const contactSupportBtn = document.getElementById("contact-support-btn");
const returnForm = document.getElementById("return-request-form");

startReturnBtn.addEventListener("click", () => {
  returnForm.style.display = "block";
  returnForm.scrollIntoView({ behavior: "smooth" });
});

trackReturnBtn.addEventListener("click", () => {
  alert(
    "To track your return, please enter your return ID and email address on our tracking page."
  );
  // In a real implementation, this would redirect to a tracking page
});

// Return Form Submission
const returnFormElement = document.getElementById("return-form");
returnFormElement.addEventListener("submit", (e) => {
  e.preventDefault();

  // Simple validation
  const orderNumber = document.getElementById("order-number").value;
  const email = document.getElementById("email").value;
  const reason = document.getElementById("return-reason").value;

  if (!orderNumber || !email || !reason) {
    alert("Please fill in all required fields.");
    return;
  }

  // In a real implementation, this would send the data to a server
  alert(
    "Your return request has been submitted successfully! You will receive a confirmation email with further instructions."
  );
  returnFormElement.reset();
});

// File Upload Area
const fileUploadArea = document.getElementById("file-upload-area");
fileUploadArea.addEventListener("click", () => {
  // In a real implementation, this would trigger a file input
  alert("File upload functionality would be implemented here.");
});

// Initialize theme based on user preference
if (
  window.matchMedia &&
  window.matchMedia("(prefers-color-scheme: light)").matches
) {
  document.body.classList.add("light-theme");
  themeIcon.classList.remove("fa-moon");
  themeIcon.classList.add("fa-sun");
  themeLabel.textContent = "Light";
}

// Watch for system theme changes
window
  .matchMedia("(prefers-color-scheme: light)")
  .addEventListener("change", (e) => {
    if (e.matches) {
      document.body.classList.add("light-theme");
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
      themeLabel.textContent = "Light";
    } else {
      document.body.classList.remove("light-theme");
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
      themeLabel.textContent = "Dark";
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

// Mobile Footer Kebab Menu
const kebabMenu = document.getElementById("kebab-menu");
const mobileReturnBtn = document.getElementById("mobile-return-btn");

// Toggle kebab menu
kebabMenu.addEventListener("click", function (e) {
  e.preventDefault();
  kebabMenu.classList.toggle("active");
});

// Close kebab menu when clicking outside
document.addEventListener("click", function (e) {
  if (!kebabMenu.contains(e.target)) {
    kebabMenu.classList.remove("active");
  }
});

// Mobile return button functionality
mobileReturnBtn.addEventListener("click", function (e) {
  e.preventDefault();
  returnForm.style.display = "block";
  returnForm.scrollIntoView({ behavior: "smooth" });
  kebabMenu.classList.remove("active");
});

// Kebab Menu Navigation
document.addEventListener("DOMContentLoaded", function () {
  // Get all kebab menu items
  const kebabMenuItems = document.querySelectorAll(".kebab-menu-item");

  // Add click event listeners to each kebab menu item
  kebabMenuItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      // Get the href attribute
      const href = this.getAttribute("href");

      // Check if it's a valid page link (not #**)
      if (href && href !== "#**") {
        // Navigate to the page
        window.location.href = href;
      }
      // For the mobile return button, we already have a handler
      // so we don't need to do anything else here
    });
  });
});

console.log("ShopSphere Returns & Refunds page loaded successfully!");
