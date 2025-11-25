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

// Live Chat Functionality
const liveChatBtn = document.getElementById("live-chat-btn");
const liveChatWindow = document.getElementById("live-chat-window");
const closeChatBtn = document.getElementById("close-chat");

liveChatBtn.addEventListener("click", () => {
  liveChatWindow.classList.add("active");
  document.body.style.overflow = "hidden";
  // Focus on the chat input when chat opens
  setTimeout(() => {
    document.getElementById("chat-input").focus();
  }, 300);
});

closeChatBtn.addEventListener("click", () => {
  liveChatWindow.classList.remove("active");
  document.body.style.overflow = "";
});

// Chat Functionality
const chatBody = document.getElementById("chat-body");
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("send-btn");

function addMessage(message, isUser = false) {
  const messageDiv = document.createElement("div");
  messageDiv.classList.add("chat-message");
  messageDiv.classList.add(isUser ? "user" : "agent");
  messageDiv.textContent = message;
  chatBody.appendChild(messageDiv);
  chatBody.scrollTop = chatBody.scrollHeight;
}

sendBtn.addEventListener("click", () => {
  const message = chatInput.value.trim();
  if (message) {
    addMessage(message, true);
    chatInput.value = "";

    // Simulate agent response after a short delay
    setTimeout(() => {
      addMessage(
        "Thank you for your message. Our seller support team will respond shortly. In the meantime, is there anything else we can help you with regarding your business?"
      );
    }, 1500);
  }
});

chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendBtn.click();
  }
});

// Email Support Button
const emailSupportBtn = document.getElementById("email-support-btn");
emailSupportBtn.addEventListener("click", () => {
  window.location.href = "mailto:seller@FactoryPricesupport.com";
});

// Call Support Button - Different behavior for mobile vs desktop
const callSupportBtn = document.getElementById("call-support-btn");

// Check if device is mobile
function isMobileDevice() {
  return (
    typeof window.orientation !== "undefined" ||
    navigator.userAgent.indexOf("IEMobile") !== -1
  );
}

callSupportBtn.addEventListener("click", () => {
  if (isMobileDevice()) {
    // On mobile, directly call the number
    window.location.href = "tel:0755038100";
  } else {
    // On desktop, show an alert with the phone number
    alert("Please call our seller support team at: 075 503 8100");
  }
});

// Contact Form Submission
const supportForm = document.getElementById("support-form");

supportForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form data
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const issueType = document.getElementById("issue-type").value;
  const subject = document.getElementById("subject").value;

  // Simulate form submission
  alert(
    `Thank you ${name}! Your support request has been submitted. We'll contact you at ${email} regarding your ${issueType} issue.`
  );

  // Reset form
  supportForm.reset();
});

// Team Member Contact Buttons
const contactButtons = document.querySelectorAll(".contact-btn");

contactButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const memberCard = this.closest(".team-member");
    const memberName = memberCard.querySelector(".member-name").textContent;

    if (this.querySelector(".fa-envelope")) {
      alert(`Opening email composer for ${memberName}...`);
    } else if (this.querySelector(".fa-comment")) {
      alert(`Starting chat with ${memberName}...`);
    }
  });
});

// Knowledge Base Link Interactions
const kbLinks = document.querySelectorAll(".kb-link a");

kbLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const linkText = this.textContent.trim();
    alert(`Loading article: ${linkText}`);
    // In a real application, this would navigate to the article page
  });
});
