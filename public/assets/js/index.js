// =============================================
// SAMPLE DATA - PRODUCTS, CATEGORIES, TESTIMONIALS
// =============================================

// Sample categories data with multiple images for carousel
const categories = [
  {
    name: "Electronics",
    images: [
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    count: "1250 products", // This would be dynamic in a real app
  },
  {
    name: "Fashion",
    images: [
      "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1485231183945-fffde7cb39ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1558769132-cb25c5d096f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    count: "980 products",
  },
  {
    name: "Home & Kitchen",
    images: [
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    count: "750 products",
  },
  {
    name: "Beauty & Health",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1570194065650-7405c4eff7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1594736797933-d0b64c69516d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    count: "620 products",
  },
  {
    name: "Sports & Fitness",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1536922246289-88c42f957773?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1549060279-7e168fce7090?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    count: "430 products",
  },
  {
    name: "Books & Stationery",
    images: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    ],
    count: "890 products",
  },
];

// Extended product data with multiple images
const productsData = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    category: "Electronics",
    price: 120000,
    originalPrice: 150000,
    rating: 4.4,
    brand: "SoundMax",
    color: "Black",
    size: "One Size",
    discount: 20,
    warranty: "1 year",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "High-quality wireless headphones with noise cancellation. Perfect for music lovers and professionals who need clear audio.",
    features: [
      "Noise Cancellation",
      "30hr Battery",
      "Wireless",
      "Built-in Mic",
    ],
    sizes: ["One Size"],
    colors: ["Black", "White", "Blue"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
  },
  {
    id: 2,
    name: "Smart Fitness Watch",
    category: "Electronics",
    price: 250000,
    originalPrice: 300000,
    rating: 4.6,
    brand: "FitTech",
    color: "Black",
    size: "Standard",
    discount: 17,
    warranty: "2 years",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1544117519-31a4b719223d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Advanced fitness tracker with heart rate monitoring, GPS, and waterproof design.",
    features: [
      "Heart Rate Monitor",
      "GPS Tracking",
      "Waterproof",
      "Sleep Tracking",
    ],
    sizes: ["Small", "Medium", "Large"],
    colors: ["Black", "Silver", "Rose Gold"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
  },
  {
    id: 3,
    name: "Men's Casual T-Shirt",
    category: "Fashion",
    price: 35000,
    originalPrice: 50000,
    rating: 4.2,
    brand: "Nike",
    color: "Black",
    size: "M",
    discount: 30,
    warranty: "No warranty",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Comfortable cotton T-shirt for everyday wear. Available in multiple colors and sizes.",
    features: [
      "100% Cotton",
      "Machine Washable",
      "Breathable",
      "Multiple Colors",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White", "Blue", "Gray"],
    isFeatured: false,
    isTrending: true,
    isBestSeller: true,
  },
  {
    id: 4,
    name: "Women's Summer Dress",
    category: "Fashion",
    price: 85000,
    originalPrice: 120000,
    rating: 4.5,
    brand: "Zara",
    color: "Red",
    size: "L",
    discount: 29,
    warranty: "No warranty",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Lightweight summer dress perfect for warm weather. Flowy design with comfortable fit.",
    features: [
      "Lightweight Fabric",
      "Comfortable Fit",
      "Machine Washable",
      "Multiple Colors",
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Red", "Blue", "Yellow", "Pink"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: false,
  },
  {
    id: 5,
    name: "Ceramic Plant Pot Set",
    category: "Home & Kitchen",
    price: 75000,
    originalPrice: 100000,
    rating: 4.7,
    brand: "HomeDecor",
    color: "Terracotta",
    size: "Set of 3",
    discount: 25,
    warranty: "6 months",
    shippedFrom: "Jinja",
    images: [
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1487070183336-b863dc1dc42a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Beautiful set of ceramic plant pots in various sizes. Perfect for indoor plants.",
    features: [
      "Ceramic Material",
      "Drainage Holes",
      "Set of 3",
      "Various Sizes",
    ],
    sizes: ["Small", "Medium", "Large"],
    colors: ["Terracotta", "White", "Gray"],
    isFeatured: true,
    isTrending: false,
    isBestSeller: true,
  },
  {
    id: 6,
    name: "Kitchen Mixer Grinder",
    category: "Home & Kitchen",
    price: 85000,
    originalPrice: 120000,
    rating: 4.3,
    brand: "Prestige",
    color: "Silver",
    size: "750W",
    discount: 29,
    warranty: "2 years",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Powerful mixer grinder for all your kitchen needs. Multiple speed settings and durable blades.",
    features: [
      "750W Motor",
      "Stainless Steel Jars",
      "Multiple Speeds",
      "Safety Lock",
    ],
    sizes: ["500W", "750W", "1000W"],
    colors: ["Silver", "Black", "Red"],
    isFeatured: true,
    isTrending: false,
    isBestSeller: false,
  },
  {
    id: 7,
    name: "Laptop Backpack",
    category: "Fashion",
    price: 45000,
    originalPrice: 60000,
    rating: 4.4,
    brand: "UrbanGear",
    color: "Gray",
    size: "15 inch",
    discount: 25,
    warranty: "1 year",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1581605405669-fcdf81165afa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Durable laptop backpack with multiple compartments and padded laptop sleeve.",
    features: [
      "Padded Laptop Sleeve",
      "Multiple Compartments",
      "Water Resistant",
      "Ergonomic Straps",
    ],
    sizes: ["13 inch", "15 inch", "17 inch"],
    colors: ["Gray", "Black", "Blue"],
    isFeatured: false,
    isTrending: true,
    isBestSeller: true,
  },
  {
    id: 8,
    name: "Smartphone X1",
    category: "Electronics",
    price: 850000,
    originalPrice: 1000000,
    rating: 4.8,
    brand: "TechPro",
    color: "Midnight Black",
    size: "128GB",
    discount: 15,
    warranty: "1 year",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Latest smartphone with advanced camera system, fast processor and long battery life.",
    features: ["Triple Camera", "128GB Storage", "5G Ready", "Fast Charging"],
    sizes: ["64GB", "128GB", "256GB"],
    colors: ["Midnight Black", "Ocean Blue", "Pearl White"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
  },
  {
    id: 9,
    name: "Running Shoes",
    category: "Sports & Fitness",
    price: 120000,
    originalPrice: 150000,
    rating: 4.6,
    brand: "RunMax",
    color: "Blue",
    size: "42",
    discount: 20,
    warranty: "6 months",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Professional running shoes with advanced cushioning and breathable material.",
    features: [
      "Advanced Cushioning",
      "Breathable Material",
      "Durable Sole",
      "Multiple Sizes",
    ],
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["Blue", "Black", "Red", "White"],
    isFeatured: false,
    isTrending: true,
    isBestSeller: true,
  },
  {
    id: 10,
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 80000,
    originalPrice: 100000,
    rating: 4.3,
    brand: "SoundBuds",
    color: "White",
    size: "One Size",
    discount: 20,
    warranty: "1 year",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1590658165737-15a047b8b5e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1590658165737-15a047b8b5e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "True wireless earbuds with crystal clear sound and long battery life.",
    features: [
      "True Wireless",
      "24hr Battery",
      "Noise Isolation",
      "Touch Controls",
    ],
    sizes: ["One Size"],
    colors: ["White", "Black", "Blue"],
    isFeatured: true,
    isTrending: false,
    isBestSeller: false,
  },
  {
    id: 11,
    name: "Office Chair",
    category: "Home & Kitchen",
    price: 150000,
    originalPrice: 200000,
    rating: 4.5,
    brand: "ComfortPro",
    color: "Black",
    size: "Standard",
    discount: 25,
    warranty: "2 years",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1505798577917-a65157d3320a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Ergonomic office chair with lumbar support and adjustable height.",
    features: [
      "Ergonomic Design",
      "Lumbar Support",
      "Adjustable Height",
      "Swivel Base",
    ],
    sizes: ["Standard"],
    colors: ["Black", "Gray", "Blue"],
    isFeatured: true,
    isTrending: false,
    isBestSeller: true,
  },
  {
    id: 12,
    name: "Skincare Set",
    category: "Beauty & Health",
    price: 65000,
    originalPrice: 90000,
    rating: 4.7,
    brand: "GlowCare",
    color: "Natural",
    size: "Set of 5",
    discount: 28,
    warranty: "No warranty",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1570194065650-7405c4eff7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Complete skincare set with cleanser, toner, serum, moisturizer and sunscreen.",
    features: [
      "Complete Set",
      "Natural Ingredients",
      "All Skin Types",
      "Dermatologist Tested",
    ],
    sizes: ["Set of 5"],
    colors: ["Natural"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: false,
  },
  {
    id: 13,
    name: "Yoga Mat",
    category: "Sports & Fitness",
    price: 35000,
    originalPrice: 50000,
    rating: 4.4,
    brand: "FlexiMat",
    color: "Purple",
    size: "Standard",
    discount: 30,
    warranty: "1 year",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description:
      "Non-slip yoga mat with excellent cushioning and carrying strap.",
    features: [
      "Non-Slip Surface",
      "Excellent Cushioning",
      "Carrying Strap",
      "Eco-Friendly",
    ],
    sizes: ["Standard", "Extra Long"],
    colors: ["Purple", "Blue", "Green", "Pink"],
    isFeatured: false,
    isTrending: true,
    isBestSeller: true,
  },
];

// Sample testimonials data
const testimonials = [
  {
    text: "FactoryPrice has completely transformed my shopping experience. The quality of products and customer service is exceptional!",
    author: "Sarah Johnson",
    role: "Frequent Shopper",
    avatar: "https://randomuser.me/api/portraits/women/32.jpg",
  },
  {
    text: "I've been using FactoryPrice for over a year now, and I'm always impressed with their fast delivery and amazing deals.",
    author: "Michael Chen",
    role: "Premium Member",
    avatar: "https://randomuser.me/api/portraits/men/54.jpg",
  },
  {
    text: "The variety of products available on FactoryPrice is incredible. I can find everything I need in one place!",
    author: "Emma Wilson",
    role: "Verified Buyer",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    text: "As a small business owner, FactoryPrice has helped me reach more customers than I ever thought possible. Highly recommended!",
    author: "David Rodriguez",
    role: "FactoryPrice Seller",
    avatar: "https://randomuser.me/api/portraits/men/36.jpg",
  },
];

// =============================================
// STATE VARIABLES
// =============================================
let cart = [];
let wishlist = [];
let currentSlide = 0;
let currentPromoSlide = 0;
let currentTestimonial = 0;
let slideInterval;
let promoSlideInterval;
let testimonialInterval;
let mobileTestimonialInterval;

// =============================================
// DOM ELEMENTS
// =============================================
const themeToggle = document.getElementById("theme-toggle");
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
const closeMenu = document.getElementById("close-menu");
const overlay = document.getElementById("overlay");
const mobileSearchToggle = document.getElementById("mobile-search-toggle");
const mobileSearchContainer = document.getElementById(
  "mobile-search-container"
);
const productModal = document.getElementById("product-modal");
const closeProductModal = document.getElementById("close-product-modal");
const authModal = document.getElementById("auth-modal");
const closeAuthModal = document.getElementById("close-auth-modal");
const cartModal = document.getElementById("cart-modal");
const closeCartModal = document.getElementById("close-cart-modal");
const wishlistModal = document.getElementById("wishlist-modal");
const closeWishlistModal = document.getElementById("close-wishlist-modal");
const desktopLoginBtn = document.getElementById("desktop-login-btn");
const desktopRegisterBtn = document.getElementById("desktop-register-btn");
const cartIcon = document.getElementById("cart-icon");
const wishlistIcon = document.getElementById("wishlist-icon");
const mobileLoginLink = document.getElementById("mobile-login-link");
const mobileRegisterLink = document.getElementById("mobile-register-link");
const mobileCartLink = document.getElementById("mobile-cart-link");
const mobileWishlistLink = document.getElementById("mobile-wishlist-link");
// UPDATED: Removed mobileFooterAccount reference since we're now linking directly to useracc.html
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const mobileSearchInput = document.getElementById("mobile-search-input");
const mobileSearchButton = document.getElementById("mobile-search-button");
const searchResults = document.getElementById("search-results");
const mobileSearchResults = document.getElementById("mobile-search-results");
const loadingOverlay = document.getElementById("loading-overlay");
const loadingText = document.getElementById("loading-text");
const checkoutBtn = document.getElementById("checkout-btn");
const continueShoppingBtn = document.getElementById("continue-shopping-btn");

// =============================================
// THEME TOGGLE FUNCTIONALITY
// =============================================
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

// =============================================
// MOBILE MENU FUNCTIONALITY
// =============================================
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

// =============================================
// MOBILE SEARCH TOGGLE
// =============================================
mobileSearchToggle.addEventListener("click", () => {
  const isVisible = mobileSearchContainer.style.display === "block";
  mobileSearchContainer.style.display = isVisible ? "none" : "block";
  if (!isVisible) {
    mobileSearchInput.focus();
  }
});

// =============================================
// MODAL FUNCTIONALITY
// =============================================
function openModal(modal) {
  modal.classList.add("active");
  overlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal(modal) {
  modal.classList.remove("active");
  overlay.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Close modals when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === overlay) {
    closeModal(productModal);
    closeModal(authModal);
    closeModal(cartModal);
    closeModal(wishlistModal);
    mobileSearchContainer.style.display = "none";
  }
});

// Event listeners for modals
closeProductModal.addEventListener("click", () => closeModal(productModal));
closeAuthModal.addEventListener("click", () => closeModal(authModal));
closeCartModal.addEventListener("click", () => closeModal(cartModal));
closeWishlistModal.addEventListener("click", () => closeModal(wishlistModal));

// =============================================
// AUTH MODAL TRIGGERS
// =============================================
desktopLoginBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openModal(authModal);
  switchAuthTab("login");
});

desktopRegisterBtn.addEventListener("click", (e) => {
  e.preventDefault();
  openModal(authModal);
  switchAuthTab("signup");
});

mobileLoginLink.addEventListener("click", (e) => {
  e.preventDefault();
  openModal(authModal);
  switchAuthTab("login");
  closeModal(mobileMenu);
});

mobileRegisterLink.addEventListener("click", (e) => {
  e.preventDefault();
  openModal(authModal);
  switchAuthTab("signup");
  closeModal(mobileMenu);
});

// UPDATED: Removed mobileFooterAccount event listener since we're now linking directly to useracc.html

// =============================================
// CART AND WISHLIST MODAL TRIGGERS
// =============================================
cartIcon.addEventListener("click", (e) => {
  e.preventDefault();
  openModal(cartModal);
  renderCart();
});

wishlistIcon.addEventListener("click", (e) => {
  e.preventDefault();
  openModal(wishlistModal);
  renderWishlist();
});

mobileCartLink.addEventListener("click", (e) => {
  e.preventDefault();
  openModal(cartModal);
  renderCart();
  closeModal(mobileMenu);
});

mobileWishlistLink.addEventListener("click", (e) => {
  e.preventDefault();
  openModal(wishlistModal);
  renderWishlist();
  closeModal(mobileMenu);
});

// =============================================
// SEARCH FUNCTIONALITY
// =============================================
function performSearch(query) {
  if (!query.trim()) {
    searchResults.classList.remove("active");
    mobileSearchResults.classList.remove("active");
    return;
  }

  // Filter products based on search query
  const filteredProducts = productsData.filter(
    (product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      product.brand.toLowerCase().includes(query.toLowerCase())
  );

  // Render search results
  renderSearchResults(filteredProducts, query);
}

function renderSearchResults(products, query) {
  // Clear previous results
  searchResults.innerHTML = "";
  mobileSearchResults.innerHTML = "";

  if (products.length === 0) {
    searchResults.innerHTML = `
                        <div class="no-results">
                          <p>No products found for "${query}"</p>
                        </div>
                      `;
    mobileSearchResults.innerHTML = `
                        <div class="no-results">
                          <p>No products found for "${query}"</p>
                        </div>
                      `;
  } else {
    products.forEach((product) => {
      const resultItem = document.createElement("div");
      resultItem.className = "search-result-item";
      resultItem.innerHTML = `
                          <img src="${product.images[0]}" alt="${
        product.name
      }" class="search-result-image">
                          <div class="search-result-info">
                            <div class="search-result-name">${
                              product.name
                            }</div>
                            <div class="search-result-category">${
                              product.category
                            }</div>
                            <div class="search-result-price">UGX ${product.price.toLocaleString()}</div>
                          </div>
                        `;

      // Add click event to open product modal with loading spinner
      resultItem.addEventListener("click", () => {
        // Show loading spinner
        loadingOverlay.classList.add("active");
        loadingText.textContent = "Loading product details...";

        // Simulate loading time
        setTimeout(() => {
          // Open the product modal with the selected product
          quickView(product.id);

          // Hide loading spinner
          loadingOverlay.classList.remove("active");

          // Close search results and clear search inputs
          searchResults.classList.remove("active");
          mobileSearchResults.classList.remove("active");
          searchInput.value = "";
          mobileSearchInput.value = "";
          mobileSearchContainer.style.display = "none";
        }, 800);
      });

      searchResults.appendChild(resultItem);

      // Clone for mobile results
      const mobileResultItem = resultItem.cloneNode(true);
      mobileSearchResults.appendChild(mobileResultItem);
    });
  }

  // Show results
  searchResults.classList.add("active");
  mobileSearchResults.classList.add("active");
}

// Search event listeners
searchInput.addEventListener("input", () => {
  performSearch(searchInput.value);
});

searchButton.addEventListener("click", () => {
  performSearch(searchInput.value);
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    performSearch(searchInput.value);
  }
});

mobileSearchInput.addEventListener("input", () => {
  performSearch(mobileSearchInput.value);
});

mobileSearchButton.addEventListener("click", () => {
  performSearch(mobileSearchInput.value);
});

mobileSearchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    performSearch(mobileSearchInput.value);
  }
});

// Close search results when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest(".search-container")) {
    searchResults.classList.remove("active");
  }
  if (!e.target.closest(".mobile-search-container")) {
    mobileSearchResults.classList.remove("active");
  }
});

// =============================================
// PAGE INITIALIZATION
// =============================================
document.addEventListener("DOMContentLoaded", function () {
  renderCategories();
  renderTrendingProducts();
  renderFeaturedProducts();
  renderBestSellers();
  initTestimonialsCarousel();
  startHeroSlider();
  startPromoSlider();
  updateCartCount();
  updateWishlistCount();

  // Add scrollable behavior for mobile
  makeProductsScrollableOnMobile();

  // Initialize back to top button
  initBackToTop();
});

// =============================================
// RENDER FUNCTIONS
// =============================================

// Render categories with image carousels
function renderCategories() {
  const categoriesGrid = document.getElementById("categories-grid");
  categoriesGrid.innerHTML = "";

  categories.forEach((category) => {
    const categoryCard = document.createElement("div");
    categoryCard.className = "category-card";

    // Create image container with multiple images
    let imagesHTML = "";
    category.images.forEach((image, index) => {
      imagesHTML += `<img src="${image}" alt="${
        category.name
      }" class="category-image" style="animation-delay: ${index * 2}s;">`;
    });

    categoryCard.innerHTML = `
                        <div class="category-image-container">
                          ${imagesHTML}
                        </div>
                        <div class="category-info">
                          <h3 class="category-title">${category.name}</h3>
                          <p class="category-count">${category.count}</p>
                          <a href="categories.html?category=${category.name}" class="category-btn">
                            View All <i class="fas fa-arrow-right"></i>
                          </a>
                        </div>
                      `;
    categoriesGrid.appendChild(categoryCard);
  });
}

// View category function
function viewCategory(categoryName) {
  // In a real application, this would redirect to a category page
  window.location.href = `categories.html?category=${categoryName}`;
}

// Render trending products
function renderTrendingProducts() {
  const trendingProducts = document.getElementById("trending-products");
  trendingProducts.innerHTML = "";

  // Filter trending products
  const trending = productsData
    .filter((product) => product.isTrending)
    .slice(0, 10);

  if (window.innerWidth <= 768) {
    // For mobile, create a scrollable container
    trendingProducts.className = "scrollable-products";
    renderProductsInScrollableContainer(trending, trendingProducts);
  } else {
    // For desktop, use grid layout
    trendingProducts.className = "products-grid";
    renderProductsInGrid(trending, trendingProducts);
  }
}

// Render featured products
function renderFeaturedProducts() {
  const featuredProducts = document.getElementById("featured-products");
  featuredProducts.innerHTML = "";

  // Filter featured products
  const featured = productsData
    .filter((product) => product.isFeatured)
    .slice(0, 7);

  if (window.innerWidth <= 768) {
    // For mobile, create a scrollable container
    featuredProducts.className = "scrollable-products";
    renderProductsInScrollableContainer(featured, featuredProducts);
  } else {
    // For desktop, use grid layout
    featuredProducts.className = "products-grid";
    renderProductsInGrid(featured, featuredProducts);
  }
}

// Render best sellers
function renderBestSellers() {
  const bestSellers = document.getElementById("best-sellers");
  bestSellers.innerHTML = "";

  // Filter best sellers
  const best = productsData
    .filter((product) => product.isBestSeller)
    .slice(0, 6);

  if (window.innerWidth <= 768) {
    // For mobile, create a scrollable container
    bestSellers.className = "scrollable-products";
    renderProductsInScrollableContainer(best, bestSellers);
  } else {
    // For desktop, use grid layout
    bestSellers.className = "products-grid";
    renderProductsInGrid(best, bestSellers);
  }
}

// Render products in grid layout
function renderProductsInGrid(products, container) {
  products.forEach((product) => {
    const productCard = createProductCard(product);
    container.appendChild(productCard);
  });
}

// Render products in scrollable container for mobile
function renderProductsInScrollableContainer(products, container) {
  products.forEach((product) => {
    const productCard = createProductCard(product);
    container.appendChild(productCard);
  });
}

// Create product card element
function createProductCard(product) {
  const productCard = document.createElement("div");
  productCard.className = "product-card";

  const discountedPrice = product.discount > 0 ? product.price : null;
  const originalPrice =
    product.originalPrice > 0 ? product.originalPrice : product.price;
  const stars = generateStarRating(product.rating);

  // Check if product is in wishlist
  const isInWishlist = wishlist.some((item) => item.id === product.id);
  const wishlistIcon = isInWishlist ? "fas fa-heart" : "far fa-heart";
  const wishlistStyle = isInWishlist ? 'style="color: #e74c3c;"' : "";

  // UPDATED: Product card with eye icon next to cart button
  productCard.innerHTML = `
                        <img src="${product.images[0]}" alt="${
    product.name
  }" class="product-image">
                        <div class="product-actions">
                          <button class="action-btn like-btn ${
                            isInWishlist ? "active" : ""
                          }" onclick="toggleWishlist(${product.id})">
                            <i class="${wishlistIcon}" ${wishlistStyle}></i>
                          </button>
                        </div>
                        <div class="product-info">
                          <div class="product-category">${
                            product.category
                          }</div>
                          <h3 class="product-title">${product.name}</h3>
                          <div class="rating-stars">${stars}</div>
                          <div class="product-price">
                            <div>
                              ${
                                product.discount > 0
                                  ? `<span class="price-original">UGX ${originalPrice.toLocaleString()}</span>`
                                  : ""
                              }
                              <span class="price">UGX ${
                                discountedPrice
                                  ? discountedPrice.toLocaleString()
                                  : product.price.toLocaleString()
                              }</span>
                              ${
                                product.discount > 0
                                  ? `<span class="discount-badge">${product.discount}% OFF</span>`
                                  : ""
                              }
                            </div>
                          </div>
                          <div class="product-main-actions">
                            <button class="add-to-cart" onclick="addToCart(${
                              product.id
                            }, this)">
                              <i class="fas fa-cart-plus"></i> Add to Cart
                            </button>
                            <button class="quick-view-btn" onclick="quickView(${
                              product.id
                            })">
                              <i class="far fa-eye"></i>
                            </button>
                          </div>
                        </div>
                      `;
  return productCard;
}

// Make products scrollable on mobile
function makeProductsScrollableOnMobile() {
  if (window.innerWidth <= 768) {
    // This will be handled in the individual render functions
  }
}

// Testimonials Carousel Functionality
function initTestimonialsCarousel() {
  const testimonialsContainer = document.getElementById(
    "testimonials-container"
  );
  testimonialsContainer.innerHTML = "";

  // Create carousel structure
  const carouselHTML = `
                <div class="testimonials-container">
                  <div class="testimonials-track" id="testimonials-track">
                    ${testimonials
                      .map(
                        (testimonial, index) => `
                      <div class="testimonial-card" data-index="${index}">
                        <p class="testimonial-text">"${testimonial.text}"</p>
                        <div class="testimonial-author">
                          <img src="${testimonial.avatar}" alt="${testimonial.author}" class="author-avatar">
                          <div class="author-info">
                            <h4>${testimonial.author}</h4>
                            <p>${testimonial.role}</p>
                          </div>
                        </div>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                  <div class="testimonial-nav" id="testimonial-nav">
                    ${testimonials
                      .map(
                        (_, index) => `
                      <div class="testimonial-dot ${
                        index === 0 ? "active" : ""
                      }" data-index="${index}"></div>
                    `
                      )
                      .join("")}
                  </div>
                </div>
              `;

  testimonialsContainer.innerHTML = carouselHTML;

  // Start auto-scroll on desktop
  if (window.innerWidth > 768) {
    startTestimonialAutoScroll();
  }

  // Add click events for dots
  const dots = document.querySelectorAll(".testimonial-dot");
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = parseInt(dot.dataset.index);
      goToTestimonial(index);
    });
  });

  // Pause auto-scroll on hover/click
  const track = document.getElementById("testimonials-track");
  track.addEventListener("mouseenter", stopTestimonialAutoScroll);
  track.addEventListener("mouseleave", () => {
    if (window.innerWidth > 768) {
      startTestimonialAutoScroll();
    }
  });

  // Mobile auto-scroll
  if (window.innerWidth <= 768) {
    startMobileTestimonialScroll();
  }
}

function startTestimonialAutoScroll() {
  testimonialInterval = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    updateTestimonialPosition();
  }, 4000);
}

function stopTestimonialAutoScroll() {
  clearInterval(testimonialInterval);
}

function goToTestimonial(index) {
  currentTestimonial = index;
  updateTestimonialPosition();
  stopTestimonialAutoScroll();

  // Restart auto-scroll after 5 seconds of inactivity
  setTimeout(() => {
    if (window.innerWidth > 768) {
      startTestimonialAutoScroll();
    }
  }, 5000);
}

function updateTestimonialPosition() {
  const track = document.getElementById("testimonials-track");
  const cardWidth =
    document.querySelector(".testimonial-card").offsetWidth + 32; // width + gap
  const translateX = -currentTestimonial * cardWidth;

  track.style.transform = `translateX(${translateX}px)`;

  // Update active dot
  document.querySelectorAll(".testimonial-dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === currentTestimonial);
  });
}

function startMobileTestimonialScroll() {
  const track = document.getElementById("testimonials-track");
  mobileTestimonialInterval = setInterval(() => {
    const scrollAmount = track.scrollLeft + track.offsetWidth;

    if (scrollAmount >= track.scrollWidth) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      track.scrollBy({ left: track.offsetWidth, behavior: "smooth" });
    }
  }, 1500);

  // Stop auto-scroll on interaction
  track.addEventListener("touchstart", () =>
    clearInterval(mobileTestimonialInterval)
  );
  track.addEventListener("click", () =>
    clearInterval(mobileTestimonialInterval)
  );
}

// =============================================
// UTILITY FUNCTIONS
// =============================================

// Generate star rating HTML
function generateStarRating(rating) {
  let stars = "";
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars += '<i class="fas fa-star"></i>';
    } else if (i === fullStars + 1 && hasHalfStar) {
      stars += '<i class="fas fa-star-half-alt"></i>';
    } else {
      stars += '<i class="far fa-star"></i>';
    }
  }
  return stars;
}

// =============================================
// HERO SLIDER FUNCTIONALITY
// =============================================
function startHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const indicators = document.querySelectorAll(".hero-indicator");

  // Set up automatic slide change
  slideInterval = setInterval(nextSlide, 5000);

  // Add click event to indicators
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      goToSlide(index);
    });
  });
}

function nextSlide() {
  const slides = document.querySelectorAll(".hero-slide");
  const indicators = document.querySelectorAll(".hero-indicator");

  // Remove active class from current slide and indicator
  slides[currentSlide].classList.remove("active");
  indicators[currentSlide].classList.remove("active");

  // Move to next slide
  currentSlide = (currentSlide + 1) % slides.length;

  // Add active class to new slide and indicator
  slides[currentSlide].classList.add("active");
  indicators[currentSlide].classList.add("active");
}

function goToSlide(slideIndex) {
  const slides = document.querySelectorAll(".hero-slide");
  const indicators = document.querySelectorAll(".hero-indicator");

  // Remove active class from current slide and indicator
  slides[currentSlide].classList.remove("active");
  indicators[currentSlide].classList.remove("active");

  // Set new current slide
  currentSlide = slideIndex;

  // Add active class to new slide and indicator
  slides[currentSlide].classList.add("active");
  indicators[currentSlide].classList.add("active");

  // Reset the interval
  clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 5000);
}

// =============================================
// PROMO SLIDER FUNCTIONALITY
// =============================================
function startPromoSlider() {
  const slides = document.querySelectorAll(".promo-slide");
  const indicators = document.querySelectorAll(".promo-indicator");

  // Set up automatic slide change
  promoSlideInterval = setInterval(nextPromoSlide, 3000);

  // Add click event to indicators
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      goToPromoSlide(index);
    });
  });
}

function nextPromoSlide() {
  const slides = document.querySelectorAll(".promo-slide");
  const indicators = document.querySelectorAll(".promo-indicator");

  // Remove active class from current slide and indicator
  slides[currentPromoSlide].classList.remove("active");
  indicators[currentPromoSlide].classList.remove("active");

  // Move to next slide
  currentPromoSlide = (currentPromoSlide + 1) % slides.length;

  // Add active class to new slide and indicator
  slides[currentPromoSlide].classList.add("active");
  indicators[currentPromoSlide].classList.add("active");
}

function goToPromoSlide(slideIndex) {
  const slides = document.querySelectorAll(".promo-slide");
  const indicators = document.querySelectorAll(".promo-indicator");

  // Remove active class from current slide and indicator
  slides[currentPromoSlide].classList.remove("active");
  indicators[currentPromoSlide].classList.remove("active");

  // Set new current slide
  currentPromoSlide = slideIndex;

  // Add active class to new slide and indicator
  slides[currentPromoSlide].classList.add("active");
  indicators[currentPromoSlide].classList.add("active");

  // Reset the interval
  clearInterval(promoSlideInterval);
  promoSlideInterval = setInterval(nextPromoSlide, 3000);
}

// =============================================
// CART FUNCTIONALITY
// =============================================

// Add to cart function
function addToCart(productId, button) {
  const product = productsData.find((p) => p.id === productId);

  if (!product) return;

  // Get the selected image or default to first image
  const selectedImageIndex = product.selectedImageIndex || 0;
  const selectedImage = product.images[selectedImageIndex];

  // Check if product is already in cart
  const existingItemIndex = cart.findIndex((item) => item.id === product.id);

  if (existingItemIndex >= 0) {
    // Update quantity if product already in cart
    cart[existingItemIndex].quantity += 1;
  } else {
    // Add new item to cart with selected image
    cart.push({
      ...product,
      selectedImage: selectedImage,
      quantity: 1,
    });
  }

  // Update cart count
  updateCartCount();

  // Show visual feedback on button
  if (button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Added';
    button.classList.add("added");

    setTimeout(() => {
      button.innerHTML = originalText;
      button.classList.remove("added");
    }, 2000);
  }

  console.log("Cart:", cart);
}

// Update cart count display
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  const mobileCartCount = document.querySelector(".mobile-cart-count");

  // Calculate total items in cart
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  cartCount.textContent = totalItems;

  // Show or hide the count badge
  if (totalItems > 0) {
    cartCount.style.display = "flex";
  } else {
    cartCount.style.display = "none";
  }
}

// Render cart
function renderCart() {
  const cartContent = document.getElementById("cart-content");
  const cartSummary = document.getElementById("cart-summary");

  if (cart.length === 0) {
    cartContent.innerHTML = `
                        <div class="empty-cart">
                          <div class="empty-cart-icon">
                            <i class="fas fa-shopping-cart"></i>
                          </div>
                          <h3 class="empty-cart-text">Your cart is empty</h3>
                          <p>Looks like you haven't added any products yet</p>
                        </div>
                      `;
    cartSummary.innerHTML = "";
    checkoutBtn.disabled = true;
    return;
  }

  cartContent.innerHTML = "";
  let subtotal = 0;
  let discount = 0;
  let shipping = 0;

  cart.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.innerHTML = `
                        <div class="cart-item-image">
                          <img src="${
                            item.selectedImage || item.images[0]
                          }" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                          <h4 class="cart-item-name">${item.name}</h4>
                          <p class="cart-item-category">${item.category}</p>
                          <p class="cart-item-price">UGX ${item.price.toLocaleString()}</p>
                          <div class="cart-item-quantity">
                            <button class="quantity-btn" onclick="updateCartQuantity(${
                              item.id
                            }, ${item.quantity - 1})">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateCartQuantity(${
                              item.id
                            }, ${item.quantity + 1})">+</button>
                          </div>
                        </div>
                        <button class="cart-item-remove" onclick="removeFromCart(${
                          item.id
                        })">
                          <i class="fas fa-trash"></i>
                        </button>
                      `;

    cartContent.appendChild(cartItem);
    subtotal += item.price * item.quantity;
  });

  // Calculate discount (10% for demo)
  discount = subtotal * 0.1;
  // Calculate shipping (free over 100,000 UGX)
  shipping = subtotal > 100000 ? 0 : 5000;
  const total = subtotal - discount + shipping;

  cartSummary.innerHTML = `
                      <div class="cart-subtotal">
                        <span>Subtotal</span>
                        <span>UGX ${subtotal.toLocaleString()}</span>
                      </div>
                      <div class="cart-discount">
                        <span>Discount</span>
                        <span>- UGX ${discount.toLocaleString()}</span>
                      </div>
                      <div class="cart-shipping">
                        <span>Shipping</span>
                        <span>${
                          shipping === 0
                            ? "FREE"
                            : "UGX " + shipping.toLocaleString()
                        }</span>
                      </div>
                      <div class="cart-total">
                        <span>Total</span>
                        <span>UGX ${total.toLocaleString()}</span>
                      </div>
                    `;

  checkoutBtn.disabled = false;
}

// Update cart quantity
function updateCartQuantity(productId, newQuantity) {
  if (newQuantity < 1) {
    removeFromCart(productId);
    return;
  }

  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex !== -1) {
    cart[itemIndex].quantity = newQuantity;
    updateCartCount();
    renderCart();
  }
}

// Remove from cart
function removeFromCart(productId) {
  cart = cart.filter((item) => item.id !== productId);
  updateCartCount();
  renderCart();
}

// =============================================
// WISHLIST FUNCTIONALITY
// =============================================

// Update wishlist count display
function updateWishlistCount() {
  const wishlistCount = document.getElementById("wishlist-count");

  wishlistCount.textContent = wishlist.length;

  // Show or hide the count badge
  if (wishlist.length > 0) {
    wishlistCount.style.display = "flex";
  } else {
    wishlistCount.style.display = "none";
  }
}

// Toggle wishlist
function toggleWishlist(productId) {
  const product = productsData.find((p) => p.id === productId);
  if (!product) return;

  const selectedImageIndex = product.selectedImageIndex || 0;
  const selectedImage = product.images[selectedImageIndex];

  const likeBtn = document.querySelector(
    `.like-btn[onclick="toggleWishlist(${productId})"]`
  );
  const likeIcon = likeBtn ? likeBtn.querySelector("i") : null;
  const isInWishlist = wishlist.some((item) => item.id === productId);

  if (isInWishlist) {
    // Remove from wishlist
    wishlist = wishlist.filter((item) => item.id !== productId);
    if (likeIcon) {
      likeIcon.classList.remove("fas");
      likeIcon.classList.add("far");
      likeIcon.style.color = "";
      likeBtn.classList.remove("active");
    }
  } else {
    // Add to wishlist with selected image
    wishlist.push({
      ...product,
      selectedImage: selectedImage,
    });
    if (likeIcon) {
      likeIcon.classList.remove("far");
      likeIcon.classList.add("fas");
      likeIcon.style.color = "#e74c3c";
      likeBtn.classList.add("active");
    }
  }

  updateWishlistCount();

  console.log("Wishlist:", wishlist);
}

// Render wishlist
function renderWishlist() {
  const wishlistContent = document.getElementById("wishlist-content");

  if (wishlist.length === 0) {
    wishlistContent.innerHTML = `
                        <div class="empty-wishlist">
                          <div class="empty-wishlist-icon">
                            <i class="far fa-heart"></i>
                          </div>
                          <h3 class="empty-wishlist-text">Your wishlist is empty</h3>
                          <p>Add some products to your wishlist to see them here</p>
                        </div>
                      `;
    return;
  }

  wishlistContent.innerHTML = "";

  wishlist.forEach((item) => {
    const wishlistItem = document.createElement("div");
    wishlistItem.className = "wishlist-item";
    wishlistItem.innerHTML = `
                        <div class="wishlist-item-image">
                          <img src="${
                            item.selectedImage || item.images[0]
                          }" alt="${item.name}">
                        </div>
                        <div class="wishlist-item-details">
                          <h4 class="wishlist-item-name">${item.name}</h4>
                          <p class="wishlist-item-category">${item.category}</p>
                          <p class="wishlist-item-price">UGX ${item.price.toLocaleString()}</p>
                          <div class="wishlist-item-actions">
                            <button class="btn btn-primary" onclick="addToCart(${
                              item.id
                            })">
                              <i class="fas fa-cart-plus"></i> Add to Cart
                            </button>
                          </div>
                        </div>
                        <button class="wishlist-item-remove" onclick="removeFromWishlist(${
                          item.id
                        })">
                          <i class="fas fa-trash"></i>
                        </button>
                      `;

    wishlistContent.appendChild(wishlistItem);
  });
}

// Remove from wishlist
function removeFromWishlist(productId) {
  wishlist = wishlist.filter((item) => item.id !== productId);
  updateWishlistCount();
  renderWishlist();

  // Update the heart icon in the product cards
  const likeBtn = document.querySelector(
    `.like-btn[onclick="toggleWishlist(${productId})"]`
  );
  if (likeBtn) {
    const likeIcon = likeBtn.querySelector("i");
    likeIcon.classList.remove("fas");
    likeIcon.classList.add("far");
    likeIcon.style.color = "";
    likeBtn.classList.remove("active");
  }
}

// =============================================
// PRODUCT QUICK VIEW FUNCTIONALITY
// =============================================

// Quick view function
function quickView(productId) {
  const product = productsData.find((p) => p.id === productId);
  if (!product) return;

  // Initialize selected image index if not set
  if (product.selectedImageIndex === undefined) {
    product.selectedImageIndex = 0;
  }

  // Render product details
  const productDetailContent = document.getElementById(
    "product-detail-content"
  );
  const stars = generateStarRating(product.rating);

  // Check if product is in wishlist
  const isInWishlist = wishlist.some((item) => item.id === product.id);
  const wishlistIcon = isInWishlist ? "fas fa-heart" : "far fa-heart";
  const wishlistText = isInWishlist
    ? "Remove from Wishlist"
    : "Add to Wishlist";

  // Create image thumbnails with click handlers
  let thumbnailsHTML = "";
  product.images.forEach((image, index) => {
    thumbnailsHTML += `
                  <img src="${image}" alt="${product.name}" 
                       class="product-image-thumbnail ${
                         index === product.selectedImageIndex ? "active" : ""
                       }" 
                       onclick="selectProductImage(${
                         product.id
                       }, ${index}, this)">
                `;
  });

  // Create features list
  let featuresHTML = "";
  product.features.forEach((feature) => {
    featuresHTML += `<li>${feature}</li>`;
  });

  productDetailContent.innerHTML = `
                      <div class="product-detail-image-container">
                        <img src="${
                          product.images[product.selectedImageIndex || 0]
                        }" alt="${
    product.name
  }" class="product-detail-main-image" id="main-product-image">
                        <div class="product-image-thumbnails">
                          ${thumbnailsHTML}
                        </div>
                      </div>
                      <div class="product-detail-info">
                        <h2>${product.name}</h2>
                        <div class="rating-stars">${stars}</div>
                        <div class="product-detail-price">
                          UGX ${product.price.toLocaleString()}
                          ${
                            product.discount > 0
                              ? `<span class="price-original">UGX ${product.originalPrice.toLocaleString()}</span>`
                              : ""
                          }
                          ${
                            product.discount > 0
                              ? `<span class="discount-badge">${product.discount}% OFF</span>`
                              : ""
                          }
                        </div>
                        <p class="product-detail-description">${
                          product.description
                        }</p>
                        <div class="product-detail-specs">
                          <p><strong>Brand:</strong> ${product.brand}</p>
                          <p><strong>Category:</strong> ${product.category}</p>
                          <p><strong>Color:</strong> ${product.color}</p>
                          <p><strong>Size:</strong> ${product.size}</p>
                          <p><strong>Warranty:</strong> ${product.warranty}</p>
                          <p><strong>Shipped From:</strong> ${
                            product.shippedFrom
                          }</p>
                          <p><strong>Features:</strong></p>
                          <ul>
                            ${featuresHTML}
                          </ul>
                        </div>
                        <div class="product-detail-actions">
                          <button class="add-to-cart" onclick="addToCart(${
                            product.id
                          }, this)">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                          </button>
                          <button class="product-detail-wishlist ${
                            isInWishlist ? "active" : ""
                          }" onclick="toggleWishlistInModal(${
    product.id
  }, this)">
                            <i class="${wishlistIcon}"></i> ${wishlistText}
                          </button>
                        </div>
                      </div>
                    `;

  // Load related products
  loadRelatedProducts(product.category, product.id);

  // Open the modal
  openModal(productModal);
}

// Select product image
function selectProductImage(productId, imageIndex, thumbnail) {
  const product = productsData.find((p) => p.id === productId);
  if (!product) return;

  // Update selected image index
  product.selectedImageIndex = imageIndex;

  // Update main image
  document.getElementById("main-product-image").src =
    product.images[imageIndex];

  // Update active thumbnail
  document.querySelectorAll(".product-image-thumbnail").forEach((thumb) => {
    thumb.classList.remove("active");
  });
  thumbnail.classList.add("active");
}

// Toggle wishlist from product modal
function toggleWishlistInModal(productId, button) {
  const product = productsData.find((p) => p.id === productId);
  if (!product) return;

  const selectedImageIndex = product.selectedImageIndex || 0;
  const selectedImage = product.images[selectedImageIndex];

  const icon = button.querySelector("i");
  const isInWishlist = wishlist.some((item) => item.id === productId);

  if (isInWishlist) {
    // Remove from wishlist
    wishlist = wishlist.filter((item) => item.id !== productId);
    icon.classList.remove("fas");
    icon.classList.add("far");
    button.innerHTML = '<i class="far fa-heart"></i> Add to Wishlist';
    button.classList.remove("active");
  } else {
    // Add to wishlist with selected image
    wishlist.push({
      ...product,
      selectedImage: selectedImage,
    });
    icon.classList.remove("far");
    icon.classList.add("fas");
    button.innerHTML = '<i class="fas fa-heart"></i> Remove from Wishlist';
    button.classList.add("active");
  }

  updateWishlistCount();

  // Update the heart icon in the product cards if they exist
  const likeBtn = document.querySelector(
    `.like-btn[onclick="toggleWishlist(${productId})"]`
  );
  if (likeBtn) {
    const likeIcon = likeBtn.querySelector("i");
    likeIcon.className = icon.className;
    likeIcon.style.color = icon.classList.contains("fas") ? "#e74c3c" : "";
    likeBtn.classList.toggle("active", icon.classList.contains("fas"));
  }
}

// Load related products
function loadRelatedProducts(category, currentProductId) {
  const relatedProductsGrid = document.getElementById("related-products-grid");

  // Filter products by category, excluding the current product
  const relatedProducts = productsData
    .filter(
      (product) =>
        product.category === category && product.id !== currentProductId
    )
    .slice(0, 6); // Show up to 6 related products

  if (relatedProducts.length === 0) {
    relatedProductsGrid.innerHTML = "<p>No related products found.</p>";
    return;
  }

  // For mobile, make it scrollable
  if (window.innerWidth <= 768) {
    relatedProductsGrid.className = "scrollable-products";
  } else {
    relatedProductsGrid.className = "related-products-grid";
  }

  relatedProductsGrid.innerHTML = "";

  relatedProducts.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    const discountedPrice = product.discount > 0 ? product.price : null;
    const originalPrice =
      product.originalPrice > 0 ? product.originalPrice : product.price;
    const stars = generateStarRating(product.rating);

    // Check if product is in wishlist
    const isInWishlist = wishlist.some((item) => item.id === product.id);
    const wishlistIcon = isInWishlist ? "fas fa-heart" : "far fa-heart";
    const wishlistStyle = isInWishlist ? 'style="color: #e74c3c;"' : "";

    productCard.innerHTML = `
                        <img src="${product.images[0]}" alt="${
      product.name
    }" class="product-image">
                        <div class="product-actions">
                          <button class="action-btn like-btn ${
                            isInWishlist ? "active" : ""
                          }" onclick="toggleWishlist(${product.id})">
                            <i class="${wishlistIcon}" ${wishlistStyle}></i>
                          </button>
                        </div>
                        <div class="product-info">
                          <div class="product-category">${
                            product.category
                          }</div>
                          <h3 class="product-title">${product.name}</h3>
                          <div class="rating-stars">${stars}</div>
                          <div class="product-price">
                            <div>
                              ${
                                product.discount > 0
                                  ? `<span class="price-original">UGX ${originalPrice.toLocaleString()}</span>`
                                  : ""
                              }
                              <span class="price">UGX ${
                                discountedPrice
                                  ? discountedPrice.toLocaleString()
                                  : product.price.toLocaleString()
                              }</span>
                              ${
                                product.discount > 0
                                  ? `<span class="discount-badge">${product.discount}% OFF</span>`
                                  : ""
                              }
                            </div>
                          </div>
                          <div class="product-main-actions">
                            <button class="add-to-cart" onclick="addToCart(${
                              product.id
                            }, this)">
                              <i class="fas fa-cart-plus"></i> Add to Cart
                            </button>
                            <button class="quick-view-btn" onclick="quickView(${
                              product.id
                            })">
                              <i class="far fa-eye"></i>
                            </button>
                          </div>
                        </div>
                      `;

    relatedProductsGrid.appendChild(productCard);
  });
}

// =============================================
// AUTH MODAL FUNCTIONALITY - UPDATED
// =============================================
const authTabs = document.querySelectorAll(".auth-tab");
const authForms = document.querySelectorAll(".auth-form");
const authLinks = document.querySelectorAll(".auth-link");

function switchAuthTab(tabName) {
  // Update tabs
  authTabs.forEach((tab) => {
    if (tab.dataset.tab === tabName) {
      tab.classList.add("active");
    } else {
      tab.classList.remove("active");
    }
  });

  // Update forms
  authForms.forEach((form) => {
    if (form.id === `${tabName}-form`) {
      form.classList.add("active");
    } else {
      form.classList.remove("active");
    }
  });

  // Clear form messages
  document.getElementById("login-message").className = "form-message";
  document.getElementById("signup-message").className = "form-message";
}

// Tab click events
authTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    switchAuthTab(tab.dataset.tab);
  });
});

// Auth link click events
authLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    switchAuthTab(link.dataset.switch);
  });
});

// Password Toggle Functionality
const passwordToggles = document.querySelectorAll(".password-toggle");

passwordToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const targetId = toggle.dataset.target;
    const passwordInput = document.getElementById(targetId);
    const icon = toggle.querySelector("i");

    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");
    } else {
      passwordInput.type = "password";
      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye");
    }
  });
});

// Password Strength Indicator
const passwordInput = document.getElementById("signup-password");
const strengthBar = document.getElementById("password-strength-bar");

if (passwordInput) {
  passwordInput.addEventListener("input", () => {
    const password = passwordInput.value;
    let strength = 0;

    // Check password strength
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    // Update strength bar
    strengthBar.className = "password-strength-bar";
    if (password.length === 0) {
      strengthBar.style.width = "0%";
    } else if (strength <= 1) {
      strengthBar.classList.add("strength-weak");
    } else if (strength <= 3) {
      strengthBar.classList.add("strength-medium");
    } else {
      strengthBar.classList.add("strength-strong");
    }
  });
}

// =============================================
// FORM VALIDATION AND SUBMISSION
// =============================================
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");

// Login Form Submission
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    const rememberMe = document.getElementById("remember-me").checked;
    const messageEl = document.getElementById("login-message");

    // Simple validation
    if (!email || !password) {
      showMessage(messageEl, "Please fill in all fields", "error");
      return;
    }

    if (!validateEmail(email)) {
      showMessage(messageEl, "Please enter a valid email address", "error");
      return;
    }

    // Simulate API call
    showMessage(messageEl, "Signing in...", "success");

    setTimeout(() => {
      // In a real app, this would be an API call to your backend
      if (email === "demo@example.com" && password === "password") {
        showMessage(messageEl, "Login successful! Redirecting...", "success");
        // Redirect to dashboard after successful login
        setTimeout(() => {
          closeModal(authModal);
          // In a real app, you would redirect to a dashboard
          // window.location.href = "dashboard.html";
        }, 1500);
      } else {
        showMessage(messageEl, "Invalid email or password", "error");
      }
    }, 1500);
  });
}

// Signup Form Submission
if (signupForm) {
  signupForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("signup-name").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const confirmPassword = document.getElementById(
      "signup-confirm-password"
    ).value;
    const messageEl = document.getElementById("signup-message");

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      showMessage(messageEl, "Please fill in all fields", "error");
      return;
    }

    if (!validateEmail(email)) {
      showMessage(messageEl, "Please enter a valid email address", "error");
      return;
    }

    if (password.length < 8) {
      showMessage(
        messageEl,
        "Password must be at least 8 characters long",
        "error"
      );
      return;
    }

    if (password !== confirmPassword) {
      showMessage(messageEl, "Passwords do not match", "error");
      return;
    }

    // Show loading overlay
    loadingOverlay.classList.add("active");
    loadingText.textContent = "Creating account...";

    // Simulate API call
    setTimeout(() => {
      // Update loading text
      loadingText.textContent = "Redirecting...";

      // In a real app, this would be an API call to your backend
      setTimeout(() => {
        // Hide loading overlay and close modal
        loadingOverlay.classList.remove("active");
        closeModal(authModal);

        // In a real app, you would redirect to the home page
        // window.location.href = "index.html";
      }, 1500);
    }, 2000);
  });
}

// =============================================
// HELPER FUNCTIONS
// =============================================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function showMessage(element, message, type) {
  element.textContent = message;
  element.className = `form-message ${type}`;
}

// Forgot Password
const forgotPasswordLink = document.querySelector(".forgot-password");

if (forgotPasswordLink) {
  forgotPasswordLink.addEventListener("click", (e) => {
    e.preventDefault();
    alert("Password reset functionality would be implemented here.");
  });
}

// =============================================
// NEW: CONTINUE SHOPPING BUTTON FUNCTIONALITY
// =============================================
if (continueShoppingBtn) {
  continueShoppingBtn.addEventListener("click", (e) => {
    e.preventDefault();
    closeModal(cartModal);
    // In a real application, this would redirect to products page
    // For demo purposes, we'll just close the cart modal
    console.log("Redirecting to products page...");
  });
}

// =============================================
// NEW: BACK TO TOP BUTTON
// =============================================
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

// =============================================
// NEW: RESPONSIVE BEHAVIOR
// =============================================
window.addEventListener("resize", function () {
  // Re-render products with appropriate layout
  renderTrendingProducts();
  renderFeaturedProducts();
  renderBestSellers();

  // Update related products layout if modal is open
  const relatedProductsGrid = document.getElementById("related-products-grid");
  if (relatedProductsGrid && relatedProductsGrid.children.length > 0) {
    if (window.innerWidth <= 768) {
      relatedProductsGrid.className = "scrollable-products";
    } else {
      relatedProductsGrid.className = "related-products-grid";
    }
  }
});

// =============================================
// NEW: NEWSLETTER SUBMISSION
// =============================================
const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = this.querySelector(".newsletter-input").value;

    if (validateEmail(email)) {
      alert("Thank you for subscribing to our newsletter!");
      this.reset();
    } else {
      alert("Please enter a valid email address.");
    }
  });
}
