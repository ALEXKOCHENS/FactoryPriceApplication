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

// Tab Navigation Functionality
const tabBtns = document.querySelectorAll(".tab-btn");
const tabContents = document.querySelectorAll(".tab-content");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons and contents
    tabBtns.forEach((b) => b.classList.remove("active"));
    tabContents.forEach((c) => c.classList.remove("active"));

    // Add active class to clicked button
    btn.classList.add("active");

    // Show corresponding content
    const tabId = btn.getAttribute("data-tab");
    document.getElementById(`${tabId}-tab`).classList.add("active");
  });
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

// Button click handlers
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function () {
    if (this.classList.contains("btn-primary")) {
      if (this.querySelector(".fa-shopping-bag")) {
        alert("Redirecting to shopping page...");
      } else if (this.querySelector(".fa-store")) {
        alert("Redirecting to seller registration...");
      }
    } else if (this.classList.contains("btn-secondary")) {
      if (this.querySelector(".fa-play-circle")) {
        alert("Opening tutorial video...");
      } else if (this.querySelector(".fa-file-alt")) {
        alert("Downloading seller guide...");
      }
    }
  });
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
