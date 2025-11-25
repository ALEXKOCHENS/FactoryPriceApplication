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

// Smooth scrolling for table of contents links
document.querySelectorAll(".toc-link").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: "smooth",
      });

      // Close mobile menu if open
      if (mobileMenu.classList.contains("active")) {
        mobileMenu.classList.remove("active");
        overlay.classList.remove("active");
        document.body.style.overflow = "auto";
      }
    }
  });
});

// Contact Functions
function openEmail() {
  window.location.href = "mailto:privacy@FactoryPrice.com";
}

function makeCall() {
  window.location.href = "tel:+2567555038100";
}

function openWhatsApp() {
  window.open("https://wa.me/2567555038100", "_blank");
}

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
console.log("ShopSphere Privacy Policy page loaded successfully!");
