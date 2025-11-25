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

// Settings Navigation
const menuLinks = document.querySelectorAll(".menu-link");
const settingsSections = document.querySelectorAll(".settings-section");

menuLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    // Remove active class from all links and sections
    menuLinks.forEach((l) => l.classList.remove("active"));
    settingsSections.forEach((s) => s.classList.remove("active-section"));

    // Add active class to clicked link
    link.classList.add("active");

    // Show corresponding section
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      targetSection.classList.add("active-section");
    }

    // Close mobile menu if open
    if (mobileMenu.classList.contains("active")) {
      mobileMenu.classList.remove("active");
      overlay.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  });
});

// Security Actions
const securityActions = document.querySelectorAll(".security-action");
securityActions.forEach((action) => {
  action.addEventListener("click", () => {
    const actionId = action.getAttribute("id");

    if (actionId === "change-password") {
      alert("Password change functionality would open here");
    } else if (actionId === "two-factor") {
      alert("Two-factor authentication settings would open here");
    } else if (actionId === "sessions") {
      alert("Active sessions management would open here");
    }
  });
});

// Save buttons with spinner
const saveButtons = document.querySelectorAll(".save-btn");
saveButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    e.preventDefault();

    // Show spinner
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="btn-spinner"></span> Saving...';
    button.disabled = true;

    // Simulate API call
    setTimeout(() => {
      // Show success
      button.innerHTML = '<i class="fas fa-check"></i> Saved!';
      button.style.background = "var(--success-color)";

      // Reset after 2 seconds
      setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = "";
        button.disabled = false;
      }, 2000);
    }, 1500);
  });
});

// Mute/Unmute toggle
const muteToggle = document.getElementById("mute-toggle");
let isMuted = false;

muteToggle.addEventListener("click", () => {
  isMuted = !isMuted;

  if (isMuted) {
    muteToggle.innerHTML = '<i class="fas fa-bell"></i> Unmute All';

    // Disable all notification toggles
    const notificationToggles = document.querySelectorAll(
      ".toggle-switch input"
    );
    notificationToggles.forEach((toggle) => {
      toggle.checked = false;
      toggle.disabled = true;
    });

    // Show notification
    showNotification("All notifications have been muted");
  } else {
    muteToggle.innerHTML = '<i class="fas fa-bell-slash"></i> Mute All';

    // Enable all notification toggles
    const notificationToggles = document.querySelectorAll(
      ".toggle-switch input"
    );
    notificationToggles.forEach((toggle) => {
      toggle.disabled = false;
    });

    // Show notification
    showNotification("All notifications have been unmuted");
  }
});

// View Public Profile
const viewPublicProfileBtn = document.getElementById("view-public-profile");
const publicProfile = document.getElementById("public-profile");

viewPublicProfileBtn.addEventListener("click", () => {
  // Hide all settings sections
  settingsSections.forEach((section) => {
    section.classList.remove("active-section");
  });

  // Show public profile
  publicProfile.style.display = "block";

  // Scroll to public profile
  publicProfile.scrollIntoView({ behavior: "smooth" });
});

// View Store Dashboard
const viewStoreDashboardBtn = document.getElementById("view-store-dashboard");
const storeDashboard = document.getElementById("store-dashboard");
const closeDashboardBtn = document.getElementById("close-dashboard");

viewStoreDashboardBtn.addEventListener("click", () => {
  // Get store category
  const storeCategory = document.getElementById("storeCategory").value;

  // Update dashboard title based on category
  const dashboardTitle = document.querySelector(".dashboard-title");
  const storeName = document.getElementById("storeName").value;
  dashboardTitle.textContent = `${storeName} Dashboard`;

  // Show dashboard
  storeDashboard.style.display = "block";

  // Scroll to dashboard
  storeDashboard.scrollIntoView({ behavior: "smooth" });
});

closeDashboardBtn.addEventListener("click", () => {
  storeDashboard.style.display = "none";
});

// Notification function
function showNotification(message) {
  // Create notification element
  const notification = document.createElement("div");
  notification.style.cssText = `
          position: fixed;
          top: 20px;
          right: 20px;
          background: var(--card-bg);
          color: var(--text-primary);
          padding: 1rem 1.5rem;
          border-radius: var(--border-radius);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
          z-index: 10000;
          border-left: 4px solid var(--accent-color);
          max-width: 300px;
          animation: slideIn 0.3s ease;
        `;

  notification.innerHTML = `
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-bell" style="color: var(--accent-color);"></i>
            <span>${message}</span>
          </div>
        `;

  document.body.appendChild(notification);

  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideOut 0.3s ease";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Add CSS for notification animations
const style = document.createElement("style");
style.textContent = `
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
          from { transform: translateX(0); opacity: 1; }
          to { transform: translateX(100%); opacity: 0; }
        }
      `;
document.head.appendChild(style);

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

console.log("FactoryPrice Seller Settings page loaded successfully!");
