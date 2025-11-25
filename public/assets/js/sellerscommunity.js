// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");
const mobileThemeToggle = document.getElementById("mobile-theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const themeLabel = themeToggle.querySelector(".theme-label");

// Check for saved theme preference or default to dark
const savedTheme = localStorage.getItem("theme") || "dark";

// Apply the saved theme on page load
// if (savedTheme === "light") {
//   document.body.classList.add("light-theme");
//   themeIcon.classList.remove("fa-moon");
//   themeIcon.classList.add("fa-sun");
//   themeLabel.textContent = "Light";
// }

function toggleTheme() {
  document.body.classList.toggle("light-theme");

  if (document.body.classList.contains("light-theme")) {
    themeLabel.textContent = "Light";
    localStorage.setItem("theme", "light");
  } else {
    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");
    themeLabel.textContent = "Dark";
    localStorage.setItem("theme", "dark");
  }
}

themeToggle.addEventListener("click", toggleTheme);
mobileThemeToggle.addEventListener("click", toggleTheme);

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
  document.body.style.overflow = "auto";
});

overlay.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
});

// Modal Functions
function openChatModal(sellerName) {
  document.getElementById("chat-seller-name").textContent = sellerName;
  document.getElementById("chat-modal").classList.add("active");
}

function closeChatModal() {
  document.getElementById("chat-modal").classList.remove("active");
}

// Connection Request with Spinner
function sendConnectionRequest(buttonId) {
  const button = document.getElementById(buttonId);
  const btnText = button.querySelector(".btn-text");

  // Show spinner
  button.classList.add("btn-spinner");
  btnText.innerHTML = '<i class="fas fa-user-plus"></i> Connecting';

  // Simulate API call
  setTimeout(() => {
    // Show success state
    button.classList.remove("btn-spinner", "btn-secondary");
    button.classList.add("btn-success");
    btnText.innerHTML = '<i class="fas fa-check"></i> Connected';
    button.disabled = true;

    // Reset after 3 seconds (optional)
    setTimeout(() => {
      button.classList.remove("btn-success");
      button.classList.add("btn-secondary");
      btnText.innerHTML = '<i class="fas fa-user-plus"></i> Connect';
      button.disabled = false;
    }, 3000);
  }, 2000);
}

// Chat Functions
function sendMessage() {
  const input = document.getElementById("chat-input");
  const message = input.value.trim();

  if (message) {
    const messagesContainer = document.getElementById("chat-messages");
    const newMessage = document.createElement("div");
    newMessage.className = "message sent";
    newMessage.innerHTML = `
                    ${message}
                    <div class="message-time">${getCurrentTime()}</div>
                `;
    messagesContainer.appendChild(newMessage);
    input.value = "";

    // Auto reply after 1 second
    setTimeout(() => {
      const autoReply = document.createElement("div");
      autoReply.className = "message received";
      autoReply.innerHTML = `
                        Thanks for your message! I'll get back to you shortly.
                        <div class="message-time">${getCurrentTime()}</div>
                    `;
      messagesContainer.appendChild(autoReply);
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);

    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
}

// Community Chat Functions
function sendCommunityMessage() {
  const input = document.getElementById("community-chat-input");
  const message = input.value.trim();

  if (message) {
    const messagesContainer = document.getElementById(
      "community-chat-messages"
    );
    const newMessage = document.createElement("div");
    newMessage.className = "message sent";
    newMessage.innerHTML = `
                    ${message}
                    <div class="message-time">${getCurrentTime()}</div>
                `;
    messagesContainer.appendChild(newMessage);
    input.value = "";
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }
}

// Chat room switching
document.querySelectorAll(".chat-room").forEach((room) => {
  room.addEventListener("click", function () {
    // Remove active class from all rooms
    document
      .querySelectorAll(".chat-room")
      .forEach((r) => r.classList.remove("active"));
    // Add active class to clicked room
    this.classList.add("active");

    // In a real app, you would load the appropriate chat history here
    const roomName = this.getAttribute("data-room");
    // For demo, we'll just show a message
    const messagesContainer = document.getElementById(
      "community-chat-messages"
    );
    messagesContainer.innerHTML = `
                    <div class="message received">
                        Welcome to the ${
                          this.querySelector(".chat-room-name").textContent
                        } room!
                        <div class="message-time">${getCurrentTime()}</div>
                    </div>
                `;
  });
});

function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Close modals when clicking outside
window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    closeChatModal();
  }
});

// Allow sending message with Enter key
document.getElementById("chat-input").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

document
  .getElementById("community-chat-input")
  .addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendCommunityMessage();
    }
  });
