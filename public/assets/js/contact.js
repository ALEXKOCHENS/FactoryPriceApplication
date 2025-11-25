// Sample FAQ data
const faqData = [
  {
    id: 1,
    question: "What are your customer service hours?",
    answer:
      "Our customer service team is available 24/7 through live chat and email. Phone support is available from 8:00 AM to 10:00 PM EAT, Monday through Sunday.",
  },
  {
    id: 2,
    question: "How can I track my order?",
    answer:
      "You can track your order by logging into your account and visiting the 'My Orders' section. You'll also receive email notifications with tracking information at each stage of the delivery process.",
  },
  {
    id: 3,
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for most items. Products must be in original condition with tags attached. Some items like perishable goods and personalized products are not eligible for returns. Please contact our support team to initiate a return.",
  },
  {
    id: 4,
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship to over 50 countries worldwide. International shipping costs and delivery times vary by destination. You can check shipping options and costs during checkout.",
  },
  {
    id: 5,
    question: "How can I become a seller on FactoryPrice?",
    answer:
      "We welcome new sellers! Please visit our Sellers Portal on our website and complete the registration process. Our team will review your application and get back to you within 3-5 business days.",
  },
];

// Sample chat responses
const chatResponses = [
  "I understand. Let me help you with that.",
  "Thanks for providing that information.",
  "I'm checking that for you right now.",
  "Our team is available 24/7 to assist you.",
  "Is there anything else I can help you with?",
  "I'll connect you with a specialist who can better assist with this issue.",
  "Please allow me a moment to look up that information.",
];

// Hero content data
const heroContent = [
  {
    title: "Welcome to FactoryPrice",
    subtitle: "Your one-stop destination for all your shopping needs",
    background:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
  {
    title: "Your Amazing Shopping Mall",
    subtitle: "Discover amazing products from sellers worldwide",
    background:
      "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
  {
    title: "Get in Touch With Us",
    subtitle: "We're here to help and answer any questions you might have",
    background:
      "https://images.unsplash.com/photo-1533750349088-cd871a92f312?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
  {
    title: "We Provide 24/7 Support",
    subtitle: "Our dedicated team is always ready to assist you",
    background:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
  {
    title: "Quality Products, Amazing Prices",
    subtitle: "Experience shopping like never before with FactoryPrice",
    background:
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
];

// State variables
let chatOpen = false;
let currentHeroIndex = 0;

// Theme Toggle Functionality
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const themeLabel = themeToggle.querySelector(".theme-label");

// Check for saved theme preference or default to dark
const savedTheme = localStorage.getItem("theme") || "dark";

// Apply the saved theme on page load
if (savedTheme === "light") {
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

// Initialize the page
document.addEventListener("DOMContentLoaded", function () {
  renderFaqs();
  setupLiveChat();
  setupContactForm();
  setupHeroAnimation();
  setupMobileFooter();
  setupModals();
});

// Setup hero animation
function setupHeroAnimation() {
  const heroBackground = document.getElementById("hero-background");
  const heroTexts = document.querySelectorAll(".hero-text");

  // Set initial background
  heroBackground.style.backgroundImage = `url(${heroContent[0].background})`;

  // Show first text
  heroTexts[0].classList.add("active");
  heroTexts[5].classList.add("active"); // First subtitle

  // Change content every 4 seconds
  setInterval(() => {
    // Hide current text
    heroTexts[currentHeroIndex].classList.remove("active");
    heroTexts[currentHeroIndex + 5].classList.remove("active");

    // Update index
    currentHeroIndex = (currentHeroIndex + 1) % 5;

    // Change background with fade effect
    heroBackground.style.opacity = 0;
    setTimeout(() => {
      heroBackground.style.backgroundImage = `url(${heroContent[currentHeroIndex].background})`;
      heroBackground.style.opacity = 1;
    }, 1000);

    // Show new text
    setTimeout(() => {
      heroTexts[currentHeroIndex].classList.add("active");
      heroTexts[currentHeroIndex + 5].classList.add("active");
    }, 500);
  }, 4000);
}

// Render FAQs
function renderFaqs() {
  const faqList = document.getElementById("faq-list");
  faqList.innerHTML = "";

  faqData.forEach((faq) => {
    const faqItem = document.createElement("div");
    faqItem.className = "faq-item";
    faqItem.innerHTML = `
                            <div class="faq-question">
                                <span class="faq-question-text">${faq.question}</span>
                                <button class="faq-toggle">
                                    <i class="fas fa-chevron-down"></i>
                                </button>
                            </div>
                            <div class="faq-answer">
                                <p>${faq.answer}</p>
                            </div>
                        `;

    const toggleBtn = faqItem.querySelector(".faq-toggle");
    toggleBtn.addEventListener("click", () => {
      faqItem.classList.toggle("active");
    });

    faqList.appendChild(faqItem);
  });
}

// Setup live chat functionality
function setupLiveChat() {
  const chatWindow = document.getElementById("live-chat-window");
  const chatClose = document.getElementById("chat-close");
  const chatBack = document.getElementById("chat-back");
  const chatSend = document.getElementById("chat-send");
  const chatInput = document.getElementById("chat-input");
  const chatMessages = document.getElementById("chat-messages");
  const startChatBtn = document.getElementById("start-chat-btn");

  // Open chat from contact card
  startChatBtn.addEventListener("click", () => {
    chatOpen = true;
    chatWindow.classList.add("active");
    document.body.style.overflow = "hidden";
  });

  // Close chat
  chatClose.addEventListener("click", () => {
    chatOpen = false;
    chatWindow.classList.remove("active");
    document.body.style.overflow = "auto";
  });

  // Back button for mobile
  chatBack.addEventListener("click", () => {
    chatOpen = false;
    chatWindow.classList.remove("active");
    document.body.style.overflow = "auto";
  });

  // Send message
  function sendMessage() {
    const message = chatInput.value.trim();
    if (message) {
      // Add user message
      addMessage(message, "user");
      chatInput.value = "";

      // Simulate bot response after delay
      setTimeout(() => {
        const randomResponse =
          chatResponses[Math.floor(Math.random() * chatResponses.length)];
        addMessage(randomResponse, "bot");

        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 1000);
    }
  }

  chatSend.addEventListener("click", sendMessage);

  chatInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  });
}

// Setup contact form
function setupContactForm() {
  const contactForm = document.getElementById("contact-form");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
      firstName: document.getElementById("first-name").value,
      lastName: document.getElementById("last-name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value,
    };

    // In a real application, this would send the data to a server
    console.log("Form submitted:", formData);

    // Show success message
    alert(
      "Thank you for your message! We have received your inquiry and will respond within 24 hours."
    );

    // Reset form
    contactForm.reset();
  });
}
// Setup mobile footer functionality - FIXED VERSION
function setupMobileFooter() {
  const kebabMenu = document.querySelector(".kebab-menu");
  const kebabDropdown = document.getElementById("kebab-dropdown");

  // Toggle kebab menu
  kebabMenu.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    kebabDropdown.classList.toggle("active");
  });

  // Close kebab menu when clicking elsewhere
  document.addEventListener("click", (e) => {
    if (!kebabMenu.contains(e.target)) {
      kebabDropdown.classList.remove("active");
    }
  });

  // Handle kebab menu links - FIXED NAVIGATION
  const kebabLinks = document.querySelectorAll(".kebab-item[href]");
  kebabLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetHref = link.getAttribute("href");

      // Close the dropdown immediately
      kebabDropdown.classList.remove("active");

      // Navigate to the page after a brief delay
      setTimeout(() => {
        window.location.href = targetHref;
      }, 150);
    });
  });

  // For buttons in kebab menu (like Report Problem and Feedback)
  const kebabButtons = document.querySelectorAll(".kebab-item:not([href])");
  kebabButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      kebabDropdown.classList.remove("active");
    });
  });
}

// Setup modals
function setupModals() {
  // Report Problem Modal
  const reportProblemBtn = document.getElementById("report-problem-btn");
  const reportProblemModal = document.getElementById("report-problem-modal");
  const reportProblemClose = document.getElementById("report-problem-close");
  const reportProblemForm = document.getElementById("report-problem-form");
  const submitReportBtn = document.getElementById("submit-report-btn");

  reportProblemBtn.addEventListener("click", () => {
    reportProblemModal.classList.add("active");
    document.querySelector(".kebab-dropdown").classList.remove("active");
  });

  reportProblemClose.addEventListener("click", () => {
    reportProblemModal.classList.remove("active");
  });

  submitReportBtn.addEventListener("click", () => {
    const name = document.getElementById("problem-name").value;
    const email = document.getElementById("problem-email").value;
    const description = document.getElementById("problem-description").value;

    if (name && email && description) {
      // In a real application, this would send the data to a server
      console.log("Problem report submitted:", {
        name,
        email,
        description,
      });
      alert(
        "Thank you for reporting the problem. We'll look into it right away."
      );
      reportProblemForm.reset();
      reportProblemModal.classList.remove("active");
    } else {
      alert("Please fill in all required fields.");
    }
  });

  // Feedback Modal
  const feedbackBtn = document.getElementById("feedback-btn");
  const feedbackModal = document.getElementById("feedback-modal");
  const feedbackClose = document.getElementById("feedback-close");
  const feedbackForm = document.getElementById("feedback-form");
  const submitFeedbackBtn = document.getElementById("submit-feedback-btn");

  feedbackBtn.addEventListener("click", () => {
    feedbackModal.classList.add("active");
    document.querySelector(".kebab-dropdown").classList.remove("active");
  });

  feedbackClose.addEventListener("click", () => {
    feedbackModal.classList.remove("active");
  });

  submitFeedbackBtn.addEventListener("click", () => {
    const name = document.getElementById("feedback-name").value;
    const email = document.getElementById("feedback-email").value;
    const message = document.getElementById("feedback-message").value;

    if (name && email && message) {
      // In a real application, this would send the data to a server
      console.log("Feedback submitted:", { name, email, message });
      alert("Thank you for your feedback. We appreciate your input!");
      feedbackForm.reset();
      feedbackModal.classList.remove("active");
    } else {
      alert("Please fill in all required fields.");
    }
  });

  // Close modals when clicking on overlay
  const modals = document.querySelectorAll(".modal");
  modals.forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
      }
    });
  });
}

// Add message to chat
function addMessage(text, sender) {
  const chatMessages = document.getElementById("chat-messages");
  const messageDiv = document.createElement("div");
  messageDiv.className = `message ${sender}`;
  messageDiv.textContent = text;
  chatMessages.appendChild(messageDiv);

  // Scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Back to top functionality
document.addEventListener("DOMContentLoaded", function () {
  // Get the back to top button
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
