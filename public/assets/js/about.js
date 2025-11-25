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
const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const mobileDropdown = document.getElementById("mobile-dropdown");

mobileMenuToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  mobileDropdown.classList.toggle("active");
});

// Close mobile dropdown when clicking outside
document.addEventListener("click", () => {
  mobileDropdown.classList.remove("active");
});

// Dynamic Content Display
const dynamicContentLinks = document.querySelectorAll(
  ".mobile-dropdown a[data-content]"
);

dynamicContentLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const contentId = link.getAttribute("data-content");

    // Hide all dynamic content sections
    document.querySelectorAll(".dynamic-content").forEach((section) => {
      section.classList.remove("active");
    });

    // Show the selected content section
    document.getElementById(contentId).classList.add("active");

    // Scroll to the content section
    document.getElementById(contentId).scrollIntoView({
      behavior: "smooth",
    });

    // Close the mobile dropdown
    mobileDropdown.classList.remove("active");
  });
});

// Animate stats counter
function animateValue(element, start, end, duration) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent =
      value.toLocaleString() + (element.textContent.includes("%") ? "%" : "+");
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Animate stats when they come into view
const observerOptions = {
  root: null,
  rootMargin: "0px",
  threshold: 0.5,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const statValue = entry.target.querySelector(".stat-value");
      const valueText = statValue.textContent;
      const numericValue = parseInt(valueText.replace(/[^0-9]/g, ""));

      // Animate from 0 to the target value
      animateValue(statValue, 0, numericValue, 2000);

      // Stop observing after animation
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all stat elements
document.querySelectorAll(".hero-stat").forEach((stat) => {
  observer.observe(stat);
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

// Add subtle animation to timeline items
const timelineObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 }
);

// Apply initial styles and observe timeline items
document.querySelectorAll(".timeline-item").forEach((item) => {
  item.style.opacity = "0";
  item.style.transform = "translateY(20px)";
  item.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  timelineObserver.observe(item);
});

// Back to top button functionality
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
