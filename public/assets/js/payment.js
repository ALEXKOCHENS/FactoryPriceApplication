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

const overlay = document.getElementById("overlay");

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

// Payment Method Button Actions
const paymentButtons = document.querySelectorAll(".btn-primary");

paymentButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const methodTitle =
      this.closest(".payment-method").querySelector(
        ".method-title"
      ).textContent;

    if (this.querySelector(".fa-plus")) {
      // Add Card button - already handled by the modal
    } else if (this.querySelector(".fa-link")) {
      alert(`Connecting to ${methodTitle}...`);
    } else if (this.querySelector(".fa-mobile")) {
      alert(`Connecting to ${methodTitle}...`);
    } else if (this.querySelector(".fa-wallet")) {
      alert(`Setting up ${methodTitle}...`);
    } else if (this.querySelector(".fa-headset")) {
      alert(`Connecting you with our support team...`);
    }
  });
});

// Mobile Footer Kebab Menu
const kebabMenu = document.getElementById("kebab-menu");

// Toggle kebab menu
kebabMenu.addEventListener("click", function (e) {
  e.preventDefault();
  kebabMenu.classList.toggle("active");
});

// Close kebab menu when clicking outside
document.addEventListener("click", function (e) {
  if (!kebabMenu.contains(e.target)) {
    kebabMenu.classList.remove("active");
  }
});

// Modal Functionality
const addCardModal = document.getElementById("add-card-modal");
const paymentSettingsModal = document.getElementById("payment-settings-modal");
const transactionHistoryModal = document.getElementById(
  "transaction-history-modal"
);
const billingInfoModal = document.getElementById("billing-info-modal");
const securityTipsModal = document.getElementById("security-tips-modal");
const learnMoreModal = document.getElementById("learn-more-modal");

// Open modals
document.getElementById("add-card-btn").addEventListener("click", () => {
  addCardModal.classList.add("active");
});

document.getElementById("mobile-add-card").addEventListener("click", () => {
  addCardModal.classList.add("active");
  kebabMenu.classList.remove("active");
});

document
  .getElementById("payment-settings-btn")
  .addEventListener("click", () => {
    paymentSettingsModal.classList.add("active");
    kebabMenu.classList.remove("active");
  });

document
  .getElementById("transaction-history-btn")
  .addEventListener("click", () => {
    transactionHistoryModal.classList.add("active");
    kebabMenu.classList.remove("active");
  });

document.getElementById("billing-info-btn").addEventListener("click", () => {
  billingInfoModal.classList.add("active");
  kebabMenu.classList.remove("active");
});

document.getElementById("security-tips-btn").addEventListener("click", () => {
  securityTipsModal.classList.add("active");
  kebabMenu.classList.remove("active");
});

// Close modals
document.getElementById("close-add-card").addEventListener("click", () => {
  addCardModal.classList.remove("active");
});

document
  .getElementById("close-payment-settings")
  .addEventListener("click", () => {
    paymentSettingsModal.classList.remove("active");
  });

document
  .getElementById("close-transaction-history")
  .addEventListener("click", () => {
    transactionHistoryModal.classList.remove("active");
  });

document.getElementById("close-billing-info").addEventListener("click", () => {
  billingInfoModal.classList.remove("active");
});

document.getElementById("close-security-tips").addEventListener("click", () => {
  securityTipsModal.classList.remove("active");
});

document.getElementById("close-learn-more").addEventListener("click", () => {
  learnMoreModal.classList.remove("active");
});

// Close modals when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === addCardModal) {
    addCardModal.classList.remove("active");
  }
  if (e.target === paymentSettingsModal) {
    paymentSettingsModal.classList.remove("active");
  }
  if (e.target === transactionHistoryModal) {
    transactionHistoryModal.classList.remove("active");
  }
  if (e.target === billingInfoModal) {
    billingInfoModal.classList.remove("active");
  }
  if (e.target === securityTipsModal) {
    securityTipsModal.classList.remove("active");
  }
  if (e.target === learnMoreModal) {
    learnMoreModal.classList.remove("active");
  }
});

// Form submission handlers
document.getElementById("add-card-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Card added successfully!");
  addCardModal.classList.remove("active");
});

document.getElementById("billing-info-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Billing information updated successfully!");
  billingInfoModal.classList.remove("active");
});

// Learn More button functionality
const learnMoreButtons = document.querySelectorAll(
  ".btn-secondary[data-learn-more]"
);

learnMoreButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const method = this.getAttribute("data-learn-more");
    openLearnMoreModal(method);
  });
});

function openLearnMoreModal(method) {
  const titleElement = document.getElementById("learn-more-title");
  const contentElement = document.getElementById("learn-more-content");

  let title = "";
  let content = "";

  switch (method) {
    case "credit-cards":
      title = "Credit & Debit Cards";
      content = `
              <h4>Accepted Card Types</h4>
              <p>We accept all major credit and debit cards including Visa, MasterCard, American Express, and Discover.</p>
              
              <h4>Security Features</h4>
              <ul>
                <li>End-to-end encryption for all transactions</li>
                <li>Tokenization to protect your card details</li>
                <li>3D Secure authentication for added protection</li>
                <li>Real-time fraud monitoring</li>
              </ul>
              
              <h4>Processing Time</h4>
              <p>Card payments are processed instantly. Refunds typically take 5-7 business days to appear on your statement.</p>
              
              <h4>International Cards</h4>
              <p>We accept cards from most countries. Currency conversion is handled automatically at competitive exchange rates.</p>
            `;
      break;

    case "mtn":
      title = "MTN Mobile Money";
      content = `
              <h4>How It Works</h4>
              <p>MTN Mobile Money allows you to make payments directly from your mobile wallet. No bank account or credit card required.</p>
              
              <h4>Setup Process</h4>
              <ol>
                <li>Ensure you have an active MTN Mobile Money account</li>
                <li>Link your MTN account to FactoryPrice</li>
                <li>Authorize transactions using your Mobile Money PIN</li>
              </ol>
              
              <h4>Transaction Limits</h4>
              <ul>
                <li>Daily limit: 1,500,000(UGX)</li>
                <li>Per transaction limit: 600,000(UGX)</li>
                <li>Monthly limit: 15,000,000(UGX)</li>
              </ul>
              
              <h4>Supported Countries</h4>
              <p>Available in all countries where MTN Mobile Money is operational.</p>
            `;
      break;

    case "airtel":
      title = "Airtel Money";
      content = `
              <h4>How It Works</h4>
              <p>Airtel Money enables secure payments directly from your mobile wallet or linked bank account.</p>
              
              <h4>Key Features</h4>
              <ul>
                <li>Instant payment processing</li>
                <li>Secure PIN-based authentication</li>
                <li>Transaction alerts via SMS</li>
                <li>24/7 customer support</li>
              </ul>
              
              <h4>Transaction Limits</h4>
              <ul>
                <li>Daily limit: 900,000(UGX)</li>
                <li>Per transaction limit: 450,000(UGX)</li>
                <li>Monthly limit: 9,000,000(UGX)</li>
              </ul>
              
              <h4>Supported Countries</h4>
              <p>Available in all countries where Airtel Money services are offered.</p>
            `;
      break;

    case "wallet":
      title = "FactoryPrice Wallet";
      content = `
              <h4>What is FactoryPrice Wallet?</h4>
              <p>Our integrated digital wallet allows you to store multiple payment methods and checkout faster with one-click payments.</p>
              
              <h4>Benefits</h4>
              <ul>
                <li>Faster checkout with saved payment methods</li>
                <li>Earn loyalty points on every purchase</li>
                <li>Exclusive member-only discounts</li>
                <li>Enhanced security with tokenization</li>
              </ul>
              
              <h4>How to Set Up</h4>
              <ol>
                <li>Add at least one payment method to your wallet</li>
                <li>Verify your identity with a secure process</li>
                <li>Start earning rewards immediately</li>
              </ol>
              
              <h4>Security Features</h4>
              <ul>
                <li>Biometric authentication options</li>
                <li>Two-factor authentication</li>
                <li>Real-time transaction monitoring</li>
                <li>Zero liability for unauthorized transactions</li>
              </ul>
            `;
      break;
  }

  titleElement.textContent = title;
  contentElement.innerHTML = content;
  learnMoreModal.classList.add("active");
}

// Card number formatting
document.getElementById("card-number").addEventListener("input", function (e) {
  let value = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
  let formattedValue = value.match(/.{1,4}/g)?.join(" ");
  if (formattedValue) {
    e.target.value = formattedValue;
  }
});

// Expiry date formatting
document.getElementById("expiry-date").addEventListener("input", function (e) {
  let value = e.target.value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
  if (value.length >= 2) {
    e.target.value = value.substring(0, 2) + "/" + value.substring(2, 4);
  }
});
