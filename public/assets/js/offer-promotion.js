// Sample deals data
const flashDeals = [
  {
    id: 1,
    title: "Smartphone Mega Sale",
    description:
      "Get the latest smartphones at unbelievable prices with up to 40% discount. High-quality devices from top brands with warranty included.",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500&h=400&fit=crop",
    currentPrice: 3500000,
    originalPrice: 5000000,
    discount: 30,
    badge: "HOT DEAL",
    timeLeft: "12:45:30",
    category: "Electronics",
    features: [
      "Latest models available",
      "Free screen protector",
      "1-year warranty",
      "Free delivery",
    ],
  },
  {
    id: 2,
    title: "Fashion Summer Collection",
    description:
      "Refresh your wardrobe with our summer collection at 50% off. Lightweight fabrics and trendy designs perfect for the season.",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&h=400&fit=crop",
    currentPrice: 45000,
    originalPrice: 90000,
    discount: 50,
    badge: "LIMITED",
    timeLeft: "08:20:15",
    category: "Fashion",
    features: [
      "100% cotton materials",
      "Various sizes available",
      "Trendy summer colors",
      "Easy returns",
    ],
  },
  {
    id: 3,
    title: "Home Appliances Bundle",
    description:
      "Complete your kitchen with our premium appliance bundle offer. Save big when you buy multiple items together.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
    currentPrice: 1200000,
    originalPrice: 2000000,
    discount: 40,
    badge: "BUNDLE",
    timeLeft: "23:59:59",
    category: "Home & Kitchen",
    features: [
      "Energy efficient models",
      "2-year warranty",
      "Installation included",
      "Free delivery",
    ],
  },
];

const promotions = [
  {
    id: 4,
    title: "Free Shipping Weekend",
    description:
      "Enjoy free shipping on all orders this weekend. No minimum purchase required! Perfect for trying out our services risk-free.",
    image:
      "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=500&h=400&fit=crop",
    code: "FREESHIP",
    validUntil: "Dec 31, 2023",
    category: "Shipping",
    terms: "Valid for all products. Applies automatically at checkout.",
  },
  {
    id: 5,
    title: "Student Discount",
    description:
      "All students get an extra 15% off on their purchases with valid student ID. Education should be affordable for everyone.",
    image:
      "https://cdn.universityliving.com/files/16904457488091920-x-650.webp",
    code: "STUDENT15",
    validUntil: "Ongoing",
    category: "Discount",
    terms: "Valid student ID required. Can be combined with other offers.",
  },
  {
    id: 6,
    title: "Refer a Friend",
    description:
      "Refer a friend and both get UGX 50,000 off your next purchase. Share the savings with people you care about.",
    image:
      "https://th.bing.com/th/id/R.6f5ab6dbccaba45e1eb75b1d6fbf462f?rik=M75oXmjch80miA&riu=http%3a%2f%2fcdn.shopify.com%2fs%2ffiles%2f1%2f0247%2f6639%2ffiles%2frefer-a-friend.png&ehk=IsI7yGsYLh%2fQVpQk4sxPVCjQ3m8qPe%2f00%2fdBliW21ck%3d&risl=&pid=ImgRaw&r=0",
    code: "REFER50K",
    validUntil: "Dec 15, 2023",
    category: "Referral",
    terms: "Friend must be a new customer. Both parties receive discount.",
  },
  {
    id: 7,
    title: "First Purchase Bonus",
    description:
      "New customers get 20% off on their first order with us. Welcome to the FactoryPrice family!",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&h=400&fit=crop",
    code: "WELCOME20",
    validUntil: "Always",
    category: "New Customer",
    terms:
      "For first-time customers only. Cannot be combined with other offers.",
  },
];

const specialOffers = [
  {
    id: 8,
    title: "Black Friday Early Access",
    description:
      "Get exclusive early access to our Black Friday deals. Shop before everyone else and save up to 70% on selected items. Limited spots available!",
    image:
      "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=500&h=400&fit=crop",
    highlights: [
      "Early access to Black Friday deals",
      "Up to 70% discount on selected items",
      "Free delivery on all orders",
      "Exclusive gift with purchase over UGX 500,000",
    ],
    category: "Seasonal",
    validUntil: "Nov 30, 2023",
    requirements: "Must sign up for early access program.",
  },
  {
    id: 9,
    title: "Premium Member Benefits",
    description:
      "Become a premium member and enjoy exclusive benefits including early access to sales, special discounts, and priority customer support.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=400&fit=crop",
    highlights: [
      "Early access to all sales and promotions",
      "Extra 10% off on all purchases",
      "Free express shipping",
      "Dedicated customer support line",
    ],
    category: "Membership",
    validUntil: "Ongoing",
    requirements: "UGX 50,000 annual membership fee.",
  },
];

// Hero slides data
const heroSlides = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=1200&h=600&fit=crop",
    title: "Black Friday Madness",
    subtitle: "Up to 70% off on all electronics",
    buttonText: "Shop Electronics",
    target: "#electronics",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&h=600&fit=crop",
    title: "Summer Fashion Sale",
    subtitle: "50% off on trending styles",
    buttonText: "Explore Fashion",
    target: "#fashion",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&h=600&fit=crop",
    title: "Home & Kitchen Deals",
    subtitle: "Transform your space with amazing offers",
    buttonText: "Browse Home Goods",
    target: "#home",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1200&h=600&fit=crop",
    title: "Tech Gadgets Bonanza",
    subtitle: "Latest tech at unbeatable prices",
    buttonText: "Discover Tech",
    target: "#tech",
  },
];

// Search suggestions data - combining all deals for search
const searchSuggestions = [
  ...flashDeals.map((deal) => ({ ...deal, type: "flash_deal" })),
  ...promotions.map((promo) => ({ ...promo, type: "promotion" })),
  ...specialOffers.map((offer) => ({ ...offer, type: "special_offer" })),
];

// State variables
let countdownInterval;
let heroSlideInterval;
let currentSlide = 0;
let currentSearchPage = "deals"; // "deals", "results", "detail"
let searchHistory = [];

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

const overlay = document.getElementById("overlay");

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

mobileSearchToggle.addEventListener("click", () => {
  mobileSearchContainer.style.display =
    mobileSearchContainer.style.display === "block" ? "none" : "block";
});

// Initialize the page
document.addEventListener("DOMContentLoaded", function () {
  renderHeroSlides();
  startHeroSlider();
  renderFlashDeals();
  renderPromotions();
  renderSpecialOffers();
  startCountdown();
  setupSearch();

  // Set up newsletter form
  document
    .getElementById("newsletter-form")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      const email = this.querySelector(".newsletter-input").value;
      if (email) {
        alert(
          `Thank you for subscribing with ${email}! You'll receive our latest deals soon.`
        );
        this.reset();
      }
    });

  // Initialize back to top button
  initBackToTop();
});

// Render hero slides
function renderHeroSlides() {
  const heroSlider = document.getElementById("hero-slider");
  const heroIndicators = document.getElementById("hero-indicators");

  heroSlides.forEach((slide, index) => {
    // Create slide
    const slideElement = document.createElement("div");
    slideElement.className = "hero-slide";
    slideElement.innerHTML = `
            <img src="${slide.image}" alt="${slide.title}" class="hero-slide-image">
          `;
    heroSlider.appendChild(slideElement);

    // Create indicator
    const indicator = document.createElement("div");
    indicator.className = `hero-indicator ${index === 0 ? "active" : ""}`;
    indicator.addEventListener("click", () => {
      goToSlide(index);
    });
    heroIndicators.appendChild(indicator);
  });
}

// Start hero slider
function startHeroSlider() {
  heroSlideInterval = setInterval(() => {
    nextSlide();
  }, 5000);
}

// Go to next slide
function nextSlide() {
  currentSlide = (currentSlide + 1) % heroSlides.length;
  updateHeroSlider();
}

// Go to specific slide
function goToSlide(index) {
  currentSlide = index;
  updateHeroSlider();
}

// Update hero slider
function updateHeroSlider() {
  const heroSlider = document.getElementById("hero-slider");
  const indicators = document.querySelectorAll(".hero-indicator");

  heroSlider.style.transform = `translateX(-${currentSlide * 100}%)`;

  indicators.forEach((indicator, index) => {
    if (index === currentSlide) {
      indicator.classList.add("active");
    } else {
      indicator.classList.remove("active");
    }
  });
}

// Setup enhanced search functionality
function setupSearch() {
  const searchInput = document.getElementById("search-input");
  const mobileSearchInput = document.getElementById("mobile-search-input");
  const searchButton = document.querySelector(".search-button");
  const mobileSearchButton = document.querySelector(".mobile-search-button");
  const searchSuggestions = document.getElementById("search-suggestions");
  const mobileSearchSuggestions = document.getElementById(
    "mobile-search-suggestions"
  );

  // Desktop search input
  searchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    if (query.length > 0) {
      showSearchSuggestions(query, searchSuggestions);
    } else {
      searchSuggestions.classList.remove("active");
    }
  });

  // Mobile search input
  mobileSearchInput.addEventListener("input", function () {
    const query = this.value.toLowerCase();
    if (query.length > 0) {
      showSearchSuggestions(query, mobileSearchSuggestions);
    } else {
      mobileSearchSuggestions.classList.remove("active");
    }
  });

  // Enter key support
  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      performSearch(this.value);
      searchSuggestions.classList.remove("active");
    }
  });

  mobileSearchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      performSearch(this.value);
      mobileSearchSuggestions.classList.remove("active");
    }
  });

  // Search button click
  searchButton.addEventListener("click", function () {
    performSearch(searchInput.value);
    searchSuggestions.classList.remove("active");
  });

  mobileSearchButton.addEventListener("click", function () {
    performSearch(mobileSearchInput.value);
    mobileSearchSuggestions.classList.remove("active");
  });

  // Hide suggestions when clicking outside
  document.addEventListener("click", function (e) {
    if (
      !e.target.closest(".search-box") &&
      !e.target.closest(".mobile-search-container")
    ) {
      searchSuggestions.classList.remove("active");
      mobileSearchSuggestions.classList.remove("active");
    }
  });
}

// Show enhanced search suggestions with real-time filtering
function showSearchSuggestions(query, container) {
  const filteredSuggestions = searchSuggestions.filter(
    (suggestion) =>
      suggestion.title.toLowerCase().includes(query) ||
      suggestion.description.toLowerCase().includes(query) ||
      (suggestion.category && suggestion.category.toLowerCase().includes(query))
  );

  container.innerHTML = "";

  if (filteredSuggestions.length > 0) {
    filteredSuggestions.forEach((suggestion) => {
      const suggestionItem = document.createElement("div");
      suggestionItem.className = "suggestion-item";

      let typeBadge = "";
      if (suggestion.type === "promotion") {
        typeBadge = '<span class="suggestion-type promotion">Promotion</span>';
      } else if (suggestion.type === "special_offer") {
        typeBadge =
          '<span class="suggestion-type special-offer">Special Offer</span>';
      }

      suggestionItem.innerHTML = `
              <img src="${suggestion.image}" alt="${
        suggestion.title
      }" class="suggestion-image">
              <div class="suggestion-info">
                <div class="suggestion-title">${suggestion.title}</div>
                <div class="suggestion-description">${
                  suggestion.description
                }</div>
                <div class="suggestion-meta">
                  ${
                    suggestion.currentPrice
                      ? `<span class="suggestion-price">UGX ${suggestion.currentPrice.toLocaleString()}</span>`
                      : ""
                  }
                  ${typeBadge}
                </div>
              </div>
            `;
      suggestionItem.addEventListener("click", () => {
        // Show the detailed view for this suggestion
        showSearchDetail(suggestion);
        // Clear search inputs
        document.getElementById("search-input").value = "";
        document.getElementById("mobile-search-input").value = "";
        // Hide suggestions
        container.classList.remove("active");
      });
      container.appendChild(suggestionItem);
    });
    container.classList.add("active");
  } else {
    container.classList.remove("active");
  }
}

// Show detailed view for a search result
function showSearchDetail(item) {
  // Hide other pages
  document.getElementById("deals-page").style.display = "none";
  document.getElementById("search-results-page").style.display = "none";
  document.getElementById("search-detail-page").style.display = "block";

  // Update navigation history
  searchHistory.push(currentSearchPage);
  currentSearchPage = "detail";

  const detailContainer = document.getElementById("search-detail-container");

  let html = "";

  if (item.type === "promotion") {
    html = `
            <div class="result-detail-view">
              <div class="result-detail-header">
                <img src="${item.image}" alt="${item.title}" class="result-detail-image">
                <div class="result-detail-badge">PROMOTION</div>
              </div>
              <div class="result-detail-content">
                <h1 class="result-detail-title">${item.title}</h1>
                <p class="result-detail-description">${item.description}</p>
                <div class="promo-code">${item.code}</div>
                <div class="result-detail-meta">
                  <div class="meta-item">
                    <span class="meta-label">Valid Until</span>
                    <span class="meta-value">${item.validUntil}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-label">Category</span>
                    <span class="meta-value">${item.category}</span>
                  </div>
                </div>
                <div class="result-detail-actions">
                  <button class="btn btn-primary" onclick="copyPromoCode('${item.code}')">
                    <i class="fas fa-copy"></i> Copy Code
                  </button>
                  <button class="btn btn-secondary" onclick="shareItem(${item.id}, '${item.type}')">
                    <i class="fas fa-share-alt"></i> Share
                  </button>
                </div>
              </div>
            </div>
          `;
  } else if (item.type === "special_offer") {
    let highlightsHTML = "";
    item.highlights.forEach((highlight) => {
      highlightsHTML += `<div class="offer-highlight"><i class="fas fa-check-circle"></i><span>${highlight}</span></div>`;
    });

    html = `
            <div class="result-detail-view">
              <div class="result-detail-header">
                <img src="${item.image}" alt="${item.title}" class="result-detail-image">
                <div class="result-detail-badge">SPECIAL OFFER</div>
              </div>
              <div class="result-detail-content">
                <h1 class="result-detail-title">${item.title}</h1>
                <p class="result-detail-description">${item.description}</p>
                <div class="offer-highlights">
                  ${highlightsHTML}
                </div>
                <div class="result-detail-meta">
                  <div class="meta-item">
                    <span class="meta-label">Valid Until</span>
                    <span class="meta-value">${item.validUntil}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-label">Category</span>
                    <span class="meta-value">${item.category}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-label">Requirements</span>
                    <span class="meta-value">${item.requirements}</span>
                  </div>
                </div>
                <div class="result-detail-actions">
                  <button class="btn btn-primary" onclick="learnMore(${item.id})">
                    Learn More
                  </button>
                  <button class="btn btn-secondary" onclick="shareItem(${item.id}, '${item.type}')">
                    <i class="fas fa-share-alt"></i> Share
                  </button>
                </div>
              </div>
            </div>
          `;
  } else {
    // Flash deal
    let featuresHTML = "";
    if (item.features) {
      item.features.forEach((feature) => {
        featuresHTML += `<div class="offer-highlight"><i class="fas fa-check-circle"></i><span>${feature}</span></div>`;
      });
    }

    html = `
            <div class="result-detail-view">
              <div class="result-detail-header">
                <img src="${item.image}" alt="${
      item.title
    }" class="result-detail-image">
                <div class="result-detail-badge">${item.badge}</div>
              </div>
              <div class="result-detail-content">
                <h1 class="result-detail-title">${item.title}</h1>
                <p class="result-detail-description">${item.description}</p>
                <div class="result-detail-price">
                  <span class="result-current-price">UGX ${item.currentPrice.toLocaleString()}</span>
                  <span class="result-original-price">UGX ${item.originalPrice.toLocaleString()}</span>
                  <span class="result-discount">${item.discount}% OFF</span>
                </div>
                <div class="offer-highlights">
                  ${featuresHTML}
                </div>
                <div class="result-detail-meta">
                  <div class="meta-item">
                    <span class="meta-label">Time Left</span>
                    <span class="meta-value">${item.timeLeft}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-label">Category</span>
                    <span class="meta-value">${item.category}</span>
                  </div>
                </div>
                <div class="result-detail-actions">
                  <button class="btn btn-primary" onclick="viewDeal(${
                    item.id
                  })">
                    <i class="fas fa-shopping-cart"></i> Shop Now
                  </button>
                  <button class="btn btn-secondary" onclick="shareDeal(${
                    item.id
                  })">
                    <i class="fas fa-share-alt"></i> Share
                  </button>
                </div>
              </div>
            </div>
          `;
  }

  detailContainer.innerHTML = html;
}

// Go back from detail view
function goBackFromDetail() {
  const previousPage = searchHistory.pop();
  if (previousPage === "results") {
    showSearchResultsPage();
  } else {
    showDealsPage();
  }
}

// Perform search and show results page
function performSearch(query) {
  if (!query.trim()) return;

  const searchTerm = query.toLowerCase().trim();

  // Search through all deals, promotions, and special offers
  const results = searchSuggestions.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm) ||
      (item.category && item.category.toLowerCase().includes(searchTerm)) ||
      (item.code && item.code.toLowerCase().includes(searchTerm))
  );

  showSearchResults(query, results);
}

// Show search results page
function showSearchResults(query, results) {
  // Hide deals page, show search results page
  document.getElementById("deals-page").style.display = "none";
  document.getElementById("search-results-page").style.display = "block";
  document.getElementById("search-detail-page").style.display = "none";

  // Update navigation history
  searchHistory.push(currentSearchPage);
  currentSearchPage = "results";

  // Update search query display
  document.getElementById("search-query").textContent = query;

  // Show loading state
  document.getElementById("search-loading").style.display = "block";
  document.getElementById("search-results-container").innerHTML = "";

  // Simulate search delay for better UX
  setTimeout(() => {
    document.getElementById("search-loading").style.display = "none";
    renderSearchResults(results, query);
  }, 800);
}

// Render search results
function renderSearchResults(results, query) {
  const container = document.getElementById("search-results-container");
  const resultsCount = document.getElementById("results-count");

  if (results.length === 0) {
    // No results found
    container.innerHTML = `
            <div class="no-results">
              <div class="no-results-icon">
                <i class="fas fa-search"></i>
              </div>
              <h3 class="no-results-title">No results found for "${query}"</h3>
              <p>We couldn't find any deals matching your search. Try these suggestions:</p>
              <div class="no-results-suggestions">
                <ul>
                  <li>Check your spelling and try again</li>
                  <li>Try more general keywords</li>
                  <li>Browse our <a href="#" onclick="showDealsPage()">featured deals</a></li>
                  <li>Check out our <a href="#" onclick="showDealsPage(); document.querySelector('.promotions-grid').scrollIntoView()">special promotions</a></li>
                </ul>
              </div>
            </div>
          `;
    resultsCount.textContent = "0 results found";
  } else {
    // Render results
    resultsCount.textContent = `${results.length} result${
      results.length === 1 ? "" : "s"
    } found`;

    let html = '<div class="search-results-grid">';
    results.forEach((item) => {
      const isPromotion = item.type === "promotion";
      const isSpecialOffer = item.type === "special_offer";

      html += `
              <div class="deal-card" onclick="showSearchDetail(${JSON.stringify(
                item
              ).replace(/"/g, "&quot;")})">
                ${
                  item.badge
                    ? `<div class="deal-badge">${item.badge}</div>`
                    : ""
                }
                ${
                  isPromotion
                    ? `<div class="deal-badge" style="background: #2196F3;">PROMOTION</div>`
                    : ""
                }
                ${
                  isSpecialOffer
                    ? `<div class="deal-badge" style="background: #4CAF50;">SPECIAL OFFER</div>`
                    : ""
                }
                
                <img src="${item.image}" alt="${item.title}" class="deal-image">
                <div class="deal-info">
                  <h3 class="deal-title">${item.title}</h3>
                  <p class="deal-description">${item.description}</p>
                  
                  ${
                    item.currentPrice > 0
                      ? `
                    <div class="deal-price">
                      <span class="current-price">UGX ${item.currentPrice.toLocaleString()}</span>
                      ${
                        item.originalPrice > 0
                          ? `<span class="original-price">UGX ${item.originalPrice.toLocaleString()}</span>`
                          : ""
                      }
                      ${
                        item.discount
                          ? `<span class="discount">${item.discount}% OFF</span>`
                          : ""
                      }
                    </div>
                  `
                      : ""
                  }
                  
                  ${
                    isPromotion
                      ? `
                    <div class="promotion-meta">
                      <span class="promotion-code">${item.code}</span>
                    </div>
                  `
                      : ""
                  }
                  
                  <div class="deal-actions">
                    <button class="btn btn-primary" onclick="event.stopPropagation(); viewItem(${
                      item.id
                    }, '${item.type || "deal"}')">
                      <i class="fas ${
                        isPromotion ? "fa-tag" : "fa-shopping-cart"
                      }"></i> 
                      ${isPromotion ? "Use Code" : "Shop Now"}
                    </button>
                    <button class="btn btn-secondary" onclick="event.stopPropagation(); shareItem(${
                      item.id
                    }, '${item.type || "deal"}')">
                      <i class="fas fa-share-alt"></i> Share
                    </button>
                  </div>
                </div>
              </div>
            `;
    });
    html += "</div>";
    container.innerHTML = html;
  }
}

// Show deals page (main page)
function showDealsPage() {
  document.getElementById("deals-page").style.display = "block";
  document.getElementById("search-results-page").style.display = "none";
  document.getElementById("search-detail-page").style.display = "none";

  // Clear search inputs
  document.getElementById("search-input").value = "";
  document.getElementById("mobile-search-input").value = "";

  // Hide suggestions
  document.getElementById("search-suggestions").classList.remove("active");
  document
    .getElementById("mobile-search-suggestions")
    .classList.remove("active");

  // Reset navigation
  searchHistory = [];
  currentSearchPage = "deals";

  return false;
}

// Show search results page (for navigation)
function showSearchResultsPage() {
  document.getElementById("deals-page").style.display = "none";
  document.getElementById("search-results-page").style.display = "block";
  document.getElementById("search-detail-page").style.display = "none";

  currentSearchPage = "results";
}

// Render flash deals
function renderFlashDeals() {
  const flashDealsGrid = document.getElementById("flash-deals-grid");
  flashDealsGrid.innerHTML = "";

  flashDeals.forEach((deal) => {
    const dealCard = document.createElement("div");
    dealCard.className = "deal-card";
    dealCard.addEventListener("click", () => {
      showSearchDetail({ ...deal, type: "flash_deal" });
    });

    dealCard.innerHTML = `
                    <div class="deal-badge">${deal.badge}</div>
                    <img src="${deal.image}" alt="${
      deal.title
    }" class="deal-image">
                    <div class="deal-info">
                        <h3 class="deal-title">${deal.title}</h3>
                        <p class="deal-description">${deal.description}</p>
                        <div class="deal-price">
                            <span class="current-price">UGX ${deal.currentPrice.toLocaleString()}</span>
                            <span class="original-price">UGX ${deal.originalPrice.toLocaleString()}</span>
                            <span class="discount">${deal.discount}% OFF</span>
                        </div>
                        <div class="deal-actions">
                            <button class="btn btn-primary" onclick="event.stopPropagation(); viewDeal(${
                              deal.id
                            })">
                                <i class="fas fa-shopping-cart"></i> Shop Now
                            </button>
                            <button class="btn btn-secondary" onclick="event.stopPropagation(); shareDeal(${
                              deal.id
                            })">
                                <i class="fas fa-share-alt"></i> Share
                            </button>
                        </div>
                    </div>
                `;
    flashDealsGrid.appendChild(dealCard);
  });
}

// Render promotions
function renderPromotions() {
  const promotionsGrid = document.getElementById("promotions-grid");
  promotionsGrid.innerHTML = "";

  promotions.forEach((promotion) => {
    const promotionCard = document.createElement("div");
    promotionCard.className = "promotion-card";
    promotionCard.addEventListener("click", () => {
      showSearchDetail({ ...promotion, type: "promotion" });
    });

    promotionCard.innerHTML = `
                    <img src="${promotion.image}" alt="${promotion.title}" class="promotion-image">
                    <div class="promotion-content">
                        <h3 class="promotion-title">${promotion.title}</h3>
                        <p class="promotion-description">${promotion.description}</p>
                        <div class="promotion-meta">
                            <span class="promotion-date">Valid until: ${promotion.validUntil}</span>
                            <span class="promotion-code">${promotion.code}</span>
                        </div>
                        <button class="btn btn-primary" onclick="event.stopPropagation(); copyPromoCode('${promotion.code}')">
                            <i class="fas fa-copy"></i> Copy Code
                        </button>
                    </div>
                `;
    promotionsGrid.appendChild(promotionCard);
  });
}

// Render special offers
function renderSpecialOffers() {
  const offersContainer = document.getElementById("offers-container");
  offersContainer.innerHTML = "";

  specialOffers.forEach((offer) => {
    const offerCard = document.createElement("div");
    offerCard.className = "offer-card";
    offerCard.addEventListener("click", () => {
      showSearchDetail({ ...offer, type: "special_offer" });
    });

    let highlightsHTML = "";
    offer.highlights.forEach((highlight) => {
      highlightsHTML += `
                        <div class="offer-highlight">
                            <i class="fas fa-check-circle"></i>
                            <span>${highlight}</span>
                        </div>
                    `;
    });

    offerCard.innerHTML = `
                    <img src="${offer.image}" alt="${offer.title}" class="offer-image">
                    <div class="offer-content">
                        <h3 class="offer-title">${offer.title}</h3>
                        <p class="offer-description">${offer.description}</p>
                        <div class="offer-highlights">
                            ${highlightsHTML}
                        </div>
                        <button class="btn btn-primary" onclick="event.stopPropagation(); learnMore(${offer.id})">
                            Learn More
                        </button>
                    </div>
                `;
    offersContainer.appendChild(offerCard);
  });
}

// Start countdown timer
function startCountdown() {
  // Set the countdown to 12 hours from now
  let countdownTime = 12 * 60 * 60; // 12 hours in seconds

  countdownInterval = setInterval(() => {
    countdownTime--;

    if (countdownTime <= 0) {
      clearInterval(countdownInterval);
      // Reset countdown or fetch new deals
      countdownTime = 12 * 60 * 60;
    }

    const hours = Math.floor(countdownTime / 3600);
    const minutes = Math.floor((countdownTime % 3600) / 60);
    const seconds = countdownTime % 60;

    document.getElementById("countdown-hours").textContent = hours
      .toString()
      .padStart(2, "0");
    document.getElementById("countdown-minutes").textContent = minutes
      .toString()
      .padStart(2, "0");
    document.getElementById("countdown-seconds").textContent = seconds
      .toString()
      .padStart(2, "0");
  }, 1000);
}

// View deal function
function viewDeal(dealId) {
  const deal = flashDeals.find((d) => d.id === dealId);
  if (!deal) return;

  // In a real application, this would redirect to the product page
  alert(`Redirecting to ${deal.title} product page...`);
}

// Share deal function
function shareDeal(dealId) {
  const deal = flashDeals.find((d) => d.id === dealId);
  if (!deal) return;

  // In a real application, this would open a share dialog
  if (navigator.share) {
    navigator
      .share({
        title: deal.title,
        text: `Check out this amazing deal: ${deal.title} - ${deal.discount}% OFF!`,
        url: window.location.href,
      })
      .catch((error) => console.log("Error sharing:", error));
  } else {
    // Fallback for browsers that don't support Web Share API
    alert(`Share this deal: ${deal.title} - ${deal.discount}% OFF!`);
  }
}

// Copy promo code function
function copyPromoCode(code) {
  navigator.clipboard
    .writeText(code)
    .then(() => {
      alert(`Promo code ${code} copied to clipboard!`);
    })
    .catch((err) => {
      console.error("Failed to copy: ", err);
      alert("Failed to copy promo code. Please try again.");
    });
}

// Learn more function
function learnMore(offerId) {
  const offer = specialOffers.find((o) => o.id === offerId);
  if (!offer) return;

  // In a real application, this would show more details or redirect
  alert(`More details about: ${offer.title}\n\n${offer.description}`);
}

// Enhanced view item function
function viewItem(itemId, type) {
  let item;
  if (type === "promotion") {
    item = promotions.find((p) => p.id === itemId);
  } else if (type === "special_offer") {
    item = specialOffers.find((o) => o.id === itemId);
  } else {
    item = flashDeals.find((d) => d.id === itemId);
  }

  if (item) {
    // In a real application, this would redirect to the actual product page
    alert(
      `Redirecting to ${item.title} details page...\n\nIn a real application, this would navigate to the actual product page with full details.`
    );
  }
}

// Enhanced share function
function shareItem(itemId, type) {
  let item;
  if (type === "promotion") {
    item = promotions.find((p) => p.id === itemId);
  } else if (type === "special_offer") {
    item = specialOffers.find((o) => o.id === itemId);
  } else {
    item = flashDeals.find((d) => d.id === itemId);
  }

  if (!item) return;

  const shareText = `Check out this amazing deal: ${item.title} - ${item.description}`;

  if (navigator.share) {
    navigator
      .share({
        title: item.title,
        text: shareText,
        url: window.location.href,
      })
      .catch((error) => console.log("Error sharing:", error));
  } else {
    // Fallback
    alert(`Share this deal: ${shareText}`);
  }
}

// Back to top functionality
function initBackToTop() {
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
}
