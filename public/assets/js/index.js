// =============================================
// SAMPLE DATA - PRODUCTS, CATEGORIES, TESTIMONIALS
// =============================================

// Sample categories data for chips
const categories = [
  {
    name: "Electronics",
    icon: "fas fa-laptop",
    count: "1250 products",
  },
  {
    name: "Fashion",
    icon: "fas fa-tshirt",
    count: "980 products",
  },
  {
    name: "Home & Kitchen",
    icon: "fas fa-home",
    count: "750 products",
  },
  {
    name: "Beauty & Health",
    icon: "fas fa-heart",
    count: "620 products",
  },
  {
    name: "Sports & Fitness",
    icon: "fas fa-dumbbell",
    count: "430 products",
  },
  {
    name: "Books & Stationery",
    icon: "fas fa-book",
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
    aiScore: 8.5,
    socialScore: 92,
    isFlashDeal: false,
    stock: 45,
    viewCount: 1250,
    purchaseCount: 89,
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
    aiScore: 8.4,
    socialScore: 86,
    isFlashDeal: true,
    stock: 42,
    viewCount: 890,
    purchaseCount: 123,
  },
  {
    id: 14,
    name: "Gaming Mechanical Keyboard",
    category: "Electronics",
    price: 95000,
    originalPrice: 120000,
    rating: 4.7,
    brand: "GamePro",
    color: "RGB",
    size: "Full Size",
    discount: 21,
    warranty: "2 years",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1541140532154-b024d705b90a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description: "RGB mechanical gaming keyboard with tactile switches.",
    features: [
      "RGB Lighting",
      "Mechanical Switches",
      "Anti-Ghosting",
      "Programmable Keys",
    ],
    sizes: ["Compact", "Full Size"],
    colors: ["RGB", "Black", "White"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: false,
    aiScore: 9.2,
    socialScore: 88,
    isFlashDeal: true,
    stock: 23,
    viewCount: 2100,
    purchaseCount: 156,
  },
  {
    id: 15,
    name: "4K Webcam Pro",
    category: "Electronics",
    price: 180000,
    originalPrice: 220000,
    rating: 4.8,
    brand: "StreamTech",
    color: "Black",
    size: "Compact",
    discount: 18,
    warranty: "1 year",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description: "Professional 4K webcam with auto-focus.",
    features: [
      "4K Recording",
      "Auto Focus",
      "Noise Cancellation",
      "Wide Angle",
    ],
    sizes: ["Compact"],
    colors: ["Black", "White"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    aiScore: 9.0,
    socialScore: 95,
    isFlashDeal: false,
    stock: 18,
    viewCount: 1800,
    purchaseCount: 134,
  },
  {
    id: 16,
    name: "Designer Hoodie",
    category: "Fashion",
    price: 75000,
    originalPrice: 100000,
    rating: 4.3,
    brand: "UrbanStyle",
    color: "Gray",
    size: "L",
    discount: 25,
    warranty: "No warranty",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description: "Premium cotton hoodie with modern design.",
    features: ["Premium Cotton", "Modern Design", "Comfortable Fit", "Durable"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Gray", "Black", "Navy", "White"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    aiScore: 8.7,
    socialScore: 91,
    isFlashDeal: true,
    stock: 67,
    viewCount: 1650,
    purchaseCount: 203,
  },
  {
    id: 17,
    name: "Smart Air Fryer",
    category: "Home & Kitchen",
    price: 220000,
    originalPrice: 280000,
    rating: 4.6,
    brand: "ChefMaster",
    color: "Stainless Steel",
    size: "5.5L",
    discount: 21,
    warranty: "2 years",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1574781330855-d0db2706b3d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description: "Smart air fryer with app control.",
    features: [
      "App Control",
      "Preset Programs",
      "Oil-Free Cooking",
      "Easy Clean",
    ],
    sizes: ["3.5L", "5.5L", "7L"],
    colors: ["Stainless Steel", "Black", "White"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: false,
    aiScore: 8.9,
    socialScore: 87,
    isFlashDeal: false,
    stock: 34,
    viewCount: 1420,
    purchaseCount: 98,
  },
  {
    id: 18,
    name: "Vitamin C Serum Set",
    category: "Beauty & Health",
    price: 85000,
    originalPrice: 110000,
    rating: 4.8,
    brand: "GlowLab",
    color: "Natural",
    size: "30ml x 3",
    discount: 23,
    warranty: "No warranty",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description: "Professional vitamin C serum set.",
    features: [
      "Vitamin C",
      "Anti-Aging",
      "Brightening",
      "Dermatologist Tested",
    ],
    sizes: ["15ml", "30ml", "50ml"],
    colors: ["Natural"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    aiScore: 9.1,
    socialScore: 94,
    isFlashDeal: true,
    stock: 56,
    viewCount: 2300,
    purchaseCount: 287,
  },
  {
    id: 19,
    name: "Resistance Bands Set",
    category: "Sports & Fitness",
    price: 45000,
    originalPrice: 60000,
    rating: 4.4,
    brand: "FitPro",
    color: "Multi-Color",
    size: "Set of 5",
    discount: 25,
    warranty: "1 year",
    shippedFrom: "Kampala",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description: "Professional resistance bands set.",
    features: [
      "5 Resistance Levels",
      "Portable",
      "Full Body Workout",
      "Durable Material",
    ],
    sizes: ["Light", "Medium", "Heavy", "Set of 5"],
    colors: ["Multi-Color", "Black Set"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    aiScore: 8.6,
    socialScore: 89,
    isFlashDeal: false,
    stock: 78,
    viewCount: 1340,
    purchaseCount: 167,
  },
  {
    id: 20,
    name: "Digital Planner Pro",
    category: "Books & Stationery",
    price: 25000,
    originalPrice: 35000,
    rating: 4.5,
    brand: "PlannerPro",
    color: "Digital",
    size: "Digital Download",
    discount: 29,
    warranty: "Lifetime updates",
    shippedFrom: "Digital",
    images: [
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=400&q=80",
    ],
    description: "Comprehensive digital planner.",
    features: [
      "Goal Tracking",
      "Habit Formation",
      "Monthly/Weekly Views",
      "Customizable",
    ],
    sizes: ["Digital Download"],
    colors: ["Digital"],
    isFeatured: true,
    isTrending: true,
    isBestSeller: false,
    aiScore: 8.3,
    socialScore: 86,
    isFlashDeal: true,
    stock: 999,
    viewCount: 980,
    purchaseCount: 234,
  },
];

// Modern Smart Categories with AI insights
const smartCategories = [
  {
    name: "Electronics",
    icon: "fas fa-laptop",
    count: "1,250 products",
    trend: "+15%",
    images: [
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    ],
  },
  {
    name: "Fashion",
    icon: "fas fa-tshirt",
    count: "980 products",
    trend: "+8%",
    images: [
      "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    ],
  },
  {
    name: "Home & Kitchen",
    icon: "fas fa-home",
    count: "750 products",
    trend: "+22%",
    images: [
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1484101403633-562f891dc89a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1574781330855-d0db2706b3d0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    ],
  },
  {
    name: "Beauty & Health",
    icon: "fas fa-heart",
    count: "620 products",
    trend: "+12%",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1570194065650-7405c4eff7a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    ],
  },
  {
    name: "Sports & Fitness",
    icon: "fas fa-dumbbell",
    count: "430 products",
    trend: "+18%",
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    ],
  },
  {
    name: "Books & Stationery",
    icon: "fas fa-book",
    count: "890 products",
    trend: "+5%",
    images: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300&q=80",
    ],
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
let currentView = "list"; // 'list' or 'grid'
let currentTab = "trending"; // 'trending', 'featured', 'bestsellers'

// =============================================
// DOM ELEMENTS
// =============================================
const themeToggle = document.getElementById("theme-toggle");
const overlay = document.getElementById("overlay");
const mobileSearchContainer = document.getElementById(
  "mobile-search-container"
);
const productModal = document.getElementById("product-modal");
const closeProductModal = document.getElementById("close-product-modal");
const cartModal = document.getElementById("cart-modal");
const closeCartModal = document.getElementById("close-cart-modal");
const wishlistModal = document.getElementById("wishlist-modal");
const closeWishlistModal = document.getElementById("close-wishlist-modal");
const desktopLoginBtn = document.getElementById("desktop-login-btn");
const desktopRegisterBtn = document.getElementById("desktop-register-btn");
const cartIcon = document.getElementById("cart-icon");
const wishlistIcon = document.getElementById("wishlist-icon");
// UPDATED: Removed mobileFooterAccount reference since we're now linking directly to useracc.html
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const mobileSearchInput = document.getElementById("mobile-search-input");
const mobileSearchButton = document.getElementById("mobile-search-button");
const searchResults = document.getElementById("search-results");
const mobileSearchResults = document.getElementById("mobile-search-results");
const conditionalSearchInput = document.getElementById(
  "conditional-search-input"
);
const conditionalSearchButton = document.getElementById(
  "conditional-search-button"
);
const conditionalSearchResults = document.getElementById(
  "conditional-search-results"
);
const conditionalSearchBar = document.getElementById("conditional-search-bar");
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
    closeModal(cartModal);
    closeModal(wishlistModal);
    mobileSearchContainer.style.display = "none";
  }
});

// Event listeners for modals
closeProductModal.addEventListener("click", () => closeModal(productModal));
closeCartModal.addEventListener("click", () => closeModal(cartModal));
closeWishlistModal.addEventListener("click", () => closeModal(wishlistModal));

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

// =============================================
// SEARCH FUNCTIONALITY
// =============================================
function handleSearch(query) {
  if (!query.trim()) {
    searchResults.classList.remove("active");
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
  renderSearchSuggestions(filteredProducts, query);
}

function handleMobileSearch(query) {
  if (!query.trim()) {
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

  // Render mobile search results
  renderMobileSearchSuggestions(filteredProducts, query);
}

function renderSearchSuggestions(products, query) {
  // Clear previous results
  searchResults.innerHTML = "";

  if (products.length === 0) {
    searchResults.innerHTML = `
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
        }, 800);
      });

      searchResults.appendChild(resultItem);
    });
  }

  // Show results
  searchResults.classList.add("active");
}

function renderMobileSearchSuggestions(products, query) {
  // Clear previous results
  mobileSearchResults.innerHTML = "";

  if (products.length === 0) {
    mobileSearchResults.innerHTML = `
                        <div class="no-results">
                          <p>No products found for "${query}"</p>
                        </div>
                      `;
  } else {
    products.forEach((product) => {
      const mobileResultItem = document.createElement("div");
      mobileResultItem.className = "mobile-search-result-item";
      mobileResultItem.innerHTML = `
                            <img src="${product.images[0]}" alt="${
        product.name
      }">
                            <div>
                              <div style="font-weight: 600; margin-bottom: 2px;">${
                                product.name
                              }</div>
                              <div style="font-size: 12px; color: var(--text-secondary); margin-bottom: 2px;">${
                                product.category
                              }</div>
                              <div style="font-weight: 600; color: var(--accent-color);">UGX ${product.price.toLocaleString()}</div>
                            </div>
                          `;

      // Add click event to mobile result item
      mobileResultItem.addEventListener("click", () => {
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
        }, 800);
      });

      mobileSearchResults.appendChild(mobileResultItem);
    });
  }

  // Show results
  mobileSearchResults.classList.add("active");
}

function handleConditionalSearch(query) {
  if (!query.trim()) {
    conditionalSearchResults.classList.remove("active");
    return;
  }

  // Filter products based on search query
  const filteredProducts = productsData.filter(
    (product) =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      product.brand.toLowerCase().includes(query.toLowerCase())
  );

  // Render conditional search results
  renderConditionalSearchSuggestions(filteredProducts, query);
}

function renderConditionalSearchSuggestions(products, query) {
  // Clear previous results
  conditionalSearchResults.innerHTML = "";

  if (products.length === 0) {
    conditionalSearchResults.innerHTML = `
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
          conditionalSearchResults.classList.remove("active");
          conditionalSearchInput.value = "";
        }, 800);
      });

      conditionalSearchResults.appendChild(resultItem);
    });
  }

  // Show results
  conditionalSearchResults.classList.add("active");
}

// Search event listeners
searchInput.addEventListener("input", () => {
  handleSearch(searchInput.value);
});

searchButton.addEventListener("click", () => {
  handleSearch(searchInput.value);
});

searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleSearch(searchInput.value);
  }
});

mobileSearchInput.addEventListener("input", () => {
  handleMobileSearch(mobileSearchInput.value);
});

mobileSearchButton.addEventListener("click", () => {
  handleMobileSearch(mobileSearchInput.value);
});

mobileSearchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleMobileSearch(mobileSearchInput.value);
  }
});

// Conditional search event listeners
conditionalSearchInput.addEventListener("input", () => {
  handleConditionalSearch(conditionalSearchInput.value);
});

conditionalSearchButton.addEventListener("click", () => {
  handleConditionalSearch(conditionalSearchInput.value);
});

conditionalSearchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    handleConditionalSearch(conditionalSearchInput.value);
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
  renderCategoryChips();
  renderSmartCategories();
  initTabSystem();
  initViewToggle();
  renderTrendingProducts();
  renderFeaturedProducts();
  renderBestSellers();
  initTestimonialsCarousel();
  startHeroSlider();
  startPromoSlider();
  updateCartCount();
  updateWishlistCount();
  initBackToTop();

  // Initialize Smart Collections
  initSmartCollections();

  // Auto-hide shipping banner after 1 minute
  setTimeout(() => {
    const banner = document.querySelector(".shipping-banner");
    if (banner) {
      banner.style.display = "none";
    }
  }, 60000);

  // Initialize voice service
  setTimeout(() => {
    initVoiceRecognition();
  }, 1000);
});

// Initialize Smart Collections
function initSmartCollections() {
  // Render initial products for each tab
  renderSmartCollectionProducts("trending", "cards");
  renderSmartCollectionProducts("ai-picks", "cards");
  renderSmartCollectionProducts("flash-deals", "cards");
  renderSmartCollectionProducts("social", "cards");

  // Initialize interactive features
  initInteractiveFeatures();
}

// Initialize Interactive Features
function initInteractiveFeatures() {
  // Mood selector
  const moodBtns = document.querySelectorAll(".mood-btn");
  moodBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active mood
      moodBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const mood = btn.dataset.mood;
      generateMoodBasedRecommendations(mood);
    });
  });

  // AR Try-On button
  const arBtn = document.getElementById("ar-try-on");
  if (arBtn) {
    arBtn.addEventListener("click", () => {
      showARExperience();
    });
  }

  // Voice shopping button
  const voiceBtn = document.getElementById("voice-btn");
  if (voiceBtn) {
    voiceBtn.addEventListener("click", startVoiceShopping);
  }

  // Voice clear results button
  const voiceClear = document.getElementById("voice-clear");
  if (voiceClear) {
    voiceClear.addEventListener("click", clearVoiceResults);
  }

  // Initialize voice recognition on page load
  initVoiceRecognition();

  // Initialize social feed
  generateSocialFeed();

  // Initialize review insights
  generateReviewInsights();

  // Initialize trust metrics animation
  animateTrustMetrics();
}

// Generate Mood-Based Recommendations
function generateMoodBasedRecommendations(mood) {
  const discoveryResults = document.getElementById("discovery-results");
  if (!discoveryResults) return;

  let filteredProducts = [];

  switch (mood) {
    case "casual":
      filteredProducts = productsData
        .filter(
          (p) => p.category === "Fashion" || p.category === "Sports & Fitness"
        )
        .slice(0, 6);
      break;
    case "professional":
      filteredProducts = productsData
        .filter(
          (p) =>
            p.category === "Electronics" ||
            p.name.toLowerCase().includes("office")
        )
        .slice(0, 6);
      break;
    case "adventure":
      filteredProducts = productsData
        .filter(
          (p) =>
            p.category === "Sports & Fitness" ||
            p.name.toLowerCase().includes("outdoor")
        )
        .slice(0, 6);
      break;
    case "luxury":
      filteredProducts = productsData
        .filter((p) => p.price > 200000)
        .slice(0, 6);
      break;
    case "wellness":
      filteredProducts = productsData
        .filter(
          (p) =>
            p.category === "Beauty & Health" ||
            p.category === "Sports & Fitness"
        )
        .slice(0, 6);
      break;
    case "home":
      filteredProducts = productsData
        .filter((p) => p.category === "Home & Kitchen")
        .slice(0, 6);
      break;
    case "tech":
      filteredProducts = productsData
        .filter((p) => p.category === "Electronics")
        .slice(0, 6);
      break;
  }

  discoveryResults.innerHTML = `
    <h4>Perfect for your ${mood} mood:</h4>
    <div class="mood-products-grid">
      ${filteredProducts
        .map(
          (product) => `
        <div class="mood-product-card" onclick="quickView(${product.id})">
          <img src="${product.images[0]}" alt="${product.name}">
          <h5>${product.name}</h5>
          <p>UGX ${product.price.toLocaleString()}</p>
        </div>
      `
        )
        .join("")}
    </div>
  `;
}

// Show AR Experience
function showARExperience(productId = null) {
  if (productId) {
    const product = productsData.find((p) => p.id === productId);
    if (product) {
      arCurrentProduct = product;
      openARModal();
      return;
    }
  }

  // Show product selector if no specific product
  showARProductSelector();
}

// AR System Variables
let arStream = null;
let arCurrentProduct = null;
let arFacingMode = "user";

// Show AR Experience
function showARExperience(productId = null) {
  if (productId) {
    const product = productsData.find((p) => p.id === productId);
    if (product) {
      arCurrentProduct = product;
      openARModal();
      return;
    }
  }

  // Show product selector if no specific product
  showARProductSelector();
}

// Show AR Product Selector
function showARProductSelector() {
  const arProducts = productsData.filter(
    (p) =>
      p.category === "Fashion" ||
      p.category === "Beauty & Health" ||
      p.name.toLowerCase().includes("watch") ||
      p.name.toLowerCase().includes("glasses")
  );

  const selectorHTML = `
    <div class="ar-product-selector">
      <h3>Choose a product to try on:</h3>
      <div class="ar-product-grid">
        ${arProducts
          .map(
            (product) => `
          <div class="ar-product-item" onclick="showARExperience(${
            product.id
          })">
            <img src="${product.images[0]}" alt="${product.name}">
            <h4>${product.name}</h4>
            <p>UGX ${product.price.toLocaleString()}</p>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  const modal = document.createElement("div");
  modal.className = "modal active";
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3>AR Try-On</h3>
        <button class="close-modal" onclick="this.closest('.modal').remove()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        ${selectorHTML}
      </div>
    </div>
  `;

  document.body.appendChild(modal);
}

// Open AR Modal
function openARModal() {
  const arModal = document.getElementById("ar-modal");
  const arProductImage = document.getElementById("ar-product-image");
  const arProductName = document.getElementById("ar-product-name");
  const arProductPrice = document.getElementById("ar-product-price");
  const arOverlayImage = document.getElementById("ar-overlay-image");

  if (!arCurrentProduct) {
    alert("Please select a product first");
    return;
  }

  // Set product info
  arProductImage.src = arCurrentProduct.images[0];
  arProductName.textContent = arCurrentProduct.name;
  arProductPrice.textContent = `UGX ${arCurrentProduct.price.toLocaleString()}`;
  arOverlayImage.src = arCurrentProduct.images[0];

  // Show modal
  arModal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Initialize camera with better error handling
  initARCamera();
}

// Initialize AR Camera
async function initARCamera() {
  try {
    const video = document.getElementById("ar-video");

    // Check if camera is available
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Camera not supported");
    }

    arStream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: arFacingMode,
        width: { ideal: 1280 },
        height: { ideal: 720 },
      },
      audio: false,
    });

    video.srcObject = arStream;
    video.play();

    // Wait for video to load
    video.onloadedmetadata = () => {
      startARTracking();
    };
  } catch (error) {
    console.error("Camera error:", error);
    let errorMessage = "Camera access failed. ";

    if (error.name === "NotAllowedError") {
      errorMessage =
        "Camera access denied. Please allow camera access and try again.";
    } else if (error.name === "NotFoundError") {
      errorMessage = "No camera found. Please connect a camera and try again.";
    } else {
      errorMessage = "Camera not available. Please check your device settings.";
    }

    alert(errorMessage);
    closeARModal();
  }
}

// Start AR Tracking
function startARTracking() {
  const overlay = document.getElementById("ar-product-overlay");

  setInterval(() => {
    if (document.getElementById("ar-modal").classList.contains("active")) {
      const randomX = Math.random() * 20 - 10;
      const randomY = Math.random() * 20 - 10;

      overlay.style.transform = `translate(calc(-50% + ${randomX}px), calc(-50% + ${randomY}px))`;
    }
  }, 100);
}

// Close AR Modal
function closeARModal() {
  const arModal = document.getElementById("ar-modal");
  arModal.classList.remove("active");
  document.body.style.overflow = "auto";

  if (arStream) {
    arStream.getTracks().forEach((track) => track.stop());
    arStream = null;
  }
}

// Voice Assistant Variables
let isVoiceListening = false;
let currentVoiceCommand = "";
const VOICE_SERVICE_URL = "http://127.0.0.1:5000";

// Initialize Voice Recognition with Python Backend
function initVoiceRecognition() {
  // Check if Python service is available
  checkVoiceService();
  return true;
}

// Check Voice Service Health
async function checkVoiceService() {
  try {
    const response = await fetch(`${VOICE_SERVICE_URL}/health`);
    if (response.ok) {
      showVoiceStatus(
        "Voice assistant ready! Click to start speaking.",
        "ready"
      );
    } else {
      throw new Error("Service unavailable");
    }
  } catch (error) {
    showVoiceStatus("Voice service offline. Try voice search.", "error");
  }
}

// Start Voice Shopping with Python Backend or Browser Fallback
async function startVoiceShopping() {
  if (isVoiceListening) {
    stopVoiceListening();
    return;
  }

  try {
    isVoiceListening = true;
    const avatar = document.getElementById("voice-avatar");
    if (avatar) avatar.classList.add("listening");

    showVoiceStatus("Listening... Speak now!", "listening");

    // Try Python service first
    const response = await fetch(`${VOICE_SERVICE_URL}/voice/listen`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    });

    const result = await response.json();

    if (result.success) {
      showVoiceStatus(`You said: "${result.command}"`, "processing");
      await processVoiceCommand(result.command);
    } else {
      throw new Error(result.error || "Voice recognition failed");
    }
  } catch (error) {
    // Fallback to browser speech recognition
    console.log("Python service failed, using browser speech recognition");
    try {
      await startBrowserVoiceRecognition();
    } catch (browserError) {
      showVoiceStatus(
        "Voice recognition not available. Please use text search.",
        "error"
      );
      // Show conditional search bar as fallback
      if (conditionalSearchBar) {
        conditionalSearchBar.style.display = "block";
      }
    }
  } finally {
    stopVoiceListening();
  }
}

// Browser Speech Recognition Fallback
async function startBrowserVoiceRecognition() {
  return new Promise((resolve, reject) => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      reject(new Error("Browser speech recognition not supported"));
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      showVoiceStatus("Listening... Speak now!", "listening");
    };

    recognition.onresult = (event) => {
      const command = event.results[0][0].transcript;
      showVoiceStatus(`You said: "${command}"`, "processing");
      processVoiceCommand(command);
      resolve(command);
    };

    recognition.onerror = (event) => {
      reject(new Error(`Speech recognition error: ${event.error}`));
    };

    recognition.onend = () => {
      stopVoiceListening();
    };

    recognition.start();
  });
}

// Stop Voice Listening
function stopVoiceListening() {
  isVoiceListening = false;
  const avatar = document.getElementById("voice-avatar");
  if (avatar) avatar.classList.remove("listening");
}

// Show Voice Status
function showVoiceStatus(message, type) {
  const statusEl = document.getElementById("voice-status");
  if (statusEl) {
    statusEl.textContent = message;
    statusEl.className = `voice-status ${type}`;
    statusEl.style.display = "block";
  }
}

// Process Voice Command with Python Backend
async function processVoiceCommand(command) {
  try {
    showVoiceStatus(`Searching for: "${command}"`, "processing");

    const response = await fetch(`${VOICE_SERVICE_URL}/voice/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: command }),
    });

    const result = await response.json();

    if (result.success) {
      const title =
        result.results.length > 0 ? `Search: ${command}` : "No Results Found";
      displayVoiceResults(result.results, title, command);
    } else {
      displayVoiceResults([], "No Results Found", command);
    }
  } catch (error) {
    // Fallback to local search
    processLocalVoiceCommand(command);
  }
}

// Fallback Local Voice Command Processing
function processLocalVoiceCommand(command) {
  showVoiceStatus(`Processing locally: "${command}"`, "processing");

  const searchTerms = command.toLowerCase().split(" ");

  let results = productsData.filter((product) => {
    const productText = `${product.name} ${product.category} ${product.brand} ${
      product.description
    } ${product.features?.join(" ") || ""}`.toLowerCase();

    return searchTerms.some((term) => {
      if (term.length < 2) return false;
      return (
        productText.includes(term) ||
        product.name.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term)
      );
    });
  });

  if (results.length === 0) {
    results = productsData.filter((product) => {
      const productText =
        `${product.name} ${product.category} ${product.brand}`.toLowerCase();
      return searchTerms.some((term) => {
        if (term.length < 3) return false;
        return productText.includes(term.substring(0, 3));
      });
    });
  }

  results = results.slice(0, 8);
  const title = results.length > 0 ? `Search: ${command}` : "No Results Found";
  displayVoiceResults(results, title, command);
}

// Display Voice Results - Enhanced with "not found" handling
function displayVoiceResults(products, title, originalCommand) {
  const resultsSection = document.getElementById("voice-results");
  const resultsTitle = document.getElementById("voice-results-title");
  const productsGrid = document.getElementById("voice-products-grid");

  if (!resultsSection || !resultsTitle || !productsGrid) return;

  if (products.length === 0) {
    showVoiceStatus(
      "Sorry, we could not find any products matching your request.",
      "error"
    );

    resultsTitle.textContent = "Your search could not be found";
    productsGrid.innerHTML = `
      <div class="no-results-container">
        <div class="no-results-icon">
          <i class="fas fa-search"></i>
        </div>
        <h3>No products found for "${originalCommand}"</h3>
        <p>Try searching for:</p>
        <div class="search-suggestions">
          <button onclick="processVoiceCommand('laptop')" class="suggestion-btn">Laptops</button>
          <button onclick="processVoiceCommand('headphones')" class="suggestion-btn">Headphones</button>
          <button onclick="processVoiceCommand('phone')" class="suggestion-btn">Phones</button>
          <button onclick="processVoiceCommand('fashion')" class="suggestion-btn">Fashion</button>
        </div>
      </div>
    `;

    // Show conditional search bar when no results
    if (conditionalSearchBar) {
      conditionalSearchBar.style.display = "block";
    }
  } else {
    resultsTitle.textContent = `${title} (${products.length} found)`;

    productsGrid.innerHTML = products
      .map(
        (product) => `
      <div class="voice-product-card" onclick="quickView(${product.id})">
        <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
        <h5>${product.name}</h5>
        <div class="price">UGX ${product.price.toLocaleString()}</div>
        <button class="voice-add-cart" onclick="event.stopPropagation(); addToCart(${
          product.id
        }, this)">
          <i class="fas fa-cart-plus"></i> Add
        </button>
      </div>
    `
      )
      .join("");

    showVoiceStatus(`Found ${products.length} products`, "success");

    // Hide conditional search bar when results found
    if (conditionalSearchBar) {
      conditionalSearchBar.style.display = "none";
    }
  }

  resultsSection.style.display = "block";
  resultsSection.scrollIntoView({ behavior: "smooth" });

  setTimeout(() => {
    const statusEl = document.getElementById("voice-status");
    if (statusEl && statusEl.classList.contains("success")) {
      statusEl.style.display = "none";
    }
  }, 3000);
}

// Show Text Input Fallback - Enhanced styling
function showTextInputFallback() {
  const voiceContent = document.querySelector(".voice-content");

  if (!document.getElementById("voice-text-input")) {
    const textInputHTML = `
      <div class="voice-text-fallback" id="voice-text-fallback">
        <div class="fallback-header">
          <h4>Search Products</h4>
          <p>Type what you're looking for</p>
        </div>
        <div class="search-input-container">
          <input type="text" id="voice-text-input" placeholder="e.g., laptop, headphones, phone..." />
          <button id="voice-text-submit">
            <i class="fas fa-search"></i>
          </button>
        </div>
      </div>
    `;

    voiceContent.insertAdjacentHTML("beforeend", textInputHTML);

    const textInput = document.getElementById("voice-text-input");
    const textSubmit = document.getElementById("voice-text-submit");

    textSubmit.addEventListener("click", async () => {
      const command = textInput.value.trim();
      if (command) {
        await processVoiceCommand(command);
        textInput.value = "";
      }
    });

    textInput.addEventListener("keypress", async (e) => {
      if (e.key === "Enter") {
        const command = textInput.value.trim();
        if (command) {
          await processVoiceCommand(command);
          textInput.value = "";
        }
      }
    });

    setTimeout(() => textInput.focus(), 100);
  }
}

// Clear Voice Results
function clearVoiceResults() {
  const resultsSection = document.getElementById("voice-results");
  const productsGrid = document.getElementById("voice-products-grid");
  const statusEl = document.getElementById("voice-status");
  const fallback = document.getElementById("voice-text-fallback");

  if (resultsSection) resultsSection.style.display = "none";
  if (productsGrid) productsGrid.innerHTML = "";
  if (statusEl) statusEl.style.display = "none";
  if (fallback) fallback.remove();

  // Hide conditional search bar
  if (conditionalSearchBar) {
    conditionalSearchBar.style.display = "none";
  }
}

// Generate Social Feed
function generateSocialFeed() {
  const socialFeed = document.getElementById("social-feed");
  if (!socialFeed) return;

  const activities = [
    {
      user: "Sarah M.",
      action: "just purchased",
      product: "Wireless Headphones",
      time: "2 min ago",
    },
    {
      user: "John D.",
      action: "added to wishlist",
      product: "Smart Watch",
      time: "5 min ago",
    },
    {
      user: "Emma W.",
      action: "reviewed",
      product: "Yoga Mat",
      time: "10 min ago",
    },
    {
      user: "Mike R.",
      action: "just purchased",
      product: "Gaming Keyboard",
      time: "15 min ago",
    },
  ];

  socialFeed.innerHTML = activities
    .map(
      (activity) => `
    <div class="social-activity">
      <div class="activity-avatar">${activity.user.charAt(0)}</div>
      <div class="activity-content">
        <h4>${activity.user} ${activity.action}</h4>
        <p>${activity.product}</p>
        <div class="activity-time">${activity.time}</div>
      </div>
    </div>
  `
    )
    .join("");
}

// Generate Review Insights
function generateReviewInsights() {
  const reviewsDashboard = document.getElementById("reviews-dashboard");
  if (!reviewsDashboard) return;

  const insights = [
    {
      icon: "fas fa-chart-line",
      title: "Sentiment Analysis",
      content:
        '94% positive reviews this month with "quality" being the most mentioned positive aspect.',
    },
    {
      icon: "fas fa-star",
      title: "Top Rated Categories",
      content:
        "Electronics (4.8/5) and Beauty & Health (4.7/5) are leading in customer satisfaction.",
    },
    {
      icon: "fas fa-comments",
      title: "Review Highlights",
      content:
        "Customers love fast shipping (mentioned 847 times) and product quality (mentioned 1,203 times).",
    },
  ];

  reviewsDashboard.innerHTML = insights
    .map(
      (insight) => `
    <div class="review-insight">
      <div class="insight-header">
        <div class="insight-icon">
          <i class="${insight.icon}"></i>
        </div>
        <h4 class="insight-title">${insight.title}</h4>
      </div>
      <div class="insight-content">${insight.content}</div>
    </div>
  `
    )
    .join("");
}

// Animate Trust Metrics
function animateTrustMetrics() {
  const metrics = document.querySelectorAll(".metric-value");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = parseFloat(entry.target.dataset.target);
        animateCounter(entry.target, 0, target, 2000);
        observer.unobserve(entry.target);
      }
    });
  });

  metrics.forEach((metric) => observer.observe(metric));
}

// Animate Counter
function animateCounter(element, start, end, duration) {
  const startTime = performance.now();

  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    const current = start + (end - start) * progress;
    element.textContent = current.toFixed(1);

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }

  requestAnimationFrame(updateCounter);
}

// =============================================
// RENDER FUNCTIONS
// =============================================

// Render category chips
function renderCategoryChips() {
  const categoriesChips = document.getElementById("categories-chips");
  if (!categoriesChips) return; // Guard clause to prevent error

  categoriesChips.innerHTML = "";

  categories.forEach((category) => {
    const categoryChip = document.createElement("a");
    categoryChip.className = "category-chip";
    categoryChip.href = `categories.html?category=${category.name}`;

    categoryChip.innerHTML = `
      <div class="category-chip-icon">
        <i class="${category.icon}"></i>
      </div>
      <div class="category-chip-name">${category.name}</div>
    `;

    categoriesChips.appendChild(categoryChip);
  });
}

// Render smart categories (modern grid)
function renderSmartCategories() {
  const categoriesGrid = document.getElementById("categories-grid-modern");
  if (!categoriesGrid) return; // Guard clause to prevent error

  categoriesGrid.innerHTML = "";

  smartCategories.forEach((category, index) => {
    const categoryCard = document.createElement("div");
    categoryCard.className = "category-card-modern";
    categoryCard.onclick = () => showCategoryProducts(category.name);
    categoryCard.dataset.categoryIndex = index;

    categoryCard.innerHTML = `
      ${category.images
        .map(
          (img, imgIndex) =>
            `<img src="${img}" alt="${
              category.name
            }" class="category-bg-image ${imgIndex === 0 ? "active" : ""}">`
        )
        .join("")}
      <div class="category-icon-modern">
        <i class="${category.icon}"></i>
      </div>
      <div class="category-info-modern">
        <h3 class="category-name-modern">${category.name}</h3>
        <p class="category-description-modern">Discover amazing ${category.name.toLowerCase()} products</p>
        <div class="category-stats-modern">
          <div class="category-count-modern">
            <i class="fas fa-box"></i>
            <span>${category.count}</span>
          </div>
          <div class="category-trend-modern">
            <i class="fas fa-arrow-up"></i>
            <span>${category.trend}</span>
          </div>
        </div>
      </div>
    `;

    categoriesGrid.appendChild(categoryCard);
  });

  // Start background image carousel
  setTimeout(() => {
    startCategoryBackgroundCarousel();
  }, 100);
}

// Background image carousel functionality
let categoryBackgroundIntervals = [];

function startCategoryBackgroundCarousel() {
  // Clear existing intervals
  categoryBackgroundIntervals.forEach((interval) => clearInterval(interval));
  categoryBackgroundIntervals = [];

  smartCategories.forEach((category, categoryIndex) => {
    const interval = setInterval(() => {
      const categoryCard = document.querySelector(
        `[data-category-index="${categoryIndex}"]`
      );
      if (!categoryCard) return;

      const images = categoryCard.querySelectorAll(".category-bg-image");
      if (images.length === 0) return;

      // Hide current active image
      const currentActive = categoryCard.querySelector(
        ".category-bg-image.active"
      );
      if (currentActive) currentActive.classList.remove("active");

      // Show random image
      const randomIndex = Math.floor(Math.random() * images.length);
      images[randomIndex].classList.add("active");
    }, 900); // Change every 0.9 seconds

    categoryBackgroundIntervals.push(interval);
  });
}

// View category function
function viewCategory(categoryName) {
  showCategoryProducts(categoryName);
}

// Show category products in modal
function showCategoryProducts(categoryName) {
  const categoryProducts = productsData
    .filter((p) =>
      p.category.toLowerCase().includes(categoryName.toLowerCase())
    )
    .slice(0, 7);

  const modal = document.createElement("div");
  modal.className = "modal active";
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h3 class="modal-title">${categoryName} Products</h3>
        <button class="close-modal" onclick="this.closest('.modal').remove()">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div class="modal-body">
        <div class="products-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem;">
          ${categoryProducts
            .map(
              (product) => `
            <div class="product-card" onclick="quickView(${
              product.id
            }); this.closest('.modal').remove();">
              <img src="${product.images[0]}" alt="${
                product.name
              }" class="product-image" loading="lazy">
              <div class="product-info">
                <h4 style="font-size: 0.9rem; margin-bottom: 0.5rem;">${
                  product.name
                }</h4>
                <div class="rating-stars">${generateStarRating(
                  product.rating
                )}</div>
                <div class="price" style="font-weight: 600; color: var(--accent-color); margin: 0.5rem 0;">UGX ${product.price.toLocaleString()}</div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart(${
                  product.id
                }, this)" style="width: 100%; padding: 0.5rem; background: var(--accent-color); color: #121212; border: none; border-radius: 4px; font-weight: 600; cursor: pointer;">
                  <i class="fas fa-cart-plus"></i> Add to Cart
                </button>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
        ${
          categoryProducts.length === 0
            ? '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No products found in this category.</p>'
            : ""
        }
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  // Close modal when clicking outside
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

// Initialize tab system
function initTabSystem() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tabId = btn.dataset.tab;

      // Update active tab button
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Update active tab pane
      tabPanes.forEach((pane) => pane.classList.remove("active"));
      document.getElementById(`${tabId}-tab`).classList.add("active");

      currentTab = tabId;
    });
  });
}

// Initialize view toggle
function initViewToggle() {
  const listBtn = document.getElementById("list-view-btn");
  const gridBtn = document.getElementById("grid-view-btn");

  if (listBtn && gridBtn) {
    listBtn.addEventListener("click", () => {
      setView("list");
      listBtn.classList.add("active");
      gridBtn.classList.remove("active");
    });

    gridBtn.addEventListener("click", () => {
      setView("grid");
      gridBtn.classList.add("active");
      listBtn.classList.remove("active");
    });
  }

  // Initialize Smart Collections view controls
  initSmartCollectionsViewControls();
}

// Initialize Smart Collections view controls
function initSmartCollectionsViewControls() {
  const cardsViewBtn = document.getElementById("cards-view");
  const listViewBtn = document.getElementById("list-view");
  const compactViewBtn = document.getElementById("compact-view");
  const aiToggle = document.getElementById("ai-toggle");

  // View control handlers
  if (cardsViewBtn) {
    cardsViewBtn.addEventListener("click", () => {
      setSmartCollectionsView("cards");
      updateViewButtons("cards");
    });
  }

  if (listViewBtn) {
    listViewBtn.addEventListener("click", () => {
      setSmartCollectionsView("list");
      updateViewButtons("list");
    });
  }

  if (compactViewBtn) {
    compactViewBtn.addEventListener("click", () => {
      setSmartCollectionsView("compact");
      updateViewButtons("compact");
    });
  }

  // AI toggle handler
  if (aiToggle) {
    aiToggle.addEventListener("change", () => {
      toggleAIRecommendations(aiToggle.checked);
    });
  }

  // Initialize smart tabs
  initSmartTabs();
}

// Update view buttons active state
function updateViewButtons(activeView) {
  const viewBtns = document.querySelectorAll(".view-btn");
  viewBtns.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.dataset.view === activeView) {
      btn.classList.add("active");
    }
  });
}

// Set Smart Collections view
function setSmartCollectionsView(view) {
  const showcases = document.querySelectorAll(".products-grid-smart");
  showcases.forEach((showcase) => {
    showcase.className = `products-grid-smart ${view}-view`;
  });

  // Re-render current active tab with new view
  const activeTab = document.querySelector(".smart-tab.active");
  if (activeTab) {
    const tabType = activeTab.dataset.tab;
    renderSmartCollectionProducts(tabType, view);
  }
}

// Toggle AI Recommendations
function toggleAIRecommendations(enabled) {
  const aiIndicators = document.querySelectorAll(".ai-indicator, .ai-badge");
  const smartTabs = document.querySelectorAll(".smart-tab");

  if (enabled) {
    // Show AI features
    aiIndicators.forEach((indicator) => {
      indicator.style.display = "block";
    });

    // Enable AI-powered sorting
    smartTabs.forEach((tab) => {
      tab.style.opacity = "1";
      tab.style.pointerEvents = "auto";
    });

    console.log("AI Recommendations enabled");
  } else {
    // Hide AI features
    aiIndicators.forEach((indicator) => {
      indicator.style.display = "none";
    });

    // Show basic sorting only
    smartTabs.forEach((tab) => {
      if (tab.dataset.tab !== "trending") {
        tab.style.opacity = "0.5";
        tab.style.pointerEvents = "none";
      }
    });

    console.log("AI Recommendations disabled");
  }
}

// Initialize Smart Tabs
function initSmartTabs() {
  const smartTabs = document.querySelectorAll(".smart-tab");

  smartTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const tabType = tab.dataset.tab;

      // Update active tab
      smartTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      // Show corresponding showcase pane
      const showcasePanes = document.querySelectorAll(".showcase-pane");
      showcasePanes.forEach((pane) => pane.classList.remove("active"));

      const targetPane = document.getElementById(`${tabType}-showcase`);
      if (targetPane) {
        targetPane.classList.add("active");
      }

      // Render products for this tab
      const currentView =
        document.querySelector(".view-btn.active")?.dataset.view || "cards";
      renderSmartCollectionProducts(tabType, currentView);
    });
  });
}

// Render Smart Collection Products
function renderSmartCollectionProducts(tabType, view = "cards") {
  let products = [];

  switch (tabType) {
    case "trending":
      products = productsData
        .filter((p) => p.isTrending)
        .sort((a, b) => (b.viewCount || 0) - (a.viewCount || 0))
        .slice(0, 8);
      break;

    case "ai-picks":
      products = productsData
        .filter((p) => p.aiScore && p.aiScore > 8.0)
        .sort((a, b) => (b.aiScore || 0) - (a.aiScore || 0))
        .slice(0, 8);
      break;

    case "flash-deals":
      products = productsData
        .filter((p) => p.isFlashDeal || p.discount > 20)
        .sort((a, b) => (b.discount || 0) - (a.discount || 0))
        .slice(0, 8);
      break;

    case "social":
      products = productsData
        .filter((p) => p.socialScore && p.socialScore > 85)
        .sort((a, b) => (b.socialScore || 0) - (a.socialScore || 0))
        .slice(0, 8);
      break;

    default:
      products = productsData.slice(0, 8);
  }

  const container = document.getElementById(`${tabType}-products`);
  if (container) {
    renderSmartProducts(products, container, view);
  }
}

// Render Smart Products with different views
function renderSmartProducts(products, container, view) {
  if (!container) return;

  container.innerHTML = "";

  products.forEach((product) => {
    const productCard = createSmartProductCard(product, view);
    container.appendChild(productCard);
  });
}

// Create Smart Product Card with enhanced features
function createSmartProductCard(product, view = "cards") {
  const productCard = document.createElement("div");
  productCard.className = `product-card smart-card ${view}-view`;

  const stars = generateStarRating(product.rating);
  const isInWishlist = wishlist.some((item) => item.id === product.id);
  const wishlistIcon = isInWishlist ? "fas fa-heart" : "far fa-heart";

  // Generate badges
  let badges = "";
  if (product.aiScore && product.aiScore > 8.5) {
    badges += '<span class="badge badge-ai">AI Pick</span>';
  }
  if (product.isFlashDeal) {
    badges += '<span class="badge badge-hot">Flash Deal</span>';
  }
  if (product.isTrending) {
    badges += '<span class="badge badge-new">Trending</span>';
  }

  // Generate features for compact view
  let featuresHTML = "";
  if (view === "cards" && product.features) {
    featuresHTML = product.features
      .slice(0, 3)
      .map((feature) => `<span class="feature-tag">${feature}</span>`)
      .join("");
  }

  // Stock indicator
  let stockClass = "stock-indicator";
  let stockText = "In Stock";
  if (product.stock < 10) {
    stockClass += " low";
    stockText = `Only ${product.stock} left`;
  } else if (product.stock === 0) {
    stockClass += " out";
    stockText = "Out of Stock";
  }

  if (view === "list") {
    productCard.innerHTML = `
      <div class="product-image-container">
        <img src="${product.images[0]}" alt="${
      product.name
    }" class="product-image" loading="lazy">
        <div class="product-badge">${badges}</div>
        <div class="product-quick-actions">
          <button class="quick-action-btn" onclick="toggleWishlist(${
            product.id
          })" title="Add to Wishlist">
            <i class="${wishlistIcon}"></i>
          </button>
          <button class="quick-action-btn" onclick="quickView(${
            product.id
          })" title="Quick View">
            <i class="far fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-info-enhanced">
        <div class="product-meta">
          <span class="product-brand">${product.brand}</span>
          <div class="product-stock">
            <div class="${stockClass}"></div>
            <span>${stockText}</span>
          </div>
        </div>
        <h3 class="product-title-enhanced">${product.name}</h3>
        <div class="product-rating-enhanced">
          <div class="rating-stars">${stars}</div>
          <span class="rating-count">(${product.viewCount || 0} reviews)</span>
        </div>
        <div class="product-price-enhanced">
          <div class="price-main">UGX ${product.price.toLocaleString()}</div>
          <div class="price-comparison">
            ${
              product.discount > 0
                ? `<div class="price-original">UGX ${product.originalPrice.toLocaleString()}</div>`
                : ""
            }
            ${
              product.discount > 0
                ? `<div class="price-savings">Save ${product.discount}%</div>`
                : ""
            }
          </div>
        </div>
        <div class="product-actions-enhanced">
          <button class="btn-primary-enhanced" onclick="addToCart(${
            product.id
          }, this)">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn-secondary-enhanced" onclick="quickView(${
            product.id
          })">
            <i class="far fa-eye"></i>
          </button>
        </div>
      </div>
    `;
  } else if (view === "compact") {
    productCard.innerHTML = `
      <div class="product-image-container">
        <img src="${product.images[0]}" alt="${
      product.name
    }" class="product-image" loading="lazy">
        <div class="product-badge">${badges}</div>
      </div>
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-title">${product.name}</h3>
        <div class="rating-stars">${stars}</div>
        <div class="product-price-row">
          <div>
            ${
              product.discount > 0
                ? `<span class="price-original">UGX ${product.originalPrice.toLocaleString()}</span>`
                : ""
            }
            <span class="price">UGX ${product.price.toLocaleString()}</span>
          </div>
          ${
            product.discount > 0
              ? `<span class="discount-badge">${product.discount}% OFF</span>`
              : ""
          }
        </div>
        <div class="product-actions-mobile">
          <button class="add-to-cart-mobile" onclick="addToCart(${
            product.id
          }, this)">
            <i class="fas fa-cart-plus"></i>
          </button>
          <button class="wishlist-btn-mobile ${
            isInWishlist ? "active" : ""
          }" onclick="toggleWishlist(${product.id})">
            <i class="${wishlistIcon}"></i>
          </button>
          <button class="quick-view-btn-mobile" onclick="quickView(${
            product.id
          })">
            <i class="far fa-eye"></i>
          </button>
        </div>
      </div>
    `;
  } else {
    // Cards view (default)
    productCard.innerHTML = `
      <div class="product-image-container">
        <img src="${product.images[0]}" alt="${
      product.name
    }" class="product-image" loading="lazy">
        <div class="product-badge">${badges}</div>
        <div class="product-quick-actions">
          <button class="quick-action-btn" onclick="toggleWishlist(${
            product.id
          })" title="Add to Wishlist">
            <i class="${wishlistIcon}"></i>
          </button>
          <button class="quick-action-btn" onclick="quickView(${
            product.id
          })" title="Quick View">
            <i class="far fa-eye"></i>
          </button>
        </div>
      </div>
      <div class="product-info-enhanced">
        <div class="product-meta">
          <span class="product-brand">${product.brand}</span>
          <div class="product-stock">
            <div class="${stockClass}"></div>
            <span>${stockText}</span>
          </div>
        </div>
        <h3 class="product-title-enhanced">${product.name}</h3>
        ${
          featuresHTML
            ? `<div class="product-features">${featuresHTML}</div>`
            : ""
        }
        <div class="product-rating-enhanced">
          <div class="rating-stars">${stars}</div>
          <span class="rating-count">(${product.viewCount || 0})</span>
        </div>
        <div class="product-price-enhanced">
          <div class="price-main">UGX ${product.price.toLocaleString()}</div>
          <div class="price-comparison">
            ${
              product.discount > 0
                ? `<div class="price-original">UGX ${product.originalPrice.toLocaleString()}</div>`
                : ""
            }
            ${
              product.discount > 0
                ? `<div class="price-savings">Save ${product.discount}%</div>`
                : ""
            }
          </div>
        </div>
        <div class="product-actions-enhanced">
          <button class="btn-primary-enhanced" onclick="addToCart(${
            product.id
          }, this)">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn-secondary-enhanced" onclick="quickView(${
            product.id
          })">
            <i class="far fa-eye"></i>
          </button>
        </div>
      </div>
    `;
  }

  return productCard;
}

// Set view mode
function setView(view) {
  currentView = view;
  const containers = document.querySelectorAll(".products-container");

  containers.forEach((container) => {
    container.classList.remove("list-view", "grid-view");
    container.classList.add(`${view}-view`);
  });

  // Re-render current products
  renderTrendingProducts();
  renderFeaturedProducts();
  renderBestSellers();
}

// Render trending products
function renderTrendingProducts() {
  const trendingProducts = document.getElementById("trending-products");
  const trending = productsData
    .filter((product) => product.isTrending)
    .slice(0, 8);
  renderProductsInContainer(trending, trendingProducts);
}

// Render featured products
function renderFeaturedProducts() {
  const featuredProducts = document.getElementById("featured-products");
  const featured = productsData
    .filter((product) => product.isFeatured)
    .slice(0, 8);
  renderProductsInContainer(featured, featuredProducts);
}

// Render best sellers
function renderBestSellers() {
  const bestSellers = document.getElementById("best-sellers");
  const best = productsData
    .filter((product) => product.isBestSeller)
    .slice(0, 8);
  renderProductsInContainer(best, bestSellers);
}

// Render products in container with current view
function renderProductsInContainer(products, container) {
  if (!container) return;

  container.innerHTML = "";

  products.forEach((product) => {
    const productCard = createMobileProductCard(product);
    container.appendChild(productCard);
  });
}

// Create mobile-optimized product card
function createMobileProductCard(product) {
  const productCard = document.createElement("div");
  productCard.className = "product-card";

  const stars = generateStarRating(product.rating);
  const isInWishlist = wishlist.some((item) => item.id === product.id);
  const wishlistIcon = isInWishlist ? "fas fa-heart" : "far fa-heart";

  productCard.innerHTML = `
    <img src="${product.images[0]}" alt="${
    product.name
  }" class="product-image" loading="lazy">
    <div class="product-info">
      <div class="product-category">${product.category}</div>
      <h3 class="product-title">${product.name}</h3>
      <div class="rating-stars">${stars}</div>
      <div class="product-price-row">
        <div>
          ${
            product.discount > 0
              ? `<span class="price-original">UGX ${product.originalPrice.toLocaleString()}</span>`
              : ""
          }
          <span class="price">UGX ${product.price.toLocaleString()}</span>
        </div>
        ${
          product.discount > 0
            ? `<span class="discount-badge">${product.discount}% OFF</span>`
            : ""
        }
      </div>
      <div class="product-actions-mobile">
        <button class="add-to-cart-mobile" onclick="addToCart(${
          product.id
        }, this)">
          <i class="fas fa-cart-plus"></i> Add to Cart
        </button>
        <button class="wishlist-btn-mobile ${
          isInWishlist ? "active" : ""
        }" onclick="toggleWishlist(${product.id})">
          <i class="${wishlistIcon}"></i>
        </button>
        <button class="quick-view-btn-mobile" onclick="quickView(${
          product.id
        })">
          <i class="far fa-eye"></i>
        </button>
      </div>
    </div>
  `;

  return productCard;
}

// Testimonials Carousel Functionality
function initTestimonialsCarousel() {
  const testimonialsContainer = document.getElementById(
    "testimonials-container"
  );
  if (!testimonialsContainer) return;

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
  const testimonialCard = document.querySelector(".testimonial-card");

  if (!track || !testimonialCard) return;

  const cardWidth = testimonialCard.offsetWidth + 32; // width + gap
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
  const leftArrow = document.getElementById("promo-arrow-left");
  const rightArrow = document.getElementById("promo-arrow-right");
  const promoSlides = document.querySelector(".promo-slides");

  if (slides.length === 0) return;

  // Set up automatic slide change (4.5 seconds for better UX)
  promoSlideInterval = setInterval(nextPromoSlide, 4500);

  // Add click event to indicators
  indicators.forEach((indicator, index) => {
    indicator.addEventListener("click", () => {
      goToPromoSlide(index);
    });
  });

  // Add arrow button events (desktop only)
  if (leftArrow && rightArrow) {
    leftArrow.addEventListener("click", () => {
      goToPromoSlide((currentPromoSlide - 1 + slides.length) % slides.length);
    });

    rightArrow.addEventListener("click", () => {
      goToPromoSlide((currentPromoSlide + 1) % slides.length);
    });
  }

  // Enhanced touch/swipe events for mobile
  if (promoSlides) {
    let startX = 0;
    let startY = 0;
    let endX = 0;
    let endY = 0;
    let isSwiping = false;

    promoSlides.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isSwiping = true;
      clearInterval(promoSlideInterval); // Pause auto-slide on touch
    });

    promoSlides.addEventListener("touchmove", (e) => {
      if (!isSwiping) return;
      endX = e.touches[0].clientX;
      endY = e.touches[0].clientY;
    });

    promoSlides.addEventListener("touchend", (e) => {
      if (!isSwiping) return;
      handleSwipe();
      isSwiping = false;
      // Resume auto-slide after user interaction
      setTimeout(() => {
        promoSlideInterval = setInterval(nextPromoSlide, 4500);
      }, 5000);
    });

    function handleSwipe() {
      const diffX = startX - endX;
      const diffY = startY - endY;
      const threshold = 50; // Minimum swipe distance

      // Check if horizontal swipe is greater than vertical
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > threshold) {
        if (diffX > 0) {
          // Swipe left - next slide
          goToPromoSlide((currentPromoSlide + 1) % slides.length);
        } else {
          // Swipe right - previous slide
          goToPromoSlide(
            (currentPromoSlide - 1 + slides.length) % slides.length
          );
        }
      }
    }
  }
}

function nextPromoSlide() {
  const slides = document.querySelectorAll(".promo-slide");
  const indicators = document.querySelectorAll(".promo-indicator");

  if (slides.length === 0 || indicators.length === 0) return;

  // Remove active class from current slide and indicator
  if (slides[currentPromoSlide])
    slides[currentPromoSlide].classList.remove("active");
  if (indicators[currentPromoSlide])
    indicators[currentPromoSlide].classList.remove("active");

  // Move to next slide
  currentPromoSlide = (currentPromoSlide + 1) % slides.length;

  // Add active class to new slide and indicator
  if (slides[currentPromoSlide])
    slides[currentPromoSlide].classList.add("active");
  if (indicators[currentPromoSlide])
    indicators[currentPromoSlide].classList.add("active");
}

function goToPromoSlide(slideIndex) {
  const slides = document.querySelectorAll(".promo-slide");
  const indicators = document.querySelectorAll(".promo-indicator");

  if (slides.length === 0 || indicators.length === 0) return;

  // Remove active class from current slide and indicator
  if (slides[currentPromoSlide])
    slides[currentPromoSlide].classList.remove("active");
  if (indicators[currentPromoSlide])
    indicators[currentPromoSlide].classList.remove("active");

  // Set new current slide
  currentPromoSlide = slideIndex;

  // Add active class to new slide and indicator
  if (slides[currentPromoSlide])
    slides[currentPromoSlide].classList.add("active");
  if (indicators[currentPromoSlide])
    indicators[currentPromoSlide].classList.add("active");

  // Reset the interval
  clearInterval(promoSlideInterval);
  promoSlideInterval = setInterval(nextPromoSlide, 4500);
}

function scrollToActivePromoSlide() {
  const promoSlides = document.querySelector(".promo-slides");
  const activeSlide = document.querySelector(".promo-slide.active");

  if (promoSlides && activeSlide) {
    const slideWidth = activeSlide.offsetWidth + 16; // width + gap
    const scrollLeft = currentPromoSlide * slideWidth;
    promoSlides.scrollTo({
      left: scrollLeft,
      behavior: "smooth",
    });
  }
}

// Update promo indicators based on scroll position for mobile
function updatePromoIndicatorsOnScroll() {
  if (window.innerWidth > 768) return;

  const promoSlides = document.querySelector(".promo-slides");
  const indicators = document.querySelectorAll(".promo-indicator");

  if (!promoSlides) return;

  const scrollLeft = promoSlides.scrollLeft;
  const slideWidth = promoSlides.querySelector(".promo-slide").offsetWidth + 16;
  const activeIndex = Math.round(scrollLeft / slideWidth);

  // Update currentPromoSlide variable
  currentPromoSlide = Math.min(activeIndex, indicators.length - 1);

  // Update indicators
  indicators.forEach((indicator, index) => {
    indicator.classList.toggle("active", index === currentPromoSlide);
  });
}

// Add scroll event listener for mobile indicator updates
document.addEventListener("DOMContentLoaded", function () {
  const promoSlides = document.querySelector(".promo-slides");
  if (promoSlides) {
    promoSlides.addEventListener("scroll", updatePromoIndicatorsOnScroll);
  }
});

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

  // Add pinch-to-zoom functionality for mobile
  addPinchToZoom();

  // Open the modal
  openModal(productModal);
}

// Add pinch-to-zoom functionality
function addPinchToZoom() {
  const mainImage = document.getElementById("main-product-image");
  if (!mainImage) return;

  let scale = 1;
  let panning = false;
  let pointX = 0;
  let pointY = 0;
  let start = { x: 0, y: 0 };

  // Touch events for pinch-to-zoom
  mainImage.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2) {
      // Pinch start
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.sqrt(
        Math.pow(touch2.clientX - touch1.clientX, 2) +
          Math.pow(touch2.clientY - touch1.clientY, 2)
      );
      mainImage.dataset.initialDistance = distance;
      mainImage.dataset.initialScale = scale;
    } else if (e.touches.length === 1) {
      // Pan start
      panning = true;
      start.x = e.touches[0].clientX - pointX;
      start.y = e.touches[0].clientY - pointY;
    }
  });

  mainImage.addEventListener("touchmove", (e) => {
    e.preventDefault();

    if (e.touches.length === 2) {
      // Pinch zoom
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const distance = Math.sqrt(
        Math.pow(touch2.clientX - touch1.clientX, 2) +
          Math.pow(touch2.clientY - touch1.clientY, 2)
      );

      const initialDistance = parseFloat(mainImage.dataset.initialDistance);
      const initialScale = parseFloat(mainImage.dataset.initialScale);
      scale = Math.min(
        Math.max(1, initialScale * (distance / initialDistance)),
        3
      );

      mainImage.style.transform = `translate(${pointX}px, ${pointY}px) scale(${scale})`;
    } else if (e.touches.length === 1 && panning && scale > 1) {
      // Pan
      pointX = e.touches[0].clientX - start.x;
      pointY = e.touches[0].clientY - start.y;
      mainImage.style.transform = `translate(${pointX}px, ${pointY}px) scale(${scale})`;
    }
  });

  mainImage.addEventListener("touchend", () => {
    panning = false;
  });

  // Double-tap to zoom
  let lastTap = 0;
  mainImage.addEventListener("touchend", (e) => {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTap;

    if (tapLength < 500 && tapLength > 0) {
      // Double tap detected
      if (scale === 1) {
        scale = 2;
        pointX = 0;
        pointY = 0;
      } else {
        scale = 1;
        pointX = 0;
        pointY = 0;
      }
      mainImage.style.transform = `translate(${pointX}px, ${pointY}px) scale(${scale})`;
    }

    lastTap = currentTime;
  });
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

  // Set appropriate class for related products
  relatedProductsGrid.className = "products-container list-view";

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
    }" class="product-image" loading="lazy">
      <div class="product-info">
        <div class="product-category">${product.category}</div>
        <h3 class="product-title">${product.name}</h3>
        <div class="rating-stars">${stars}</div>
        <div class="product-price-row">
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
          </div>
          ${
            product.discount > 0
              ? `<span class="discount-badge">${product.discount}% OFF</span>`
              : ""
          }
        </div>
        <div class="product-actions-mobile">
          <button class="add-to-cart-mobile" onclick="addToCart(${
            product.id
          }, this)">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="wishlist-btn-mobile ${
            isInWishlist ? "active" : ""
          }" onclick="toggleWishlist(${product.id})">
            <i class="${wishlistIcon}"></i>
          </button>
          <button class="quick-view-btn-mobile" onclick="quickView(${
            product.id
          })">
            <i class="far fa-eye"></i>
          </button>
        </div>
      </div>
    `;

    relatedProductsGrid.appendChild(productCard);
  });

  // Add skeleton loading effect
  if (relatedProducts.length === 0) {
    showSkeletonLoaders(relatedProductsGrid);
  }
}

// =============================================
// CATEGORY CAROUSEL FUNCTIONALITY
// =============================================
let categoryCarouselIntervals = [];

function startCategoryCarousels() {
  // Clear existing intervals
  categoryCarouselIntervals.forEach((interval) => clearInterval(interval));
  categoryCarouselIntervals = [];

  smartCategories.forEach((category, categoryIndex) => {
    let currentImageIndex = 0;

    const interval = setInterval(() => {
      const categoryCard = document.querySelector(
        `[data-category-index="${categoryIndex}"]`
      );
      if (!categoryCard) return;

      const images = categoryCard.querySelectorAll(".category-bg-image");
      if (images.length === 0) return;

      // Hide current image
      images[currentImageIndex].classList.remove("active");

      // Move to next image
      currentImageIndex = (currentImageIndex + 1) % images.length;

      // Show next image
      images[currentImageIndex].classList.add("active");
    }, 900); // Change every 0.9 seconds

    categoryCarouselIntervals.push(interval);
  });
}

// =============================================
// HELPER FUNCTIONS
// =============================================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// =============================================
// CONTINUE SHOPPING BUTTON FUNCTIONALITY
// =============================================
if (continueShoppingBtn) {
  continueShoppingBtn.addEventListener("click", (e) => {
    e.preventDefault();
    closeModal(cartModal);
    console.log("Redirecting to products page...");
  });
}

// =============================================
// ACCESSIBILITY IMPROVEMENTS
// =============================================
// Keyboard navigation for tabs
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    const activeTab = document.querySelector(".tab-btn.active");
    if (activeTab && document.activeElement === activeTab) {
      e.preventDefault();
      const tabs = Array.from(document.querySelectorAll(".tab-btn"));
      const currentIndex = tabs.indexOf(activeTab);
      let nextIndex;

      if (e.key === "ArrowLeft") {
        nextIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
      } else {
        nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
      }

      tabs[nextIndex].click();
      tabs[nextIndex].focus();
    }
  }
});

// Focus management for modals
function trapFocus(modal) {
  const focusableElements = modal.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  modal.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  });

  firstElement.focus();
}

// Apply focus trap when modals open
const originalOpenModal = openModal;
openModal = function (modal) {
  originalOpenModal(modal);
  trapFocus(modal);
};

// =============================================
// BACK TO TOP BUTTON
// =============================================
function initBackToTop() {
  const backToTopButton = document.querySelector(".back-to-top");

  // Throttled scroll handler for better performance
  const toggleBackToTopButton = throttle(() => {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  }, 100);

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  window.addEventListener("scroll", toggleBackToTopButton);
  backToTopButton.addEventListener("click", function (e) {
    e.preventDefault();
    scrollToTop();
  });

  toggleBackToTopButton();
}

// =============================================
// RESPONSIVE BEHAVIOR & TOUCH INTERACTIONS
// =============================================
window.addEventListener("resize", function () {
  // Re-render products with current view
  renderTrendingProducts();
  renderFeaturedProducts();
  renderBestSellers();
});

// Add touch interactions for mobile
function addTouchInteractions() {
  // Add swipe support for category chips
  const categoryChips = document.getElementById("categories-chips");
  if (categoryChips) {
    let isDown = false;
    let startX;
    let scrollLeft;

    categoryChips.addEventListener("mousedown", (e) => {
      isDown = true;
      startX = e.pageX - categoryChips.offsetLeft;
      scrollLeft = categoryChips.scrollLeft;
    });

    categoryChips.addEventListener("mouseleave", () => {
      isDown = false;
    });

    categoryChips.addEventListener("mouseup", () => {
      isDown = false;
    });

    categoryChips.addEventListener("mousemove", (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - categoryChips.offsetLeft;
      const walk = (x - startX) * 2;
      categoryChips.scrollLeft = scrollLeft - walk;
    });
  }
}

// Initialize touch interactions
document.addEventListener("DOMContentLoaded", addTouchInteractions);

// AR Event Listeners
document.addEventListener("DOMContentLoaded", function () {
  const arClose = document.getElementById("ar-close");
  if (arClose) {
    arClose.addEventListener("click", closeARModal);
  }

  const arFlipCamera = document.getElementById("ar-flip-camera");
  if (arFlipCamera) {
    arFlipCamera.addEventListener("click", () => {
      arFacingMode = arFacingMode === "user" ? "environment" : "user";
      if (arStream) {
        arStream.getTracks().forEach((track) => track.stop());
      }
      initARCamera();
    });
  }

  const arCapture = document.getElementById("ar-capture");
  if (arCapture) {
    arCapture.addEventListener("click", () => {
      const video = document.getElementById("ar-video");
      const canvas = document.getElementById("ar-canvas");
      const ctx = canvas.getContext("2d");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0);

      canvas.toBlob(
        (blob) => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = `ar-tryout-${arCurrentProduct.name.replace(
            /\s+/g,
            "-"
          )}.jpg`;
          a.click();
          URL.revokeObjectURL(url);
        },
        "image/jpeg",
        0.9
      );
    });
  }

  const arAddToCart = document.getElementById("ar-add-to-cart");
  if (arAddToCart) {
    arAddToCart.addEventListener("click", () => {
      if (arCurrentProduct) {
        addToCart(arCurrentProduct.id);
      }
    });
  }

  const colorOptions = document.querySelectorAll(".ar-color-option");
  colorOptions.forEach((option) => {
    option.addEventListener("click", () => {
      colorOptions.forEach((opt) => opt.classList.remove("active"));
      option.classList.add("active");
    });
  });
});

// =============================================
// NEWSLETTER SUBMISSION
// =============================================
const newsletterForm = document.querySelector(".newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = this.querySelector(".newsletter-input").value;

    if (validateEmail(email)) {
      // Show loading
      loadingOverlay.classList.add("active");
      loadingText.textContent = "Subscribing...";

      setTimeout(() => {
        loadingOverlay.classList.remove("active");
        alert("Thank you for subscribing to our newsletter!");
        this.reset();
      }, 1000);
    } else {
      alert("Please enter a valid email address.");
    }
  });
}

// =============================================
// SKELETON LOADERS
// =============================================
function showSkeletonLoaders(container) {
  const skeletonHTML = `
    <div class="skeleton-card">
      <div class="skeleton-image"></div>
      <div class="skeleton-content">
        <div class="skeleton-line"></div>
        <div class="skeleton-line short"></div>
        <div class="skeleton-line"></div>
      </div>
    </div>
  `.repeat(4);

  container.innerHTML = skeletonHTML;
}

// =============================================
// PERFORMANCE OPTIMIZATIONS
// =============================================
// Lazy load images
function lazyLoadImages() {
  const images = document.querySelectorAll('img[loading="lazy"]');

  if ("IntersectionObserver" in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.remove("lazy");
          observer.unobserve(img);
        }
      });
    });

    images.forEach((img) => imageObserver.observe(img));
  }
}

// Initialize lazy loading
document.addEventListener("DOMContentLoaded", lazyLoadImages);

// Show Free Shipping Deal
function showFreeShippingDeal() {
  loadingOverlay.classList.add("active");
  loadingText.textContent = "Loading deal details...";

  setTimeout(() => {
    loadingOverlay.classList.remove("active");

    const freeShippingDeal = {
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
      type: "promotion",
    };

    const modal = document.createElement("div");
    modal.className = "modal active";
    modal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3 class="modal-title">Free Shipping Deal</h3>
          <button class="close-modal" onclick="this.closest('.modal').remove()">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="modal-body">
          <div class="result-detail-view">
            <div class="result-detail-header">
              <img src="${freeShippingDeal.image}" alt="${freeShippingDeal.title}" class="result-detail-image" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 1rem;">
              <div class="result-detail-badge" style="position: absolute; top: 10px; right: 10px; background: #2196F3; color: white; padding: 0.3rem 0.8rem; border-radius: 20px; font-size: 0.7rem; font-weight: 700;">PROMOTION</div>
            </div>
            <div class="result-detail-content">
              <h1 class="result-detail-title" style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">${freeShippingDeal.title}</h1>
              <p class="result-detail-description" style="color: var(--text-secondary); margin-bottom: 1.5rem; line-height: 1.6;">${freeShippingDeal.description}</p>
              <div class="promo-code" style="background: var(--accent-color); color: #121212; padding: 1rem; border-radius: 8px; text-align: center; font-weight: 700; font-size: 1.2rem; margin-bottom: 1.5rem;">${freeShippingDeal.code}</div>
              <div class="result-detail-meta" style="display: grid; gap: 1rem; margin-bottom: 1.5rem;">
                <div class="meta-item" style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border-color);">
                  <span class="meta-label" style="font-weight: 600;">Valid Until</span>
                  <span class="meta-value">${freeShippingDeal.validUntil}</span>
                </div>
                <div class="meta-item" style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border-color);">
                  <span class="meta-label" style="font-weight: 600;">Category</span>
                  <span class="meta-value">${freeShippingDeal.category}</span>
                </div>
                <div class="meta-item" style="display: flex; justify-content: space-between; padding: 0.5rem 0;">
                  <span class="meta-label" style="font-weight: 600;">Terms</span>
                  <span class="meta-value">${freeShippingDeal.terms}</span>
                </div>
              </div>
              <div class="result-detail-actions" style="display: flex; gap: 1rem;">
                <button class="btn btn-primary" onclick="copyPromoCode('${freeShippingDeal.code}')" style="flex: 1; padding: 0.8rem; background: var(--accent-color); color: #121212; border: none; border-radius: 4px; font-weight: 600; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
                  <i class="fas fa-copy"></i> Copy Code
                </button>
                <button class="btn btn-secondary" onclick="window.open('offer-promotion.html', '_blank')" style="padding: 0.8rem 1.5rem; background: var(--card-bg); border: 2px solid var(--border-color); border-radius: 4px; cursor: pointer; color: var(--text-primary); display: flex; align-items: center; gap: 0.5rem;">
                  <i class="fas fa-external-link-alt"></i> View All Deals
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    // Close modal when clicking outside
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  }, 800);
}

// Copy promo code function
function copyPromoCode(code) {
  navigator.clipboard
    .writeText(code)
    .then(() => {
      alert(`Promo code ${code} copied to clipboard!`);
    })
    .catch(() => {
      alert(`Promo code: ${code}`);
    });
}

// Search products function for voice assistant
function searchProducts(query) {
  const products = [
    {
      id: 1,
      name: "Wireless Bluetooth Headphones",
      category: "Electronics",
      brand: "SoundMax",
      price: 120000,
    },
    {
      id: 2,
      name: "Smart Fitness Watch",
      category: "Electronics",
      brand: "FitTech",
      price: 250000,
    },
    {
      id: 3,
      name: "Men's Casual T-Shirt",
      category: "Fashion",
      brand: "Nike",
      price: 35000,
    },
    {
      id: 4,
      name: "Women's Summer Dress",
      category: "Fashion",
      brand: "Zara",
      price: 85000,
    },
    {
      id: 5,
      name: "Ceramic Plant Pot Set",
      category: "Home & Kitchen",
      brand: "HomeDecor",
      price: 75000,
    },
    {
      id: 6,
      name: "Kitchen Mixer Grinder",
      category: "Home & Kitchen",
      brand: "Prestige",
      price: 85000,
    },
    {
      id: 7,
      name: "Laptop Backpack",
      category: "Fashion",
      brand: "UrbanGear",
      price: 45000,
    },
    {
      id: 8,
      name: "Smartphone X1",
      category: "Electronics",
      brand: "TechPro",
      price: 850000,
    },
    {
      id: 9,
      name: "Running Shoes",
      category: "Sports & Fitness",
      brand: "RunMax",
      price: 120000,
    },
    {
      id: 10,
      name: "Wireless Earbuds",
      category: "Electronics",
      brand: "SoundBuds",
      price: 80000,
    },
    {
      id: 11,
      name: "Office Chair",
      category: "Home & Kitchen",
      brand: "ComfortPro",
      price: 150000,
    },
    {
      id: 12,
      name: "Skincare Set",
      category: "Beauty & Health",
      brand: "GlowCare",
      price: 65000,
    },
    {
      id: 13,
      name: "Yoga Mat",
      category: "Sports & Fitness",
      brand: "FlexiMat",
      price: 35000,
    },
    {
      id: 14,
      name: "Gaming Mechanical Keyboard",
      category: "Electronics",
      brand: "GamePro",
      price: 95000,
    },
    {
      id: 15,
      name: "4K Webcam Pro",
      category: "Electronics",
      brand: "StreamTech",
      price: 180000,
    },
    {
      id: 16,
      name: "Designer Hoodie",
      category: "Fashion",
      brand: "UrbanStyle",
      price: 75000,
    },
    {
      id: 17,
      name: "Smart Air Fryer",
      category: "Home & Kitchen",
      brand: "ChefMaster",
      price: 220000,
    },
    {
      id: 18,
      name: "Vitamin C Serum Set",
      category: "Beauty & Health",
      brand: "GlowLab",
      price: 85000,
    },
    {
      id: 19,
      name: "Resistance Bands Set",
      category: "Sports & Fitness",
      brand: "FitPro",
      price: 45000,
    },
    {
      id: 20,
      name: "Digital Planner Pro",
      category: "Books & Stationery",
      brand: "PlannerPro",
      price: 25000,
    },
  ];

  if (!query || query.trim() === "") {
    return [];
  }

  const searchTerm = query.toLowerCase().trim();
  const results = [];

  // Exact matches first
  for (const product of products) {
    if (product.name.toLowerCase().includes(searchTerm)) {
      results.push(product);
    }
  }

  // If no exact name matches, try category/brand
  if (results.length === 0) {
    for (const product of products) {
      if (
        product.category.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm)
      ) {
        results.push(product);
      }
    }
  }

  return results.slice(0, 8);
}

// Make searchProducts available globally
window.searchProducts = searchProducts;
