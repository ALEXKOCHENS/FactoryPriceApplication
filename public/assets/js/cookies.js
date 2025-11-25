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

// Cookie Preferences Functionality
const performanceCookies = document.getElementById("performance-cookies");
const functionalCookies = document.getElementById("functional-cookies");
const targetingCookies = document.getElementById("targeting-cookies");
const rejectAllBtn = document.getElementById("reject-all");
const savePreferencesBtn = document.getElementById("save-preferences");

// Load saved preferences
function loadCookiePreferences() {
  const preferences = JSON.parse(
    localStorage.getItem("cookiePreferences") || "{}"
  );

  if (preferences.performance !== undefined) {
    performanceCookies.checked = preferences.performance;
  }

  if (preferences.functional !== undefined) {
    functionalCookies.checked = preferences.functional;
  }

  if (preferences.targeting !== undefined) {
    targetingCookies.checked = preferences.targeting;
  }
}

// Save preferences
function saveCookiePreferences() {
  const preferences = {
    performance: performanceCookies.checked,
    functional: functionalCookies.checked,
    targeting: targetingCookies.checked,
  };

  localStorage.setItem("cookiePreferences", JSON.stringify(preferences));

  // Show confirmation
  alert("Your cookie preferences have been saved successfully!");
}

// Reject all optional cookies
function rejectAllOptionalCookies() {
  performanceCookies.checked = false;
  functionalCookies.checked = false;
  targetingCookies.checked = false;

  saveCookiePreferences();
}

// Event listeners
rejectAllBtn.addEventListener("click", rejectAllOptionalCookies);
savePreferencesBtn.addEventListener("click", saveCookiePreferences);

// Load preferences on page load
document.addEventListener("DOMContentLoaded", loadCookiePreferences);
