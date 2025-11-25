// Sample FAQ data
const faqData = [
  {
    id: 1,
    question: "How can I track my order?",
    answer:
      "You can track your order by logging into your account and visiting the 'My Orders' section. Alternatively, you can use the tracking number sent to your email to track your package on the carrier's website.",
    category: "orders",
  },
  {
    id: 2,
    question: "What payment methods do you accept?",
    answer:
      "We accept various payment methods including credit/debit cards (Visa, MasterCard, American Express), mobile money (MTN, Airtel), bank transfers, and PayPal for international orders.",
    category: "payments",
  },
  {
    id: 3,
    question: "How long does shipping take?",
    answer:
      "Shipping times vary depending on your location. Standard shipping within Kampala takes 1-2 business days, upcountry deliveries take 3-5 business days, and international shipping can take 7-14 business days.",
    category: "shipping",
  },
  {
    id: 4,
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy for most items. Products must be in original condition with tags attached. Some items like perishable goods and personalized products are not eligible for returns.",
    category: "returns",
  },
  {
    id: 5,
    question: "Can I change or cancel my order?",
    answer:
      "You can change or cancel your order within 1 hour of placing it. After that, the order enters processing and cannot be modified. Please contact our support team immediately if you need to make changes.",
    category: "orders",
  },
  {
    id: 6,
    question: "Do you offer international shipping?",
    answer:
      "Yes, we ship to over 50 countries worldwide. International shipping costs and delivery times vary by destination. You can check shipping options during checkout.",
    category: "shipping",
  },
  {
    id: 7,
    question: "How do I create an account?",
    answer:
      "Click on the 'Account' icon in the top right corner and select 'Register'. You'll need to provide your email address, create a password, and verify your email to complete registration.",
    category: "account",
  },
  {
    id: 8,
    question: "What should I do if I receive a damaged item?",
    answer:
      "If you receive a damaged item, please contact our support team within 48 hours of delivery. Provide photos of the damaged product and packaging, and we'll arrange for a replacement or refund.",
    category: "returns",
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

// State variables
let currentFaqCategory = "all";
let chatOpen = false;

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

overlay.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
});

// Mobile Search Toggle
const mobileSearchToggle = document.getElementById("mobile-search-toggle");
const mobileSearchContainer = document.getElementById(
  "mobile-search-container"
);

// mobileSearchToggle.addEventListener("click", () => {
//   mobileSearchContainer.style.display =
//     mobileSearchContainer.style.display === "block" ? "none" : "block";
// });

// Initialize the page
document.addEventListener("DOMContentLoaded", function () {
  renderFaqs();
  setupFaqFilters();
  setupLiveChat();
  setupTextRotation();
  setupSearchFunctionality();

  // Set up header search
  // document
  //   .querySelector(".search-button")
  //   .addEventListener("click", function () {
  //     const query = document.querySelector(".search-input").value;
  //     if (query) {
  //       searchHelp(query);
  //     }
  //   });
});

// Render FAQs
function renderFaqs(filteredFaqs = null) {
  const faqList = document.getElementById("faq-list");
  faqList.innerHTML = "";

  const faqsToRender =
    filteredFaqs ||
    (currentFaqCategory === "all"
      ? faqData
      : faqData.filter((faq) => faq.category === currentFaqCategory));

  if (faqsToRender.length === 0) {
    faqList.innerHTML =
      '<p class="no-results">No FAQs found matching your search.</p>';
    return;
  }

  faqsToRender.forEach((faq) => {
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

// Setup FAQ category filters
function setupFaqFilters() {
  const categoryBtns = document.querySelectorAll(".faq-category-btn");

  categoryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Remove active class from all buttons
      categoryBtns.forEach((b) => b.classList.remove("active"));
      // Add active class to clicked button
      btn.classList.add("active");
      // Update current category
      currentFaqCategory = btn.getAttribute("data-category");
      // Re-render FAQs
      renderFaqs();
    });
  });
}

// Setup live chat functionality
function setupLiveChat() {
  const chatBtn = document.getElementById("live-chat-btn");
  const chatWindow = document.getElementById("live-chat-window");
  const chatClose = document.getElementById("chat-close");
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

// Setup text rotation in hero section
function setupTextRotation() {
  const texts = document.querySelectorAll(".rotating-text");
  let currentIndex = 0;

  // Hide all texts initially except the first one
  texts.forEach((text, index) => {
    if (index !== 0) {
      text.classList.remove("active");
    }
  });

  // Rotate texts every 1.5 seconds
  setInterval(() => {
    texts[currentIndex].classList.remove("active");
    currentIndex = (currentIndex + 1) % texts.length;
    texts[currentIndex].classList.add("active");
  }, 1500);
}

// Setup search functionality
function setupSearchFunctionality() {
  const searchInput = document.getElementById("help-search-input");
  const searchButton = document.getElementById("help-search-button");

  searchButton.addEventListener("click", () => {
    performSearch(searchInput.value);
  });

  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      performSearch(searchInput.value);
    }
  });
}

// Perform search and filter FAQs
function performSearch(query) {
  if (!query.trim()) {
    renderFaqs();
    return;
  }

  const searchTerm = query.toLowerCase();
  const filteredFaqs = faqData.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchTerm) ||
      faq.answer.toLowerCase().includes(searchTerm) ||
      faq.category.toLowerCase().includes(searchTerm)
  );

  // Update category buttons to show which category has results
  const categoryBtns = document.querySelectorAll(".faq-category-btn");
  categoryBtns.forEach((btn) => {
    const category = btn.getAttribute("data-category");
    const hasResults =
      category === "all" ||
      filteredFaqs.some((faq) => faq.category === category);

    if (hasResults) {
      btn.style.opacity = "1";
    } else {
      btn.style.opacity = "0.5";
    }
  });

  renderFaqs(filteredFaqs);

  // Scroll to FAQ section if not visible
  document.getElementById("faq-list").scrollIntoView({ behavior: "smooth" });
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
