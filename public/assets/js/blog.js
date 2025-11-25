//Theme Toggle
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
    themeIcon;

    themeIcon.classList.add("fa-moon");
    themeLabel.textContent = "Dark";
  }
});

// Mobile Menu Toggle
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
  document.body.style.overflow = "auto";
});

overlay.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
});

// Pagination
const pageButtons = document.querySelectorAll(".page-btn");
pageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    pageButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
  });
});

// Newsletter Form Submission
const newsletterForms = document.querySelectorAll(".newsletter-form");
newsletterForms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = form.querySelector('input[type="email"]');
    if (emailInput.value) {
      alert(`Thank you for subscribing with: ${emailInput.value}`);
      emailInput.value = "";
    } else {
      alert("Please enter a valid email address.");
    }
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Add loading animation to blog cards
const blogCards = document.querySelectorAll(".blog-card");
blogCards.forEach((card, index) => {
  // Add staggered animation delay
  card.style.animationDelay = `${index * 0.1}s`;
});

// Category filter functionality (basic implementation)
const categoryLinks = document.querySelectorAll(".category-link");
categoryLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const category = link.querySelector("span").textContent;
    alert(`Filtering by category: ${category}`);
    // In a real implementation, this would filter the blog posts
  });
});

// Read more functionality for featured post
const readMoreLink = document.querySelector(".read-more");
readMoreLink.addEventListener("click", (e) => {
  e.preventDefault();
  alert("Redirecting to full article...");
  // In a real implementation, this would navigate to the full article page
});

// Recent post clicks
const recentPostLinks = document.querySelectorAll(".recent-post-title a");
recentPostLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Redirecting to article...");
    // In a real implementation, this would navigate to the article page
  });
});

// Add hover effects to social icons
const socialIcons = document.querySelectorAll(".social-icons a");
socialIcons.forEach((icon) => {
  icon.addEventListener("mouseenter", () => {
    icon.style.transform = "translateY(-3px) scale(1.1)";
  });

  icon.addEventListener("mouseleave", () => {
    icon.style.transform = "translateY(0) scale(1)";
  });
});

// Footer newsletter form
const footerNewsletterForm = document.querySelector("footer form");
if (footerNewsletterForm) {
  footerNewsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = footerNewsletterForm.querySelector(
      'input[type="email"]'
    );
    if (emailInput.value) {
      alert(
        `Thank you for subscribing to our newsletter with: ${emailInput.value}`
      );
      emailInput.value = "";
    } else {
      alert("Please enter a valid email address.");
    }
  });
}

// Add scroll effect to header
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 100) {
    header.style.background = "var(--secondary-bg)";
    header.style.backdropFilter = "blur(10px)";
  } else {
    header.style.background = "var(--secondary-bg)";
    header.style.backdropFilter = "none";
  }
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

console.log("ShopSphere Blog loaded successfully!");
