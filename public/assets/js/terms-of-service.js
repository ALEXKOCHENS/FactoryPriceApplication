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

// Table of Contents Smooth Scrolling
const tocLinks = document.querySelectorAll(".toc-link");

tocLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: "smooth",
      });
    }
  });
});

// Terms Acceptance Functionality
const acceptBtn = document.getElementById("accept-terms");
const declineBtn = document.getElementById("decline-terms");

acceptBtn.addEventListener("click", () => {
  localStorage.setItem("termsAccepted", "true");
  alert("Thank you for accepting our Terms of Service!");
  // In a real application, you would redirect or update user status
});

declineBtn.addEventListener("click", () => {
  alert("You must accept our Terms of Service to use ShopSphere.");
  // In a real application, you would redirect away or restrict access
});

// Check if terms have been accepted
document.addEventListener("DOMContentLoaded", () => {
  const termsAccepted = localStorage.getItem("termsAccepted");
  if (termsAccepted === "true") {
    // User has already accepted terms
    console.log("Terms already accepted");
  }
});
