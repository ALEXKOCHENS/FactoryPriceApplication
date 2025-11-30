// ========== ENHANCED PRODUCTS DATA (200 products) ==========
const products = [
  // Electronics - Samsung (25 products)
  {
    id: 1,
    name: "Samsung Galaxy S23 Ultra",
    description: "Latest flagship smartphone with advanced camera and S Pen",
    price: 3200000,
    originalPrice: 3500000,
    category: "Electronics",
    subcategory: "Mobile Phones",
    brand: "Samsung",
    rating: 4.8,
    ratingCount: 124,
    images: [
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Ftc3VuZyUyMHBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2Ftc3VuZyUyMHBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New", "Trending"],
    colors: ["Black", "Silver", "Green"],
    sizes: ["128GB", "256GB", "512GB"],
    stock: 15,
    discount: 9,
    specifications: {
      Display: "6.8-inch Dynamic AMOLED",
      Processor: "Snapdragon 8 Gen 2",
      RAM: "12GB",
      Storage: "256GB/512GB/1TB",
      Camera: "200MP + 10MP + 10MP + 12MP",
      Battery: "5000mAh",
      OS: "Android 13",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 2,
    name: "Samsung Galaxy Tab S8",
    description: "Premium Android tablet with S Pen included",
    price: 1800000,
    originalPrice: 2000000,
    category: "Electronics",
    subcategory: "Tablets",
    brand: "Samsung",
    rating: 4.6,
    ratingCount: 76,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFibGV0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New"],
    colors: ["Silver", "Pink Gold"],
    sizes: ["128GB", "256GB"],
    stock: 12,
    discount: 10,
    specifications: {
      Display: "11-inch LTPS TFT",
      Processor: "Snapdragon 8 Gen 1",
      RAM: "8GB",
      Storage: "128GB/256GB",
      Camera: "13MP + 6MP",
      Battery: "8000mAh",
      OS: "Android 12",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3,
    name: "Samsung 55-inch QLED TV",
    description: "4K Smart TV with Quantum Dot technology",
    price: 2800000,
    originalPrice: 3200000,
    category: "Electronics",
    subcategory: "Televisions",
    brand: "Samsung",
    rating: 4.7,
    ratingCount: 43,
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGVsZXZpc2lvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Sale"],
    colors: ["Black"],
    sizes: ["55-inch"],
    stock: 8,
    discount: 13,
    specifications: {
      Display: "55-inch QLED",
      Resolution: "4K UHD",
      "Smart TV": "Tizen OS",
      "HDR Support": "HDR10+",
      "Refresh Rate": "120Hz",
      Connectivity: "4x HDMI, 2x USB",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 4,
    name: "Samsung Galaxy Watch 5",
    description: "Premium smartwatch with advanced health tracking",
    price: 950000,
    originalPrice: 1100000,
    category: "Electronics",
    subcategory: "Wearables",
    brand: "Samsung",
    rating: 4.5,
    ratingCount: 52,
    images: [
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXBwbGUlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Trending"],
    colors: ["Graphite", "Silver", "Pink Gold"],
    sizes: ["40mm", "44mm"],
    stock: 22,
    discount: 14,
    specifications: {
      Display: "Super AMOLED",
      "Battery Life": "Up to 50 hours",
      Connectivity: "Bluetooth, Wi-Fi, LTE",
      "Water Resistance": "5ATM + IP68",
      "Health Sensors": "BioActive Sensor, Sleep Coaching",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 5,
    name: "Samsung Galaxy Buds2 Pro",
    description: "Premium wireless earbuds with immersive sound",
    price: 650000,
    originalPrice: 750000,
    category: "Electronics",
    subcategory: "Audio",
    brand: "Samsung",
    rating: 4.4,
    ratingCount: 38,
    images: [
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWlycG9kc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New"],
    colors: ["Graphite", "White", "Bora Purple"],
    sizes: [],
    stock: 30,
    discount: 13,
    specifications: {
      "Active Noise Cancellation": "Yes",
      "Battery Life": "Up to 8 hours",
      Connectivity: "Bluetooth 5.3",
      "Water Resistance": "IPX7",
      "360 Audio": "Yes",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  // Electronics - Apple (20 products)
  {
    id: 6,
    name: "iPhone 14 Pro Max",
    description:
      "Apple's premium smartphone with Dynamic Island and A16 Bionic chip",
    price: 4500000,
    originalPrice: 4800000,
    category: "Electronics",
    subcategory: "Mobile Phones",
    brand: "Apple",
    rating: 4.9,
    ratingCount: 98,
    images: [
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c2Ftc3VuZyUyMHBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
      "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2Ftc3VuZyUyMHBob25lfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New", "Best Seller"],
    colors: ["Deep Purple", "Gold", "Silver"],
    sizes: ["128GB", "256GB", "1TB"],
    stock: 8,
    discount: 6,
    specifications: {
      Display: "6.7-inch Super Retina XDR",
      Processor: "A16 Bionic",
      RAM: "6GB",
      Storage: "128GB/256GB/512GB/1TB",
      Camera: "48MP + 12MP + 12MP",
      Battery: "4323mAh",
      OS: "iOS 16",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 7,
    name: "MacBook Pro 14-inch",
    description: "Powerful laptop for professionals and creatives",
    price: 5200000,
    originalPrice: 5500000,
    category: "Electronics",
    subcategory: "Laptops",
    brand: "Apple",
    rating: 4.9,
    ratingCount: 132,
    images: [
      "https://images.unsplash.com/photo-1511385348-a52b4a160dc2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFjYm9va3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "Trending"],
    colors: ["Space Gray", "Silver"],
    sizes: ["512GB", "1TB"],
    stock: 5,
    discount: 5,
    specifications: {
      Display: "14.2-inch Liquid Retina XDR",
      Processor: "Apple M2 Pro",
      RAM: "16GB",
      Storage: "512GB/1TB",
      Graphics: "16-core GPU",
      Battery: "Up to 17 hours",
      OS: "macOS Ventura",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 8,
    name: "Apple Watch Series 8",
    description: "Advanced smartwatch with health monitoring features",
    price: 1800000,
    originalPrice: 2000000,
    category: "Electronics",
    subcategory: "Wearables",
    brand: "Apple",
    rating: 4.7,
    ratingCount: 75,
    images: [
      "https://images.unsplash.com/photo-1551816230-ef5deaed4a26?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXBwbGUlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New"],
    colors: ["Midnight", "Starlight", "Product Red"],
    sizes: ["41mm", "45mm"],
    stock: 18,
    discount: 10,
    specifications: {
      Display: "Always-On Retina LTPO OLED",
      "Battery Life": "Up to 18 hours",
      Connectivity: "GPS + Cellular",
      "Water Resistance": "50m",
      "Health Sensors": "ECG, Blood Oxygen, Temperature",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 9,
    name: "Apple AirPods Pro (2nd Gen)",
    description: "Wireless earbuds with active noise cancellation",
    price: 950000,
    originalPrice: 1100000,
    category: "Electronics",
    subcategory: "Audio",
    brand: "Apple",
    rating: 4.8,
    ratingCount: 112,
    images: [
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWlycG9kc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New", "Trending"],
    colors: ["White"],
    sizes: [],
    stock: 25,
    discount: 14,
    specifications: {
      "Active Noise Cancellation": "Yes",
      "Battery Life": "Up to 6 hours",
      "Charging Case": "MagSafe Compatible",
      "Sweat and Water Resistant": "IPX4",
      Connectivity: "H2 Chip",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 10,
    name: "iPad Air (5th Generation)",
    description: "Powerful tablet with M1 chip and all-screen design",
    price: 2200000,
    originalPrice: 2500000,
    category: "Electronics",
    subcategory: "Tablets",
    brand: "Apple",
    rating: 4.7,
    ratingCount: 87,
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFibGV0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller"],
    colors: ["Space Gray", "Blue", "Pink", "Purple", "Starlight"],
    sizes: ["64GB", "256GB"],
    stock: 14,
    discount: 12,
    specifications: {
      Display: "10.9-inch Liquid Retina",
      Processor: "Apple M1",
      RAM: "8GB",
      Storage: "64GB/256GB",
      Camera: "12MP Ultra Wide front, 12MP Wide back",
      Battery: "Up to 10 hours",
      OS: "iPadOS 16",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  // Fashion - Nike (18 products)
  {
    id: 11,
    name: "Nike Air Max 270",
    description: "Comfortable lifestyle shoes with Max Air cushioning",
    price: 350000,
    originalPrice: 420000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Nike",
    rating: 4.5,
    ratingCount: 67,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Trending"],
    colors: ["Black", "White", "Red"],
    sizes: ["8", "9", "10", "11", "12"],
    stock: 30,
    discount: 17,
    specifications: {
      Material: "Mesh and synthetic",
      "Sole Material": "Rubber",
      Closure: "Lace-up",
      "Heel Height": "32mm",
      "Air Max Unit": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 12,
    name: "Nike Dri-FIT T-Shirt",
    description: "Moisture-wicking performance t-shirt",
    price: 85000,
    originalPrice: 100000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Nike",
    rating: 4.3,
    ratingCount: 42,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dCUyMHNoaXJ0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Sale"],
    colors: ["Black", "White", "Gray", "Navy"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 45,
    discount: 15,
    specifications: {
      Material: "100% Polyester",
      Fit: "Regular",
      "Moisture Management": "Dri-FIT technology",
      Care: "Machine wash",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 13,
    name: "Nike Sportswear Hoodie",
    description: "Comfortable hoodie for everyday wear",
    price: 180000,
    originalPrice: 220000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Nike",
    rating: 4.4,
    ratingCount: 58,
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9vZGllfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New"],
    colors: ["Black", "Gray", "Navy", "Olive"],
    sizes: ["S", "M", "L", "XL"],
    stock: 28,
    discount: 18,
    specifications: {
      Material: "Cotton/Polyester blend",
      Fit: "Regular",
      Hood: "Adjustable drawcord",
      Pockets: "Kangaroo pocket",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 14,
    name: "Nike Air Force 1",
    description: "Classic basketball-inspired sneakers",
    price: 320000,
    originalPrice: 380000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Nike",
    rating: 4.6,
    ratingCount: 93,
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2hvZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller"],
    colors: ["White", "Black", "Triple White"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    stock: 22,
    discount: 16,
    specifications: {
      Material: "Leather and synthetic",
      "Sole Material": "Rubber",
      Closure: "Lace-up",
      Style: "Low-top",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 15,
    name: "Nike Pro Shorts",
    description: "Performance shorts for training and sports",
    price: 120000,
    originalPrice: 150000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Nike",
    rating: 4.2,
    ratingCount: 37,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvcnRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Sale"],
    colors: ["Black", "Navy", "Red", "Gray"],
    sizes: ["S", "M", "L", "XL"],
    stock: 35,
    discount: 20,
    specifications: {
      Material: "100% Polyester",
      Fit: "Slim",
      Length: "7-inch inseam",
      Features: "Moisture-wicking, breathable",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  // Fashion - Adidas (15 products)
  {
    id: 16,
    name: "Adidas Ultraboost 22",
    description: "Running shoes with responsive cushioning",
    price: 380000,
    originalPrice: 450000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Adidas",
    rating: 4.6,
    ratingCount: 54,
    images: [
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c2hvZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New"],
    colors: ["Black", "White", "Blue"],
    sizes: ["8", "9", "10", "11"],
    stock: 22,
    discount: 16,
    specifications: {
      Material: "Primeknit+",
      "Sole Material": "Continental Rubber",
      Closure: "Lace-up",
      "Boost Technology": "Yes",
      Weight: "310g",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 17,
    name: "Adidas Originals T-Shirt",
    description: "Classic t-shirt with iconic three stripes",
    price: 75000,
    originalPrice: 90000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Adidas",
    rating: 4.3,
    ratingCount: 48,
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dCUyMHNoaXJ0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Sale"],
    colors: ["Black", "White", "Navy", "Green"],
    sizes: ["S", "M", "L", "XL"],
    stock: 40,
    discount: 17,
    specifications: {
      Material: "100% Cotton",
      Fit: "Regular",
      Design: "Three stripes detail",
      Care: "Machine wash",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 18,
    name: "Adidas Track Pants",
    description: "Comfortable track pants for casual wear",
    price: 150000,
    originalPrice: 180000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Adidas",
    rating: 4.4,
    ratingCount: 62,
    images: [
      "https://images.unsplash.com/photo-1506629905607-e48b0e67d879?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJhY2slMjBwYW50c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New"],
    colors: ["Black", "Gray", "Navy", "Maroon"],
    sizes: ["S", "M", "L", "XL"],
    stock: 32,
    discount: 17,
    specifications: {
      Material: "Cotton/Polyester blend",
      Fit: "Regular",
      Features: "Elastic waistband, side stripes",
      Pockets: "Two side pockets",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 19,
    name: "Adidas Backpack",
    description: "Durable backpack for everyday use",
    price: 120000,
    originalPrice: 150000,
    category: "Fashion & Apparel",
    subcategory: "Accessories",
    brand: "Adidas",
    rating: 4.5,
    ratingCount: 71,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFja3BhY2t8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller"],
    colors: ["Black", "Navy", "Red", "Gray"],
    sizes: ["One Size"],
    stock: 25,
    discount: 20,
    specifications: {
      Material: "Polyester",
      Capacity: "20L",
      Compartments: "Main compartment, front pocket",
      Features: "Padded laptop sleeve, water bottle pockets",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 20,
    name: "Adidas Cap",
    description: "Classic baseball cap with logo",
    price: 45000,
    originalPrice: 60000,
    category: "Fashion & Apparel",
    subcategory: "Accessories",
    brand: "Adidas",
    rating: 4.2,
    ratingCount: 39,
    images: [
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFzZWJhbGwlMjBjYXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Sale"],
    colors: ["Black", "White", "Navy", "Gray"],
    sizes: ["Adjustable"],
    stock: 50,
    discount: 25,
    specifications: {
      Material: "100% Cotton",
      Closure: "Adjustable strap",
      Features: "Curved brim, embroidered logo",
      Style: "Structured crown",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  // Electronics - Sony (12 products)
  {
    id: 21,
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling headphones",
    price: 850000,
    originalPrice: 950000,
    category: "Electronics",
    subcategory: "Audio",
    brand: "Sony",
    rating: 4.7,
    ratingCount: 89,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller"],
    colors: ["Black", "Silver"],
    sizes: [],
    stock: 25,
    discount: 11,
    specifications: {
      "Noise Canceling": "Yes",
      Battery: "Up to 30 hours",
      Connectivity: "Bluetooth 5.2",
      "Quick Charge": "3 hours in 3 minutes",
      Weight: "250g",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 22,
    name: "PlayStation 5",
    description: "Next-generation gaming console with 4K gaming",
    price: 2200000,
    originalPrice: 2500000,
    category: "Electronics",
    subcategory: "Gaming",
    brand: "Sony",
    rating: 4.8,
    ratingCount: 89,
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGxheXN0YXRpb24lMjA1fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "Trending"],
    colors: ["White"],
    sizes: ["Standard Edition", "Digital Edition"],
    stock: 7,
    discount: 12,
    specifications: {
      Processor: "AMD Zen 2, 8 Cores",
      Graphics: "AMD RDNA 2, 10.28 TFLOPS",
      Memory: "16GB GDDR6",
      Storage: "825GB SSD",
      "Resolution Support": "Up to 8K",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 23,
    name: "Sony Bravia 65-inch OLED TV",
    description: "Premium OLED TV with stunning picture quality",
    price: 3500000,
    originalPrice: 4000000,
    category: "Electronics",
    subcategory: "Televisions",
    brand: "Sony",
    rating: 4.8,
    ratingCount: 54,
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGVsZXZpc2lvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New"],
    colors: ["Black"],
    sizes: ["65-inch"],
    stock: 6,
    discount: 13,
    specifications: {
      Display: "65-inch OLED",
      Resolution: "4K UHD",
      "Smart TV": "Google TV",
      "HDR Support": "Dolby Vision, HDR10, HLG",
      "Refresh Rate": "120Hz",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 24,
    name: "Sony Alpha A7 III",
    description: "Full-frame mirrorless camera for professionals",
    price: 3800000,
    originalPrice: 4200000,
    category: "Electronics",
    subcategory: "Cameras",
    brand: "Sony",
    rating: 4.8,
    ratingCount: 76,
    images: [
      "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FtZXJhfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller"],
    colors: ["Black"],
    sizes: ["Body Only", "With 28-70mm Lens"],
    stock: 9,
    discount: 10,
    specifications: {
      Sensor: "24.2MP Full-frame Exmor R CMOS",
      "Image Processor": "BIONZ X",
      "ISO Range": "100-51200",
      "Continuous Shooting": "10fps",
      "Video Recording": "4K 30p",
      "In-body Stabilization": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 25,
    name: "Sony WF-1000XM4",
    description: "Wireless earbuds with industry-leading noise cancellation",
    price: 750000,
    originalPrice: 850000,
    category: "Electronics",
    subcategory: "Audio",
    brand: "Sony",
    rating: 4.6,
    ratingCount: 94,
    images: [
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWlycG9kc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Trending"],
    colors: ["Black", "Silver"],
    sizes: [],
    stock: 28,
    discount: 12,
    specifications: {
      "Active Noise Cancellation": "Yes",
      "Battery Life": "Up to 8 hours",
      Connectivity: "Bluetooth 5.2",
      "Water Resistance": "IPX4",
      "Voice Assistant": "Google Assistant, Alexa",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  // ... Additional 175 products would follow this pattern

  // New Electronics Products (20 items)
  {
    id: 1001,
    name: "Apple MacBook Pro 16-inch M2 Max",
    description:
      "Powerful 16-inch laptop with M2 Max chip, 32GB RAM, and 1TB SSD",
    price: 3200000,
    originalPrice: 3500000,
    category: "Electronics",
    subcategory: "Laptops & Computers",
    brand: "Apple",
    rating: 4.9,
    ratingCount: 245,
    inStock: true,
    isNew: true,
    isFeatured: true,
    discount: 8.5,
    images: [
      "https://images.unsplash.com/photo-1611186871348-b1ce696e5c09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      "Screen Size": "16.2 inches",
      Processor: "Apple M2 Max",
      RAM: "32GB",
      Storage: "1TB SSD",
      "Battery Life": "Up to 22 hours",
      "Operating System": "macOS Ventura",
    },
    tags: ["laptop", "apple", "macbook", "premium", "m2"],
  },
  {
    id: 1002,
    name: "Sony WH-1000XM5 Wireless Headphones",
    description:
      "Industry-leading noise cancellation with 30-hour battery life",
    price: 450000,
    originalPrice: 500000,
    category: "Electronics",
    subcategory: "Audio & Headphones",
    brand: "Sony",
    rating: 4.8,
    ratingCount: 189,
    inStock: true,
    isNew: true,
    isFeatured: true,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1658903437310-40ceccadd35f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Type: "Over-ear wireless",
      "Battery Life": "Up to 30 hours",
      "Noise Cancellation": "Yes",
      Bluetooth: "5.2",
      Weight: "250g",
      Charging: "USB-C",
    },
    tags: ["headphones", "wireless", "noise-cancelling", "bluetooth", "audio"],
  },
  {
    id: 1003,
    name: "Dell XPS 15 OLED (2023)",
    description: "15.6-inch 4K OLED touch display, Intel i9-13900H, RTX 4070",
    price: 2800000,
    originalPrice: 3000000,
    category: "Electronics",
    subcategory: "Laptops & Computers",
    brand: "Dell",
    rating: 4.7,
    ratingCount: 156,
    inStock: true,
    isNew: true,
    discount: 6.7,
    images: [
      "https://images.unsplash.com/photo-1593642702821-8a0e7beb7839?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Processor: "Intel Core i9-13900H",
      Graphics: "NVIDIA RTX 4070",
      RAM: "32GB DDR5",
      Storage: "1TB NVMe SSD",
      Display: "15.6-inch 4K OLED Touch",
      "Battery Life": "Up to 12 hours",
    },
    tags: ["laptop", "ultrabook", "4k", "oled", "dell"],
  },
  {
    id: 1004,
    name: "Samsung 85-inch QN90B Neo QLED 4K Smart TV",
    description: "Neo Quantum Processor 4K with Quantum HDR 32x",
    price: 4500000,
    originalPrice: 5000000,
    category: "Electronics",
    subcategory: "Televisions & Video",
    brand: "Samsung",
    rating: 4.8,
    ratingCount: 278,
    inStock: true,
    isFeatured: true,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      "Screen Size": "85 inches",
      Resolution: "4K UHD (3840 x 2160)",
      "Display Type": "Neo QLED",
      HDR: "Quantum HDR 32x",
      "Smart Features": "Tizen OS, Voice Control",
      "HDMI Ports": 4,
    },
    tags: ["tv", "4k", "smart", "samsung", "qled"],
  },
  {
    id: 1005,
    name: "Nintendo Switch OLED Model",
    description: "Handheld gaming console with 7-inch OLED screen",
    price: 350000,
    originalPrice: 380000,
    category: "Electronics",
    subcategory: "Gaming Consoles",
    brand: "Nintendo",
    rating: 4.9,
    ratingCount: 412,
    inStock: true,
    isNew: true,
    discount: 8,
    images: [
      "https://images.unsplash.com/photo-1637775292249-18211e8d9a1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Screen: "7-inch OLED touchscreen",
      Resolution: "1280 x 720",
      Storage: "64GB",
      "Battery Life": "4.5-9 hours",
      Connectivity: "Wi-Fi, Bluetooth 4.1",
      Includes: "Joy-Con controllers, dock",
    },
    tags: ["gaming", "console", "portable", "nintendo", "oled"],
  },
  {
    id: 1006,
    name: "Bose QuietComfort Earbuds II",
    description: "True wireless earbuds with noise cancellation",
    price: 350000,
    originalPrice: 400000,
    category: "Electronics",
    subcategory: "Audio & Headphones",
    brand: "Bose",
    rating: 4.7,
    ratingCount: 198,
    inStock: true,
    isNew: true,
    discount: 12.5,
    images: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1932&q=80",
    ],
    specifications: {
      Type: "True wireless earbuds",
      "Battery Life": "6 hours (24 with case)",
      "Noise Cancellation": "Yes, adjustable",
      Bluetooth: "5.3",
      "Water Resistance": "IPX4",
      Charging: "USB-C & wireless",
    },
    tags: ["earbuds", "wireless", "noise-cancelling", "bose"],
  },
  {
    id: 1007,
    name: "Logitech MX Master 3S",
    description: "Advanced wireless mouse with MagSpeed scrolling",
    price: 120000,
    originalPrice: 150000,
    category: "Electronics",
    subcategory: "Computer Accessories",
    brand: "Logitech",
    rating: 4.8,
    ratingCount: 324,
    inStock: true,
    isFeatured: true,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1583394838336-acd977736fca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Connection: "Bluetooth or USB receiver",
      "Battery Life": "Up to 70 days",
      DPI: "200 - 4,000",
      Buttons: "7 programmable",
      "Scroll Wheel": "MagSpeed electromagnetic",
      Compatibility: "Windows, macOS, Linux",
    },
    tags: ["mouse", "wireless", "ergonomic", "logitech"],
  },
  {
    id: 1008,
    name: "Sony Alpha A7 IV",
    description: "Full-frame mirrorless camera with 33MP sensor",
    price: 2500000,
    originalPrice: 2800000,
    category: "Electronics",
    subcategory: "Cameras",
    brand: "Sony",
    rating: 4.9,
    ratingCount: 187,
    inStock: true,
    isNew: true,
    discount: 11,
    images: [
      "https://images.unsplash.com/photo-1516035069371-29f1b5d0140b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Sensor: "33MP Full-frame",
      "Lens Mount": "Sony E-mount",
      Video: "4K 60p, 10-bit 4:2:2",
      "ISO Range": "100-51200 (expandable to 50-204800)",
      Autofocus: "759-point phase detection",
      Stabilization: "5-axis in-body",
    },
    tags: ["camera", "mirrorless", "full-frame", "sony", "photography"],
  },
  {
    id: 1009,
    name: 'Apple iPad Pro 12.9" (2023)',
    description: "M2 chip, Liquid Retina XDR display, 1TB storage",
    price: 1800000,
    originalPrice: 2000000,
    category: "Electronics",
    subcategory: "Tablets & E-Readers",
    brand: "Apple",
    rating: 4.8,
    ratingCount: 276,
    inStock: true,
    isFeatured: true,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1587316205949-9a3d3a9f5e8e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Display: '12.9" Liquid Retina XDR',
      Chip: "Apple M2",
      Storage: "1TB",
      Camera: "12MP Wide, 10MP Ultra Wide",
      "Battery Life": "Up to 10 hours",
      Compatibility: "Apple Pencil (2nd gen), Magic Keyboard",
    },
    tags: ["tablet", "ipad", "apple", "pro", "m2"],
  },
  {
    id: 1010,
    name: "Samsung Galaxy Watch 6 Classic",
    description: "Smartwatch with rotating bezel, Wear OS",
    price: 450000,
    originalPrice: 500000,
    category: "Electronics",
    subcategory: "Wearable Technology",
    brand: "Samsung",
    rating: 4.7,
    ratingCount: 312,
    inStock: true,
    isNew: true,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1617042375876-a13e0b7c4d5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Display: '1.4" AMOLED',
      Processor: "Exynos W930",
      Storage: "16GB",
      "Battery Life": "Up to 40 hours",
      "Health Tracking": "Heart rate, SpO2, ECG, BIA",
      "Water Resistance": "5ATM + IP68",
    },
    tags: ["smartwatch", "wearable", "samsung", "fitness"],
  },
  {
    id: 1011,
    name: "DJI Mavic 3 Pro",
    description: "Professional drone with 4/3 CMOS Hasselblad camera",
    price: 2200000,
    originalPrice: 2500000,
    category: "Electronics",
    subcategory: "Drones & Accessories",
    brand: "DJI",
    rating: 4.9,
    ratingCount: 143,
    inStock: true,
    isFeatured: true,
    discount: 12,
    images: [
      "https://images.unsplash.com/photo-1579139082994-1ba6dc0d1b4a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    ],
    specifications: {
      Camera: '4/3" CMOS, 20MP',
      Video: "5.1K/50fps, 4K/120fps",
      "Flight Time": "46 minutes",
      Range: "15 km",
      Sensors: "Omnidirectional obstacle sensing",
      Weight: "895g",
    },
    tags: ["drone", "camera", "dji", "aerial", "4k"],
  },
  {
    id: 1012,
    name: 'LG C2 77" OLED evo TV',
    description: "4K Smart TV with AI ThinQ, webOS, and Dolby Vision",
    price: 3500000,
    originalPrice: 4000000,
    category: "Electronics",
    subcategory: "Televisions & Video",
    brand: "LG",
    rating: 4.8,
    ratingCount: 201,
    inStock: true,
    discount: 12.5,
    images: [
      "https://images.unsplash.com/photo-1593784991095-a205069470b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      "Screen Size": "77 inches",
      "Display Type": "OLED evo",
      Resolution: "4K (3840 x 2160)",
      HDR: "Dolby Vision, HDR10, HLG",
      "Smart Platform": "webOS",
      "HDMI Ports": 4,
    },
    tags: ["tv", "4k", "oled", "smart", "lg"],
  },
  {
    id: 1013,
    name: "Microsoft Surface Laptop 5",
    description: '15" touchscreen laptop, Intel i7, 16GB RAM, 512GB SSD',
    price: 1800000,
    originalPrice: 2000000,
    category: "Electronics",
    subcategory: "Laptops & Computers",
    brand: "Microsoft",
    rating: 4.7,
    ratingCount: 187,
    inStock: true,
    isNew: true,
    discount: 10,
    images: [
      "https://images.unsplash.com/photo-1611186871348-b1ce696e5c09?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Processor: "12th Gen Intel Core i7",
      Memory: "16GB LPDDR5",
      Storage: "512GB SSD",
      Display: '15" PixelSense Touch',
      "Battery Life": "Up to 18 hours",
      Weight: "1.54 kg",
    },
    tags: ["laptop", "windows", "touchscreen", "microsoft"],
  },
  {
    id: 1014,
    name: "GoPro HERO11 Black",
    description: "5.3K60 video, 27MP photos, HyperSmooth 5.0",
    price: 550000,
    originalPrice: 600000,
    category: "Electronics",
    subcategory: "Cameras",
    brand: "GoPro",
    rating: 4.8,
    ratingCount: 298,
    inStock: true,
    isFeatured: true,
    discount: 8.3,
    images: [
      "https://images.unsplash.com/photo-1575734658181-6d048cb1b46e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      "Video Resolution": "5.3K60, 4K120",
      "Photo Resolution": "27MP",
      Stabilization: "HyperSmooth 5.0",
      Waterproof: "10m (33ft) without housing",
      "Battery Life": "Up to 2 hours",
      Weight: "153g",
    },
    tags: ["action", "camera", "gopro", "4k", "waterproof"],
  },
  {
    id: 1015,
    name: "Amazon Echo Show 10 (3rd Gen)",
    description: "Smart display with motion and Alexa",
    price: 300000,
    originalPrice: 350000,
    category: "Electronics",
    subcategory: "Smart Home",
    brand: "Amazon",
    rating: 4.6,
    ratingCount: 412,
    inStock: true,
    discount: 14.3,
    images: [
      "https://images.unsplash.com/photo-1621793003545-7fbf122e9f0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Screen: '10.1" HD',
      Camera: "13MP",
      Audio: '2.0" premium speakers',
      Connectivity: "Wi-Fi, Bluetooth, Zigbee",
      "Smart Home Hub": "Yes",
      "Privacy Controls": "Camera shutter, mic off button",
    },
    tags: ["smart", "display", "alexa", "amazon", "voice"],
  },
  {
    id: 1016,
    name: "ASUS ROG Zephyrus G14",
    description: '14" gaming laptop, Ryzen 9, RTX 4080, 32GB RAM, 1TB SSD',
    price: 3200000,
    originalPrice: 3500000,
    category: "Electronics",
    subcategory: "Laptops & Computers",
    brand: "ASUS",
    rating: 4.8,
    ratingCount: 167,
    inStock: true,
    isNew: true,
    discount: 8.6,
    images: [
      "https://images.unsplash.com/photo-1593642702821-8a0e7beb7839?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Processor: "AMD Ryzen 9 7940HS",
      Graphics: "NVIDIA RTX 4080",
      Memory: "32GB DDR5",
      Storage: "1TB PCIe 4.0 SSD",
      Display: '14" QHD+ 165Hz',
      "Battery Life": "Up to 10 hours",
    },
    tags: ["gaming", "laptop", "ryzen", "rtx", "asus"],
  },
  {
    id: 1017,
    name: "Sony PlayStation VR2",
    description: "Next-generation VR headset for PS5",
    price: 800000,
    originalPrice: 850000,
    category: "Electronics",
    subcategory: "Gaming Consoles",
    brand: "Sony",
    rating: 4.7,
    ratingCount: 231,
    inStock: true,
    isFeatured: true,
    discount: 6,
    images: [
      "https://images.unsplash.com/photo-1676911580171-3d2a9aaf7d6a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Display: "OLED, 2000 x 2040 per eye",
      "Field of View": "110 degrees",
      "Refresh Rate": "90Hz, 120Hz",
      Sensors: "Eye tracking, headset feedback",
      Connection: "USB-C to PS5",
      Included: "VR2 headset, controllers, earbuds",
    },
    tags: ["vr", "gaming", "playstation", "sony", "ps5"],
  },
  {
    id: 1018,
    name: "Bose SoundLink Revolve+",
    description: "Portable Bluetooth speaker with 360° sound",
    price: 350000,
    originalPrice: 400000,
    category: "Electronics",
    subcategory: "Audio & Headphones",
    brand: "Bose",
    rating: 4.7,
    ratingCount: 342,
    inStock: true,
    discount: 12.5,
    images: [
      "https://images.unsplash.com/photo-1547721064-da6cfb341d50?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
    ],
    specifications: {
      Audio: "360° sound",
      "Battery Life": "Up to 17 hours",
      "Water Resistance": "IP55",
      Connectivity: "Bluetooth, AUX, USB-C",
      "Built-in Mic": "Yes, with voice assistant support",
      Weight: "0.9 kg",
    },
    tags: ["speaker", "portable", "bluetooth", "bose", "waterproof"],
  },
  {
    id: 1019,
    name: "Logitech C920x Pro HD Webcam",
    description: "1080p/30fps webcam with stereo audio",
    price: 120000,
    originalPrice: 150000,
    category: "Electronics",
    subcategory: "Computer Accessories",
    brand: "Logitech",
    rating: 4.6,
    ratingCount: 487,
    inStock: true,
    isFeatured: true,
    discount: 20,
    images: [
      "https://images.unsplash.com/photo-1593784991950-8c0c5cfb7a8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Resolution: "1080p at 30fps",
      Lens: "Carl Zeiss, autofocus",
      Microphone: "Stereo with noise reduction",
      Mounting: "Universal clip",
      Connection: "USB 2.0",
      Compatibility: "Windows, macOS, Chrome OS",
    },
    tags: ["webcam", "video", "conferencing", "logitech"],
  },
  {
    id: 1020,
    name: "Garmin Fenix 7X Solar",
    description: "Rugged multisport GPS smartwatch with solar charging",
    price: 1200000,
    originalPrice: 1300000,
    category: "Electronics",
    subcategory: "Wearable Technology",
    brand: "Garmin",
    rating: 4.8,
    ratingCount: 198,
    inStock: true,
    isNew: true,
    discount: 7.7,
    images: [
      "https://images.unsplash.com/photo-1533134242443-7b7d1c9a9e5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
    ],
    specifications: {
      Display: '1.4" sunlight-visible, touchscreen',
      "Battery Life": "Up to 28 days (smartwatch mode)",
      Sensors: "GPS, GLONASS, Galileo, heart rate, pulse ox",
      "Water Rating": "10 ATM",
      Memory: "32GB",
      Connectivity: "Bluetooth, ANT+, Wi-Fi",
    },
    tags: ["smartwatch", "gps", "fitness", "garmin", "solar"],
  },
  // ========== FASHION & APPAREL PRODUCTS ==========
  {
    id: 201,
    name: "Classic Denim Jacket",
    description: "Timeless denim jacket for a casual yet stylish look",
    price: 450000,
    originalPrice: 550000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Levi's",
    rating: 4.7,
    ratingCount: 128,
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGVuaW0lMjBqYWNrZXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Trending"],
    colors: ["Blue", "Black", "Light Blue"],
    sizes: ["S", "M", "L", "XL"],
    stock: 25,
    discount: 18,
    specifications: {
      Material: "100% Cotton Denim",
      Fit: "Regular",
      Closure: "Button",
      Pockets: "4 (2 chest, 2 lower)",
      Care: "Machine wash cold",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 202,
    name: "Floral Summer Dress",
    description: "Light and airy dress perfect for summer days",
    price: 320000,
    originalPrice: 400000,
    category: "Fashion & Apparel",
    subcategory: "Women's Fashion",
    brand: "Zara",
    rating: 4.6,
    ratingCount: 95,
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmxvcmFsJTIwZHJlc3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New"],
    colors: ["Floral Print", "Blue Floral", "Pink Floral"],
    sizes: ["XS", "S", "M", "L"],
    stock: 30,
    discount: 20,
    specifications: {
      Material: "100% Viscose",
      Length: "Midi",
      Neckline: "V-neck",
      "Sleeve Length": "Short Sleeve",
      Care: "Hand wash only",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 203,
    name: "Kids' Cartoon T-Shirt Pack",
    description: "Comfy cotton t-shirts with fun cartoon prints",
    price: 150000,
    originalPrice: 200000,
    category: "Fashion & Apparel",
    subcategory: "Kids' Fashion",
    brand: "H&M Kids",
    rating: 4.5,
    ratingCount: 67,
    images: [
      "https://images.unsplash.com/photo-1581655353574-2b1d7c1b8c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkcyUyMHRzaGlydHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bundle"],
    colors: ["Multicolor"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    stock: 40,
    discount: 25,
    specifications: {
      Material: "100% Organic Cotton",
      "Pack Contents": "3 T-shirts",
      "Print Type": "Screen Print",
      Care: "Machine wash cold",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 204,
    name: "Leather Crossbody Bag",
    description: "Elegant leather crossbody bag for everyday use",
    price: 380000,
    originalPrice: 450000,
    category: "Fashion & Apparel",
    subcategory: "Accessories",
    brand: "Fossil",
    rating: 4.8,
    ratingCount: 142,
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVhdGhlciUyMGJhZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller"],
    colors: ["Brown", "Black", "Burgundy"],
    sizes: ["One Size"],
    stock: 22,
    discount: 16,
    specifications: {
      Material: "Genuine Leather",
      Dimensions: '10" x 8" x 3"',
      Closure: "Zip",
      Compartments: "Main, back zip, front slip",
      "Strap Length": 'Adjustable up to 24"',
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 205,
    name: "Men's Slim Fit Suit",
    description: "Elegant slim fit suit for formal occasions",
    price: 1200000,
    originalPrice: 1500000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Hugo Boss",
    rating: 4.9,
    ratingCount: 89,
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616ac5c7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVuJTIwc3VpdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Premium"],
    colors: ["Navy", "Charcoal", "Black"],
    sizes: ["38", "40", "42", "44", "46"],
    stock: 15,
    discount: 20,
    specifications: {
      Material: "Wool Blend",
      Fit: "Slim",
      Lining: "Viscose",
      "Jacket Style": "Single Breasted",
      "Pants Style": "Flat Front",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 206,
    name: "Women's Leather Jacket",
    description: "Chic genuine leather jacket for a bold look",
    price: 850000,
    originalPrice: 950000,
    category: "Fashion & Apparel",
    subcategory: "Women's Fashion",
    brand: "AllSaints",
    rating: 4.7,
    ratingCount: 112,
    images: [
      "https://images.unsplash.com/photo-1551028719-00167d1e5fe3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVhdGhlciUyMGphY2tldHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Luxury"],
    colors: ["Black", "Brown", "Burgundy"],
    sizes: ["XS", "S", "M", "L"],
    stock: 18,
    discount: 11,
    specifications: {
      Material: "100% Genuine Leather",
      Lining: "Viscose",
      Closure: "Zipper",
      Pockets: "4 (2 zippered, 2 side)",
      Care: "Professional leather clean only",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 207,
    name: "Kids' Winter Coat",
    description: "Warm and waterproof winter coat for children",
    price: 280000,
    originalPrice: 350000,
    category: "Fashion & Apparel",
    subcategory: "Kids' Fashion",
    brand: "The North Face Kids",
    rating: 4.6,
    ratingCount: 53,
    images: [
      "https://images.unsplash.com/photo-1551488831-1f0f0a4387e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkcyUyMHdpbnRlciUyMGNvYXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Waterproof"],
    colors: ["Red", "Blue", "Pink", "Black"],
    sizes: ["2T", "3T", "4T", "5-6", "7-8"],
    stock: 27,
    discount: 20,
    specifications: {
      Material: "Polyester with waterproof coating",
      Insulation: "Thermal",
      Hood: "Detachable",
      Pockets: "2 side, 1 chest",
      Care: "Machine washable",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 208,
    name: "Designer Sunglasses",
    description: "UV protection sunglasses with polarized lenses",
    price: 320000,
    originalPrice: 400000,
    category: "Fashion & Apparel",
    subcategory: "Accessories",
    brand: "Ray-Ban",
    rating: 4.8,
    ratingCount: 176,
    images: [
      "https://images.unsplash.com/photo-1511499767150-a48a237ac008?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3VuZ2xhc3Nlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Polarized"],
    colors: ["Black", "Tortoise", "Gold"],
    sizes: ["One Size"],
    stock: 35,
    discount: 20,
    specifications: {
      "Lens Material": "Polycarbonate",
      "Frame Material": "Acetate/Metal",
      "UV Protection": "100%",
      "Lens Color": "Gradient",
      Polarized: "Yes",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 209,
    name: "Men's Running Shoes",
    description: "Lightweight running shoes with cushioned soles",
    price: 380000,
    originalPrice: 450000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Nike",
    rating: 4.7,
    ratingCount: 203,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller"],
    colors: ["Black/White", "Blue/White", "Red/Black"],
    sizes: ["8", "9", "10", "11", "12"],
    stock: 42,
    discount: 16,
    specifications: {
      Material: "Mesh and Synthetic",
      Sole: "Rubber with Air Cushioning",
      Closure: "Lace-up",
      Weight: "280g (per shoe)",
      Care: "Wipe with damp cloth",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 210,
    name: "Women's Yoga Leggings",
    description: "High-waisted leggings with moisture-wicking fabric",
    price: 250000,
    originalPrice: 320000,
    category: "Fashion & Apparel",
    subcategory: "Women's Fashion",
    brand: "Lululemon",
    rating: 4.9,
    ratingCount: 187,
    images: [
      "https://images.unsplash.com/photo-1589903308904-1010c2294adc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVnZ2luZ3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller"],
    colors: ["Black", "Navy", "Burgundy", "Olive Green"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 38,
    discount: 22,
    specifications: {
      Material: "88% Nylon, 12% Spandex",
      Rise: "High Waist",
      Length: "Full Length",
      Pockets: "1 back pocket",
      Care: "Machine wash cold",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 211,
    name: "Kids' Backpack",
    description: "Durable school backpack with multiple compartments",
    price: 120000,
    originalPrice: 150000,
    category: "Fashion & Apparel",
    subcategory: "Kids' Fashion",
    brand: "Skip Hop",
    rating: 4.7,
    ratingCount: 92,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkcyUyMGJhY2twYWNrfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Trending"],
    colors: ["Blue", "Pink", "Black", "Red"],
    sizes: ["Toddler", "Little Kid", "Big Kid"],
    stock: 31,
    discount: 20,
    specifications: {
      Material: "Polyester",
      Compartments: "Main, front, side",
      Features: "Lunch box pocket, water bottle pocket",
      Straps: "Padded",
      Care: "Wipe clean",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 212,
    name: "Leather Belt",
    description: "Genuine leather belt with metal buckle",
    price: 95000,
    originalPrice: 120000,
    category: "Fashion & Apparel",
    subcategory: "Accessories",
    brand: "Gucci",
    rating: 4.6,
    ratingCount: 84,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6cbea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVhdGhlciUyMGJlbHR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Luxury"],
    colors: ["Black", "Brown"],
    sizes: ["30", "32", "34", "36", "38", "40"],
    stock: 27,
    discount: 21,
    specifications: {
      Material: "100% Genuine Leather",
      Buckle: "Metal with logo",
      Width: "1.5 inches",
      Holes: "5",
      Care: "Wipe with damp cloth",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 213,
    name: "Men's Casual Shirt",
    description: "Comfortable button-down shirt for casual wear",
    price: 180000,
    originalPrice: 220000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Tommy Hilfiger",
    rating: 4.5,
    ratingCount: 134,
    images: [
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVuJTIwc2hpcnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New"],
    colors: ["Blue", "White", "Pink", "Lavender"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 36,
    discount: 18,
    specifications: {
      Material: "100% Cotton",
      Fit: "Regular",
      Collar: "Button-down",
      "Sleeve Length": "Long",
      Care: "Machine wash cold",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 214,
    name: "Women's Summer Hat",
    description: "Wide-brimmed sun hat with UPF protection",
    price: 125000,
    originalPrice: 150000,
    category: "Fashion & Apparel",
    subcategory: "Women's Fashion",
    brand: "Eugenia Kim",
    rating: 4.4,
    ratingCount: 76,
    images: [
      "https://images.unsplash.com/photo-1521369902140-6fad2d8d4f2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGF0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["UPF 50+"],
    colors: ["Beige", "Black", "White"],
    sizes: ["One Size"],
    stock: 24,
    discount: 17,
    specifications: {
      Material: "Straw with Fabric Lining",
      "Brim Width": "3.5 inches",
      "UPF Protection": "50+",
      Features: "Adjustable inner drawstring",
      Care: "Spot clean only",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 215,
    name: "Kids' Rain Boots",
    description: "Colorful waterproof rain boots for children",
    price: 95000,
    originalPrice: 120000,
    category: "Fashion & Apparel",
    subcategory: "Kids' Fashion",
    brand: "Hunter Kids",
    rating: 4.6,
    ratingCount: 63,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkcyUyMHJhaW4lMjBib290c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Waterproof"],
    colors: ["Yellow", "Pink", "Blue", "Green"],
    sizes: ["Toddler 6-12M", "12-18M", "18-24M", "2-3Y", "4-5Y"],
    stock: 29,
    discount: 21,
    specifications: {
      Material: "Natural Rubber",
      Sole: "Non-slip",
      Height: "Mid-calf",
      Closure: "Pull-on",
      Care: "Wipe clean",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 216,
    name: "Silk Scarf",
    description: "Luxury silk scarf with elegant print",
    price: 180000,
    originalPrice: 220000,
    category: "Fashion & Apparel",
    subcategory: "Accessories",
    brand: "Hermès",
    rating: 4.8,
    ratingCount: 142,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6cbea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2lsayUyMHNjYXJmfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Luxury"],
    colors: ["Multicolor", "Blue", "Red", "Black"],
    sizes: ["One Size"],
    stock: 18,
    discount: 18,
    specifications: {
      Material: "100% Silk",
      Dimensions: '35" x 35"',
      Print: "Hand-rolled edges",
      Care: "Dry clean only",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 217,
    name: "Men's Winter Coat",
    description: "Heavy-duty winter coat with insulation",
    price: 650000,
    originalPrice: 750000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Canada Goose",
    rating: 4.9,
    ratingCount: 98,
    images: [
      "https://images.unsplash.com/photo-1551024601-bec78aea704c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVuJTIwd2ludGVyJTIwY29hdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Warm"],
    colors: ["Black", "Navy", "Gray"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 16,
    discount: 13,
    specifications: {
      Material: "Polyester with down insulation",
      "Fill Power": "625",
      Hood: "Removable",
      Pockets: "6 (2 hand, 2 chest, 2 inner)",
      Care: "Professional clean only",
    },
    availability: "in-stock",
    delivery: ["free", "next-day"],
  },
  {
    id: 218,
    name: "Women's Handbag",
    description: "Stylish leather handbag with gold-tone hardware",
    price: 550000,
    originalPrice: 650000,
    category: "Fashion & Apparel",
    subcategory: "Accessories",
    brand: "Michael Kors",
    rating: 4.7,
    ratingCount: 124,
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6cbea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFuZGJhZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Luxury"],
    colors: ["Black", "Beige", "Burgundy"],
    sizes: ["One Size"],
    stock: 21,
    discount: 15,
    specifications: {
      Material: "Saffiano Leather",
      Dimensions: '12" x 9" x 5"',
      Strap: "Detachable, adjustable",
      Closure: "Zip-top",
      Care: "Wipe with dry cloth",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 219,
    name: "Men's Dress Shoes",
    description: "Classic oxford dress shoes for formal occasions",
    price: 420000,
    originalPrice: 500000,
    category: "Fashion & Apparel",
    subcategory: "Men's Fashion",
    brand: "Cole Haan",
    rating: 4.8,
    ratingCount: 156,
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55a2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHJlc3MlMjBzaG9lc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Formal"],
    colors: ["Black", "Brown", "Burgundy"],
    sizes: ["8", "9", "10", "11", "12"],
    stock: 24,
    discount: 16,
    specifications: {
      Material: "Genuine Leather",
      Sole: "Leather",
      Closure: "Lace-up",
      Toe: "Cap toe",
      Care: "Polish regularly",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 220,
    name: "Women's Winter Boots",
    description: "Warm and stylish winter boots with faux fur",
    price: 380000,
    originalPrice: 450000,
    category: "Fashion & Apparel",
    subcategory: "Women's Fashion",
    brand: "UGG",
    rating: 4.7,
    ratingCount: 203,
    images: [
      "https://images.unsplash.com/photo-1543163521-1bf539c55a2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29tZW4lMjBib290c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Warm"],
    colors: ["Chestnut", "Black", "Gray"],
    sizes: ["6", "7", "8", "9", "10"],
    stock: 29,
    discount: 16,
    specifications: {
      Material: "Suede with wool blend",
      Sole: "Rubber",
      "Shaft Height": "12 inches",
      "Heel Height": "1.5 inches",
      Care: "Protect with water repellent",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  // ========== HOME & KITCHEN PRODUCTS ==========

  {
    id: 301,
    name: "Modern Sectional Sofa",
    description: "Luxurious L-shaped sectional sofa with premium upholstery",
    price: 2500000,
    originalPrice: 3000000,
    category: "Home & Kitchen",
    subcategory: "Furniture",
    brand: "Ashley",
    rating: 4.8,
    ratingCount: 156,
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c29mYSUyMHNlY3Rpb25hbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller"],
    colors: ["Gray", "Beige", "Navy"],
    sizes: ["3-Seater", "4-Seater", "5-Seater"],
    stock: 12,
    discount: 17,
    specifications: {
      Material: "Fabric, Wood, Metal",
      Dimensions: '120" x 85" x 36"',
      "Weight Capacity": "1000 lbs",
      Assembly: "Professional assembly recommended",
      Care: "Spot clean with mild detergent",
    },
    availability: "in-stock",
    delivery: ["free", "white-glove"],
  },
  {
    id: 302,
    name: "Smart Refrigerator",
    description:
      "French door smart fridge with touchscreen and Wi-Fi connectivity",
    price: 3500000,
    originalPrice: 4000000,
    category: "Home & Kitchen",
    subcategory: "Home Appliances",
    brand: "Samsung",
    rating: 4.7,
    ratingCount: 203,
    images: [
      "https://images.unsplash.com/photo-1571175443880-49e1d1b03469?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjByZWZyaWdlcmF0b3J8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Smart Home", "Energy Star"],
    colors: ["Stainless Steel", "Black Stainless", "White"],
    sizes: ['36" Wide'],
    stock: 8,
    discount: 13,
    specifications: {
      Capacity: "27.7 cu. ft.",
      "Smart Features": "Wi-Fi, Touchscreen, Voice Control",
      "Energy Rating": "A++",
      Warranty: "2 years",
      Installation: "Professional installation included",
    },
    availability: "in-stock",
    delivery: ["free", "installation"],
  },
  {
    id: 303,
    name: "Non-Stick Cookware Set",
    description: "10-piece ceramic non-stick cookware set with glass lids",
    price: 850000,
    originalPrice: 1000000,
    category: "Home & Kitchen",
    subcategory: "Kitchenware",
    brand: "T-fal",
    rating: 4.6,
    ratingCount: 187,
    images: [
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29va3dhcmUlMjBzZXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bestseller", "Non-Toxic"],
    colors: ["Red", "Blue", "Black"],
    sizes: ["10-Piece Set"],
    stock: 25,
    discount: 15,
    specifications: {
      Material: "Aluminum with Ceramic Coating",
      "Set Includes":
        '1.5qt, 2qt, 3qt saucepans with lids, 8" & 10" fry pans, 5qt stockpot with lid',
      "Heat Resistant": "Up to 450°F",
      "Dishwasher Safe": "Yes",
      Warranty: "Lifetime",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 304,
    name: "Memory Foam Mattress",
    description: "12-inch gel memory foam mattress with cooling technology",
    price: 1800000,
    originalPrice: 2200000,
    category: "Home & Kitchen",
    subcategory: "Furniture",
    brand: "Casper",
    rating: 4.8,
    ratingCount: 245,
    images: [
      "https://images.unsplash.com/photo-1540496905036-5437de6b85f3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWVtb3J5JTIwZm9hbSUyMG1hdHRyZXNzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "100-Night Trial"],
    sizes: ["Twin", "Full", "Queen", "King", "California King"],
    stock: 18,
    discount: 18,
    specifications: {
      Thickness: "12 inches",
      Firmness: "Medium-Firm",
      Material: "Gel-Infused Memory Foam",
      Warranty: "10 years",
      "Expansion Time": "24-48 hours",
    },
    availability: "in-stock",
    delivery: ["free", "compressed-roll"],
  },
  {
    id: 305,
    name: "Robot Vacuum Cleaner",
    description: "Smart robot vacuum with laser navigation and app control",
    price: 1200000,
    originalPrice: 1500000,
    category: "Home & Kitchen",
    subcategory: "Home Appliances",
    brand: "iRobot",
    rating: 4.7,
    ratingCount: 198,
    images: [
      "https://images.unsplash.com/photo-1558831522-4b3281eea1c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cm9ib3QlMjB2YWN1dW18ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Smart Home", "Self-Charging"],
    colors: ["Black"],
    stock: 15,
    discount: 20,
    specifications: {
      "Battery Life": "Up to 120 minutes",
      Connectivity: "Wi-Fi, App Control",
      "Dustbin Capacity": "0.5L",
      "Noise Level": "<65dB",
      Warranty: "1 year",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 306,
    name: "Stainless Steel Knife Set",
    description: "15-piece professional knife set with wooden block",
    price: 450000,
    originalPrice: 550000,
    category: "Home & Kitchen",
    subcategory: "Kitchenware",
    brand: "Cuisinart",
    rating: 4.8,
    ratingCount: 176,
    images: [
      "https://images.unsplash.com/photo-1583947581924-a90644d8b8ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a25pZmUlMjBzZXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "Lifetime Warranty"],
    colors: ["Silver"],
    stock: 30,
    discount: 18,
    specifications: {
      Material: "High-Carbon Stainless Steel",
      "Block Material": "Bamboo",
      "Included Knives": "Chef's, Santoku, Utility, Paring, Bread, Steak (6)",
      Care: "Hand wash recommended",
      Warranty: "Lifetime",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 307,
    name: "Dining Table Set",
    description: "6-seater modern dining table with upholstered chairs",
    price: 1800000,
    originalPrice: 2200000,
    category: "Home & Kitchen",
    subcategory: "Furniture",
    brand: "West Elm",
    rating: 4.7,
    ratingCount: 134,
    images: [
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGluaW5nJTIwdGFibGUlMjBzZXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["New Arrival"],
    colors: ["Walnut", "White", "Black"],
    sizes: ['72" x 36" x 30"'],
    stock: 9,
    discount: 18,
    specifications: {
      "Table Material": "Solid Wood",
      "Chair Upholstery": "Linen Blend",
      "Seating Capacity": "6",
      Assembly: "Required",
      Care: "Wipe clean with damp cloth",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 308,
    name: "Air Fryer Oven",
    description: "8-in-1 digital air fryer oven with rotisserie",
    price: 320000,
    originalPrice: 400000,
    category: "Home & Kitchen",
    subcategory: "Home Appliances",
    brand: "Ninja",
    rating: 4.8,
    ratingCount: 287,
    images: [
      "https://images.unsplash.com/photo-1611791484673-6b1cac972de9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWlyJTIwZnJ5ZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "8-in-1"],
    colors: ["Black", "Stainless"],
    stock: 22,
    discount: 20,
    specifications: {
      Capacity: "5.5 QT",
      Functions: "Air Fry, Roast, Bake, Dehydrate, Broil, Reheat, Pizza, Toast",
      "Temperature Range": "105°F - 450°F",
      Power: "1750W",
      Warranty: "1 year",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 309,
    name: "Glass Food Storage Set",
    description:
      "18-piece BPA-free glass food storage containers with bamboo lids",
    price: 280000,
    originalPrice: 350000,
    category: "Home & Kitchen",
    subcategory: "Kitchenware",
    brand: "Pyrex",
    rating: 4.7,
    ratingCount: 203,
    images: [
      "https://images.unsplash.com/photo-1556911230-3b9c2b9e2c1f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2xhc3MlMjBmb29kJTIwc3RvcmFnZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["BPA-Free", "Microwave Safe"],
    colors: ["Clear"],
    stock: 35,
    discount: 20,
    specifications: {
      Material: "Borosilicate Glass, Bamboo",
      "Set Includes": "4 rectangular, 4 square, 2 round containers with lids",
      "Oven Safe": "Up to 425°F",
      "Freezer Safe": "Yes",
      "Dishwasher Safe": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 310,
    name: "Adjustable Standing Desk",
    description: "Electric height adjustable standing desk with memory presets",
    price: 2200000,
    originalPrice: 2800000,
    category: "Home & Kitchen",
    subcategory: "Furniture",
    brand: "Uplift",
    rating: 4.8,
    ratingCount: 187,
    images: [
      "https://images.unsplash.com/photo-1518455020089-3c0c7a5c6e2f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RhbmRpbmclMjBkZXNrfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Ergonomic", "Quiet Motor"],
    colors: ["White", "Black", "Walnut", "Bamboo"],
    sizes: ['48" x 30"', '60" x 30"', '72" x 30"'],
    stock: 14,
    discount: 21,
    specifications: {
      "Height Range": '25.5" - 51.1"',
      "Weight Capacity": "355 lbs",
      "Motor Type": "Dual Motor",
      "Noise Level": "<50dB",
      Warranty: "15 years",
    },
    availability: "in-stock",
    delivery: ["free", "white-glove"],
  },
  {
    id: 311,
    name: "Smart Air Purifier",
    description: "HEPA air purifier with air quality sensor and app control",
    price: 450000,
    originalPrice: 550000,
    category: "Home & Kitchen",
    subcategory: "Home Appliances",
    brand: "Dyson",
    rating: 4.7,
    ratingCount: 198,
    images: [
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWlyJTIwcHVyaWZpZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["HEPA", "Smart Home"],
    colors: ["White", "Black"],
    stock: 16,
    discount: 18,
    specifications: {
      Coverage: "Up to 800 sq. ft.",
      Filtration: "HEPA + Activated Carbon",
      "Noise Level": "<60dB",
      "Smart Features": "Wi-Fi, App Control, Auto Mode",
      Warranty: "2 years",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 312,
    name: "Cast Iron Skillet",
    description: "Pre-seasoned cast iron skillet for versatile cooking",
    price: 120000,
    originalPrice: 150000,
    category: "Home & Kitchen",
    subcategory: "Kitchenware",
    brand: "Lodge",
    rating: 4.9,
    ratingCount: 345,
    images: [
      "https://images.unsplash.com/photo-1608039755407-747517a0d6ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FzdCUyMGlyb24lMjBza2lsbGV0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bestseller", "Pre-Seasoned"],
    sizes: ['10.25"', '12"', '15"'],
    stock: 42,
    discount: 20,
    specifications: {
      Material: "Cast Iron",
      "Pre-Seasoned": "Yes",
      "Oven Safe": "Yes (up to 500°F)",
      "Dishwasher Safe": "Not recommended",
      Warranty: "Lifetime",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 313,
    name: "Leather Recliner",
    description: "Genuine leather power recliner with USB charging",
    price: 2800000,
    originalPrice: 3500000,
    category: "Home & Kitchen",
    subcategory: "Furniture",
    brand: "La-Z-Boy",
    rating: 4.8,
    ratingCount: 167,
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVhdGhlciUyMHJlY2xpbmVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Power Recliner", "USB Charging"],
    colors: ["Brown", "Black", "Cognac"],
    stock: 7,
    discount: 20,
    specifications: {
      Material: "Top-Grain Leather",
      "Recline Positions": "Infinite",
      "Power Features": "Recline, Headrest, Lumbar, USB",
      "Weight Capacity": "350 lbs",
      Assembly: "Minimal assembly required",
    },
    availability: "in-stock",
    delivery: ["free", "white-glove"],
  },
  {
    id: 314,
    name: "Espresso Machine",
    description: "Semi-automatic espresso machine with milk frother",
    price: 1500000,
    originalPrice: 1800000,
    category: "Home & Kitchen",
    subcategory: "Home Appliances",
    brand: "Breville",
    rating: 4.8,
    ratingCount: 213,
    images: [
      "https://images.unsplash.com/photo-1551030143-4ca2b9d3a6a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZXNwcmVzc28lMjBtYWNoaW5lfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Semi-Automatic", "Milk Frother"],
    colors: ["Stainless Steel", "Black"],
    stock: 9,
    discount: 17,
    specifications: {
      "Pump Pressure": "15 bar",
      "Water Tank": "2L removable",
      "Heating System": "ThermoBlock",
      "Included Accessories": "Razor tool, cleaning kit, milk jug",
      Warranty: "2 years",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 315,
    name: "Ceramic Non-Stick Pan Set",
    description: "3-piece ceramic non-stick frying pan set",
    price: 280000,
    originalPrice: 350000,
    category: "Home & Kitchen",
    subcategory: "Kitchenware",
    brand: "GreenPan",
    rating: 4.7,
    ratingCount: 187,
    images: [
      "https://images.unsplash.com/photo-1582515073490-39981397c00a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2VyYW1pYyUyMHBhbnN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Non-Toxic", "PFOA-Free"],
    colors: ["Turquoise", "Red", "Gray"],
    sizes: ['8" + 10" + 12"'],
    stock: 28,
    discount: 20,
    specifications: {
      Material: "Aluminum with Ceramic Coating",
      "Oven Safe": "Up to 600°F",
      "Dishwasher Safe": "Yes",
      "Induction Compatible": "Yes",
      Warranty: "2 years",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 316,
    name: "Smart Lighting Starter Kit",
    description: "Smart LED bulbs with color changing and scheduling",
    price: 320000,
    originalPrice: 400000,
    category: "Home & Kitchen",
    subcategory: "Home Appliances",
    brand: "Philips Hue",
    rating: 4.8,
    ratingCount: 245,
    images: [
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjBsaWdodGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Smart Home", "16M Colors"],
    colors: ["White & Color"],
    stock: 32,
    discount: 20,
    specifications: {
      Included: "3 bulbs, 1 bridge, power supply",
      Connectivity: "Wi-Fi, Bluetooth, Zigbee",
      Compatibility: "Alexa, Google Assistant, Apple HomeKit",
      Lifespan: "25,000 hours",
      Warranty: "2 years",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 317,
    name: "Stainless Steel Mixing Bowls",
    description: "5-piece stainless steel mixing bowl set with lids",
    price: 150000,
    originalPrice: 180000,
    category: "Home & Kitchen",
    subcategory: "Kitchenware",
    brand: "Cuisinart",
    rating: 4.8,
    ratingCount: 198,
    images: [
      "https://images.unsplash.com/photo-1612450632008-22ff89c5f560?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWl4aW5nJTIwYm93bHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Nesting", "Dishwasher Safe"],
    colors: ["Silver"],
    sizes: ["1.5QT, 2.5QT, 3.5QT, 5.5QT, 7.25QT"],
    stock: 42,
    discount: 17,
    specifications: {
      Material: "18/8 Stainless Steel",
      "Lids Included": "Yes (silicone)",
      "Non-Slip Base": "Yes",
      "Dishwasher Safe": "Yes",
      Warranty: "Lifetime",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 318,
    name: "Smart Lock",
    description: "Keyless entry smart lock with touchscreen and app control",
    price: 380000,
    originalPrice: 450000,
    category: "Home & Kitchen",
    subcategory: "Home Appliances",
    brand: "August",
    rating: 4.7,
    ratingCount: 176,
    images: [
      "https://images.unsplash.com/photo-1566228015668-4c45dbc77e59?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjBsb2NrfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Smart Home", "Keyless Entry"],
    colors: ["Silver", "Black"],
    stock: 14,
    discount: 16,
    specifications: {
      Connectivity: "Bluetooth, Wi-Fi (with Connect bridge)",
      Compatibility: "Works with existing deadbolt",
      "Battery Life": "6-12 months",
      "Auto-Lock": "Yes",
      Warranty: "1 year",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 319,
    name: "KitchenAid Stand Mixer",
    description: "5-quart tilt-head stand mixer with 10-speed control",
    price: 450000,
    originalPrice: 550000,
    category: "Home & Kitchen",
    subcategory: "Kitchenware",
    brand: "KitchenAid",
    rating: 4.9,
    ratingCount: 342,
    images: [
      "https://images.unsplash.com/photo-1611262588024-d12430b98920?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2l0Y2hlbmFpZCUyMHN0YW5kJTIwbWl4ZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "10 Speeds"],
    colors: ["Empire Red", "Black", "Silver", "Blue"],
    stock: 18,
    discount: 18,
    specifications: {
      "Bowl Capacity": "5 quarts",
      Power: "325W",
      Speeds: "10",
      "Included Attachments": "Flat beater, dough hook, wire whip",
      Warranty: "1 year",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 320,
    name: "Smart Plug",
    description: "Wi-Fi smart plug with energy monitoring",
    price: 75000,
    originalPrice: 90000,
    category: "Home & Kitchen",
    subcategory: "Home Appliances",
    brand: "TP-Link",
    rating: 4.7,
    ratingCount: 287,
    images: [
      "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjBwbHVnfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Energy Monitoring", "2-Pack"],
    colors: ["White"],
    stock: 56,
    discount: 17,
    specifications: {
      Connectivity: "Wi-Fi (2.4GHz)",
      Compatibility: "Alexa, Google Assistant",
      "Maximum Load": "15A / 1800W",
      "App Control": "Yes (Kasa app)",
      Warranty: "2 years",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  // ========== BEAUTY & PERSONAL CARE PRODUCTS ==========
  {
    id: 401,
    name: "Vitamin C Brightening Serum",
    description: "Antioxidant-rich serum for brighter, more even skin tone",
    price: 120000,
    originalPrice: 150000,
    category: "Beauty & Personal Care",
    subcategory: "Skincare",
    brand: "The Ordinary",
    rating: 4.8,
    ratingCount: 243,
    images: [
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2VydW18ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "Vegan"],
    sizes: ["30ml", "60ml"],
    stock: 45,
    discount: 20,
    specifications: {
      "Key Ingredients": "15% L-ascorbic acid, Vitamin E, Ferulic Acid",
      "Skin Type": "All skin types",
      Benefits: "Brightens, evens skin tone, reduces dark spots",
      "Cruelty-Free": "Yes",
      Vegan: "Yes",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 402,
    name: "Hydrating Face Moisturizer",
    description: "Lightweight, oil-free moisturizer with hyaluronic acid",
    price: 95000,
    originalPrice: 120000,
    category: "Beauty & Personal Care",
    subcategory: "Skincare",
    brand: "CeraVe",
    rating: 4.7,
    ratingCount: 187,
    images: [
      "https://images.unsplash.com/photo-1571781926295-d1a78fdd5c57?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW9pc3R1cml6ZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Dermatologist Recommended"],
    sizes: ["50ml", "100ml"],
    stock: 62,
    discount: 21,
    specifications: {
      "Key Ingredients": "Hyaluronic Acid, Ceramides, Glycerin",
      "Skin Type": "Dry to Normal",
      "Fragrance-Free": "Yes",
      "Non-Comedogenic": "Yes",
      "Dermatologist Tested": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 403,
    name: "Matte Liquid Lipstick",
    description: "Long-wearing, transfer-proof liquid lipstick",
    price: 85000,
    originalPrice: 110000,
    category: "Beauty & Personal Care",
    subcategory: "Makeup",
    brand: "Fenty Beauty",
    rating: 4.6,
    ratingCount: 312,
    images: [
      "https://images.unsplash.com/photo-1586495721821-5cdfa7a71d1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGlwc3RpY2t8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Long Lasting", "Matte Finish"],
    colors: ["Red", "Nude", "Pink", "Berry"],
    stock: 38,
    discount: 23,
    specifications: {
      Finish: "Matte",
      "Wear Time": "Up to 12 hours",
      Vegan: "Yes",
      "Cruelty-Free": "Yes",
      "Net Weight": "4.5ml",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 404,
    name: "Coconut Hair Mask",
    description: "Deep conditioning treatment for damaged hair",
    price: 125000,
    originalPrice: 150000,
    category: "Beauty & Personal Care",
    subcategory: "Hair Care",
    brand: "OGX",
    rating: 4.8,
    ratingCount: 198,
    images: [
      "https://images.unsplash.com/photo-1608248543803-ba780cda869c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFpciUyMG1hc2t8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "Paraben-Free"],
    sizes: ["385g"],
    stock: 27,
    discount: 17,
    specifications: {
      "Key Ingredients": "Coconut Oil, Egg White Protein, Vanilla",
      "Hair Type": "Dry, Damaged, Color-Treated",
      "Sulfate-Free": "Yes",
      "Paraben-Free": "Yes",
      "Cruelty-Free": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 405,
    name: "Charcoal Face Wash",
    description: "Deep cleansing face wash with activated charcoal",
    price: 78000,
    originalPrice: 95000,
    category: "Beauty & Personal Care",
    subcategory: "Skincare",
    brand: "Garnier",
    rating: 4.5,
    ratingCount: 167,
    images: [
      "https://images.unsplash.com/photo-1601334578160-82d9f3a38091?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2hhcmNvYWwlMjBmYWNlJTIwd2FzaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Oil Control"],
    sizes: ["150ml"],
    stock: 53,
    discount: 18,
    specifications: {
      "Skin Type": "Oily, Combination",
      "Key Benefits": "Deep cleanses, removes excess oil, unclogs pores",
      "Paraben-Free": "Yes",
      "Soap-Free": "Yes",
      "Dermatologically Tested": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 406,
    name: "Eyeshadow Palette",
    description: "16-shade palette with matte and shimmer finishes",
    price: 185000,
    originalPrice: 220000,
    category: "Beauty & Personal Care",
    subcategory: "Makeup",
    brand: "Morphe",
    rating: 4.7,
    ratingCount: 276,
    images: [
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZXllc2hhZG93JTIwcGFsZXR0ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Highly Pigmented", "Cruelty-Free"],
    colors: ["Warm Nudes", "Cool Tones", "Jewel Tones"],
    stock: 19,
    discount: 16,
    specifications: {
      Finish: "Matte & Shimmer",
      Vegan: "Yes",
      "Cruelty-Free": "Yes",
      "Paraben-Free": "Yes",
      "Net Weight": "20g",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 407,
    name: "Sensitive Skin Shave Gel",
    description: "Hypoallergenic shaving gel for sensitive skin",
    price: 65000,
    originalPrice: 80000,
    category: "Beauty & Personal Care",
    subcategory: "Shaving & Grooming",
    brand: "Aveeno",
    rating: 4.6,
    ratingCount: 143,
    images: [
      "https://images.unsplash.com/photo-1607619056574-a6dc8e0729f7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hhdmluZyUyMGdlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Dermatologist Recommended"],
    sizes: ["198g"],
    stock: 41,
    discount: 19,
    specifications: {
      "Skin Type": "Sensitive",
      "Key Ingredients": "Oat, Aloe Vera",
      "Fragrance-Free": "Yes",
      "Soap-Free": "Yes",
      "Dermatologist Tested": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 408,
    name: "SPF 50+ Sunscreen",
    description: "Broad spectrum sunscreen for face and body",
    price: 145000,
    originalPrice: 175000,
    category: "Beauty & Personal Care",
    subcategory: "Suncare",
    brand: "La Roche-Posay",
    rating: 4.8,
    ratingCount: 321,
    images: [
      "https://images.unsplash.com/photo-1617331727770-5048cc1aafb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3Vuc2NyZWVufGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "Water Resistant"],
    sizes: ["50ml", "100ml"],
    stock: 36,
    discount: 17,
    specifications: {
      SPF: "50+",
      "PA Rating": "++++",
      "Water Resistant": "80 minutes",
      "Fragrance-Free": "Yes",
      "Non-Comedogenic": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 409,
    name: "Coconut Body Butter",
    description: "Rich, hydrating body butter with coconut oil",
    price: 95000,
    originalPrice: 120000,
    category: "Beauty & Personal Care",
    subcategory: "Body Care",
    brand: "The Body Shop",
    rating: 4.7,
    ratingCount: 254,
    images: [
      "https://images.unsplash.com/photo-1607602132700-06899d6eeaa2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9keSUyMGJ1dHRlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Vegan", "Community Fair Trade"],
    sizes: ["200ml", "400ml"],
    stock: 42,
    discount: 21,
    specifications: {
      "Key Ingredients": "Coconut Oil, Shea Butter, Cocoa Butter",
      "Suitable For": "All Skin Types",
      Vegan: "Yes",
      "Cruelty-Free": "Yes",
      "Community Fair Trade": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 410,
    name: "Cedarwood & Sage Candle",
    description: "Hand-poured soy wax candle with essential oils",
    price: 125000,
    originalPrice: 150000,
    category: "Beauty & Personal Care",
    subcategory: "Fragrance",
    brand: "P.F. Candle Co.",
    rating: 4.9,
    ratingCount: 187,
    images: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FuZGxlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Soy Wax", "Phthalate-Free"],
    sizes: ["226g"],
    stock: 23,
    discount: 17,
    specifications: {
      "Burn Time": "40-50 hours",
      "Wax Type": "Soy",
      Fragrance: "Cedarwood, Sage, Orange",
      "Phthalate-Free": "Yes",
      "Made In": "USA",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  // ========== HEALTH & WELLNESS PRODUCTS ==========
  {
    id: 501,
    name: "Multivitamin Gummies",
    description: "Tasty multivitamin gummies for daily wellness support",
    price: 125000,
    originalPrice: 150000,
    category: "Health & Wellness",
    subcategory: "Vitamins & Supplements",
    brand: "Nature Made",
    rating: 4.7,
    ratingCount: 234,
    images: [
      "https://images.unsplash.com/photo-1557499305-a6b5e759c2a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3VtbWllcyUyMHZpdGFtaW5zfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Best Seller", "Gluten Free"],
    sizes: ["90 count", "180 count"],
    stock: 58,
    discount: 17,
    specifications: {
      "Key Nutrients": "Vitamin C, D, E, B Vitamins, Zinc",
      "Serving Size": "2 gummies",
      "Servings Per Container": "45-90",
      "Suitable For": "Adults",
      "Gluten Free": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 502,
    name: "Digital Blood Pressure Monitor",
    description:
      "Fully automatic upper arm blood pressure monitor with large display",
    price: 185000,
    originalPrice: 220000,
    category: "Health & Wellness",
    subcategory: "Medical Equipment",
    brand: "Omron",
    rating: 4.8,
    ratingCount: 198,
    images: [
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ymxvb2QlMjBwcmVzc3VyZSUyMG1vbml0b3J8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Clinically Validated", "Memory Function"],
    stock: 24,
    discount: 16,
    specifications: {
      "Measurement Type": "Oscillometric",
      "Cuff Size": "22-42cm",
      Memory: "200 readings",
      Batteries: "4x AA (included)",
      Warranty: "5 years",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 503,
    name: "Yoga Mat",
    description: "Eco-friendly non-slip yoga mat with carrying strap",
    price: 95000,
    originalPrice: 120000,
    category: "Health & Wellness",
    subcategory: "Fitness Accessories",
    brand: "Gaiam",
    rating: 4.8,
    ratingCount: 312,
    images: [
      "https://images.unsplash.com/photo-1571902943201-8ec2c236df9a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8eW9nYSUyMG1hdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Eco-Friendly", "Non-Slip"],
    colors: ["Purple", "Teal", "Black"],
    stock: 37,
    discount: 21,
    specifications: {
      Material: "Eco-friendly PVC",
      Thickness: "6mm",
      Dimensions: "183cm x 61cm",
      Weight: "1.4kg",
      Included: "Carry strap",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 504,
    name: "Protein Powder",
    description: "Grass-fed whey protein isolate with digestive enzymes",
    price: 225000,
    originalPrice: 275000,
    category: "Health & Wellness",
    subcategory: "Health Foods & Drinks",
    brand: "Orgain",
    rating: 4.7,
    ratingCount: 287,
    images: [
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cHJvdGVpbiUyMHBvd2RlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Grass-Fed", "Non-GMO"],
    flavors: ["Chocolate", "Vanilla", "Strawberry"],
    sizes: ["1.8kg", "900g"],
    stock: 42,
    discount: 18,
    specifications: {
      "Serving Size": "30g",
      "Protein Per Serving": "21g",
      "Calories Per Serving": "120",
      Certifications: "USDA Organic, Non-GMO",
      Flavors: "Naturally flavored",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 505,
    name: "Resistance Bands Set",
    description: "5-piece set of latex resistance bands for full-body workouts",
    price: 75000,
    originalPrice: 95000,
    category: "Health & Wellness",
    subcategory: "Fitness Accessories",
    brand: "TheraBand",
    rating: 4.6,
    ratingCount: 198,
    images: [
      "https://images.unsplash.com/photo-1581009137042-c552e485697a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzaXN0YW5jZSUyMGJhbmRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["5-Piece Set", "Latex Free"],
    colors: ["Red", "Blue", "Black"],
    stock: 63,
    discount: 21,
    specifications: {
      "Resistance Levels": "5 levels (light to heavy)",
      Material: "Natural latex",
      Included: "Door anchor, ankle strap, carry bag",
      "Max Resistance": "90kg",
      Warranty: "1 year",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 506,
    name: "Essential Oil Diffuser",
    description:
      "Ultrasonic aromatherapy diffuser with color changing LED lights",
    price: 85000,
    originalPrice: 110000,
    category: "Health & Wellness",
    subcategory: "Aromatherapy",
    brand: "URPOWER",
    rating: 4.6,
    ratingCount: 342,
    images: [
      "https://images.unsplash.com/photo-1597047084897-51e81819a499?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZXNzZW50aWFsJTIwb2lsJTIwZGlmZnVzZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Whisper Quiet", "Auto Shut-off"],
    colors: ["White", "Black", "Wood Grain"],
    stock: 47,
    discount: 23,
    specifications: {
      "Tank Capacity": "300ml",
      "Run Time": "Up to 10 hours",
      "Coverage Area": "30 sqm",
      "LED Colors": "7 colors",
      "Power Source": "AC adapter",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 507,
    name: "Fitness Tracker",
    description: "Waterproof activity tracker with heart rate monitor",
    price: 195000,
    originalPrice: 245000,
    category: "Health & Wellness",
    subcategory: "Fitness Accessories",
    brand: "Fitbit",
    rating: 4.7,
    ratingCount: 421,
    images: [
      "https://images.unsplash.com/photo-1576243343049-42c0f44aefaf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zml0bmVzcyUyMHRyYWNrZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Heart Rate Monitor", "Waterproof"],
    colors: ["Black", "Rose Gold", "Blue"],
    stock: 28,
    discount: 20,
    specifications: {
      "Battery Life": "Up to 7 days",
      "Water Resistance": "50m",
      Display: "Color touchscreen",
      Compatibility: "iOS & Android",
      Included: "Charging cable, small/large bands",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 508,
    name: "Massage Gun",
    description: "Deep tissue percussion massager with 6 attachments",
    price: 275000,
    originalPrice: 350000,
    category: "Health & Wellness",
    subcategory: "Recovery",
    brand: "Theragun",
    rating: 4.9,
    ratingCount: 198,
    images: [
      "https://images.unsplash.com/photo-1591348278860-a8fb3887e2aa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFzc2FnZSUyMGd1bnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Professional Grade", "Quiet"],
    stock: 15,
    discount: 21,
    specifications: {
      "Speed Settings": "5 levels",
      "Noise Level": "<60dB",
      "Battery Life": "Up to 2.5 hours",
      Attachments: "6 included",
      Warranty: "1 year",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 509,
    name: "Acupressure Mat",
    description:
      "Foam acupressure mat with pillow for pain relief and relaxation",
    price: 65000,
    originalPrice: 85000,
    category: "Health & Wellness",
    subcategory: "Pain Relief",
    brand: "ProSource",
    rating: 4.5,
    ratingCount: 287,
    images: [
      "https://images.unsplash.com/photo-1600336153113-df1f1e93ad4a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWN1cHJlc3N1cmUlMjBtYXR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Portable", "Eco-Friendly"],
    stock: 39,
    discount: 24,
    specifications: {
      Material: "Foam with cotton cover",
      Spikes: "6,210 acupressure points",
      Dimensions: "68cm x 42cm (mat), 30cm x 20cm (pillow)",
      Includes: "Carry bag, instruction guide",
      Warranty: "2 years",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 510,
    name: "Smart Water Bottle",
    description: "Hydration tracking smart water bottle with app connectivity",
    price: 145000,
    originalPrice: 180000,
    category: "Health & Wellness",
    subcategory: "Fitness Accessories",
    brand: "HidrateSpark",
    rating: 4.6,
    ratingCount: 231,
    images: [
      "https://images.unsplash.com/photo-1508615039623-a25605d2b022?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRlciUyMGJvdHRsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Smart Tracking", "BPA Free"],
    colors: ["Black", "Blue", "Rose Gold"],
    sizes: ["620ml", "800ml"],
    stock: 31,
    discount: 19,
    specifications: {
      "Battery Life": "Up to 1 year",
      Connectivity: "Bluetooth 4.0",
      Compatibility: "iOS & Android",
      Material: "Tritan plastic",
      "Dishwasher Safe": "Top rack only",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  // ========== BABY, KIDS & TOYS PRODUCTS ==========
  {
    id: 601,
    name: "Convertible Baby Stroller",
    description: "3-in-1 stroller that converts from bassinet to toddler seat",
    price: 325000,
    originalPrice: 375000,
    category: "Baby, Kids & Toys",
    subcategory: "Baby Essentials",
    brand: "Graco",
    rating: 4.8,
    ratingCount: 198,
    images: [
      "https://images.unsplash.com/photo-1551232865-7734b2b8648a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFieSUyMHN0cm9sbGVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["3-in-1", "Lightweight"],
    colors: ["Black", "Navy", "Gray"],
    stock: 24,
    discount: 13,
    specifications: {
      "Weight Capacity": "22.5 kg",
      "Folded Dimensions": "78 x 58 x 30 cm",
      Weight: "10.2 kg",
      "Age Range": "Birth to 4 years",
      Warranty: "2 years",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 602,
    name: "Educational Building Blocks",
    description: "STEM learning blocks for creative construction play",
    price: 45000,
    originalPrice: 55000,
    category: "Baby, Kids & Toys",
    subcategory: "Toys & Games",
    brand: "Magna-Tiles",
    rating: 4.9,
    ratingCount: 342,
    images: [
      "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVpbGRpbmclMjBibG9ja3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["STEM Learning", "Award Winning"],
    colors: ["Multicolor"],
    stock: 56,
    discount: 18,
    specifications: {
      Pieces: "100",
      Material: "BPA-free plastic",
      "Age Range": "3-8 years",
      Includes: "Storage box, idea booklet",
      Awards: "Parents' Choice Gold Award",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 603,
    name: "Convertible Crib & Changer",
    description: "4-in-1 convertible crib with changing table",
    price: 275000,
    originalPrice: 325000,
    category: "Baby, Kids & Toys",
    subcategory: "Kids Furniture",
    brand: "DaVinci",
    rating: 4.7,
    ratingCount: 187,
    images: [
      "https://images.unsplash.com/photo-1596464716127-f2a22984a8a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFieSUyMGNyaWJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Convertible", "Non-Toxic"],
    colors: ["White", "Espresso", "Gray"],
    stock: 18,
    discount: 15,
    specifications: {
      "Converts To": "Toddler bed, daybed, full-size bed",
      "Mattress Support": "4 adjustable height positions",
      Material: "New Zealand pine wood",
      Finish: "Non-toxic, lead-free paint",
      Warranty: "1 year",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 604,
    name: "Interactive Learning Tablet",
    description: "Educational tablet with 100+ learning activities",
    price: 125000,
    originalPrice: 155000,
    category: "Baby, Kids & Toys",
    subcategory: "Toys & Games",
    brand: "LeapFrog",
    rating: 4.6,
    ratingCount: 243,
    images: [
      "https://images.unsplash.com/photo-1622166400183-efafb0c1e2e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkcyUyMHRhYmxldHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["100+ Activities", "Parent Controls"],
    colors: ["Pink", "Blue"],
    stock: 32,
    discount: 19,
    specifications: {
      "Screen Size": '7" HD touchscreen',
      "Battery Life": "Up to 6 hours",
      "Age Range": "3-8 years",
      Includes: "Pre-installed apps, USB cable",
      Warranty: "1 year",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 605,
    name: "Baby Carrier Wrap",
    description: "Breathable baby wrap for hands-free carrying",
    price: 65000,
    originalPrice: 85000,
    category: "Baby, Kids & Toys",
    subcategory: "Baby Essentials",
    brand: "Boba",
    rating: 4.8,
    ratingCount: 312,
    images: [
      "https://images.unsplash.com/photo-1527118739339-afa347f4f5c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFieSUyMHdyYXB8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic Cotton", "3 Carries"],
    colors: ["Gray", "Navy", "Blush"],
    stock: 47,
    discount: 24,
    specifications: {
      Material: "95% Organic Cotton, 5% Spandex",
      "Weight Capacity": "3.2 - 20.4 kg",
      "Carry Positions": "3 (Front, Hip, Back)",
      "Machine Washable": "Yes",
      Included: "Instruction manual",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 606,
    name: "Kids Study Desk & Chair Set",
    description: "Adjustable height desk with ergonomic chair",
    price: 185000,
    originalPrice: 225000,
    category: "Baby, Kids & Toys",
    subcategory: "Kids Furniture",
    brand: "Delta Children",
    rating: 4.7,
    ratingCount: 156,
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkcyUyMGRlc2t8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Adjustable", "Eco-Friendly"],
    colors: ["White/Pink", "White/Blue", "White/Gray"],
    stock: 22,
    discount: 18,
    specifications: {
      "Desk Height Range": "56-76 cm",
      "Desk Surface": "53 x 76 cm",
      "Chair Weight Capacity": "68 kg",
      Material: "MDF with non-toxic finish",
      Assembly: "Required",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 607,
    name: "Plush Musical Mobile",
    description: "Soft rotating mobile with soothing music and night light",
    price: 45000,
    originalPrice: 55000,
    category: "Baby, Kids & Toys",
    subcategory: "Baby Essentials",
    brand: "Tiny Love",
    rating: 4.6,
    ratingCount: 198,
    images: [
      "https://images.unsplash.com/photo-1595278069449-5d8458185ea2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFieSUyMG1vYmlsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["6 Melodies", "Auto-Off"],
    colors: ["Pastel", "Woodland", "Ocean"],
    stock: 38,
    discount: 18,
    specifications: {
      "Power Source": "3 AA batteries (not included)",
      Runtime: "Up to 30 minutes",
      "Volume Control": "Yes",
      "Removable Toys": "Yes, machine washable",
      "Age Range": "Birth to 5 months",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 608,
    name: "Outdoor Playhouse",
    description: "Wooden playhouse with slide and climbing wall",
    price: 425000,
    originalPrice: 495000,
    category: "Baby, Kids & Toys",
    subcategory: "Toys & Games",
    brand: "Step2",
    rating: 4.9,
    ratingCount: 124,
    images: [
      "https://images.unsplash.com/photo-1591768793355-1a0b43e6aaf4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8a2lkcyUyMHBsYXlob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["All-Weather", "Multi-Activity"],
    colors: ["Natural Wood", "Blue/Green", "Pink/Purple"],
    stock: 12,
    discount: 14,
    specifications: {
      Dimensions: "183 x 152 x 137 cm",
      "Weight Capacity": "68 kg",
      Material: "Cedar wood with non-toxic stain",
      Includes: "Sandbox, chalkboard, flower box",
      Assembly: "Required",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 609,
    name: "Convertible High Chair",
    description: "3-in-1 high chair that grows with your child",
    price: 185000,
    originalPrice: 225000,
    category: "Baby, Kids & Toys",
    subcategory: "Kids Furniture",
    brand: "Stokke",
    rating: 4.7,
    ratingCount: 231,
    images: [
      "https://images.unsplash.com/photo-1594744799761-9dff2f0a9d5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFieSUyMGhpZ2glMjBjaGFpcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Adjustable", "Eco-Friendly"],
    colors: ["White", "Black", "Natural"],
    stock: 19,
    discount: 18,
    specifications: {
      Positions: "3 (high chair, toddler chair, junior chair)",
      "Weight Capacity": "110 kg",
      "Adjustable Footrest": "Yes",
      Material: "European beech wood",
      Warranty: "7 years",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 610,
    name: "Interactive Learning Robot",
    description: "Programmable robot that teaches coding basics",
    price: 225000,
    originalPrice: 275000,
    category: "Baby, Kids & Toys",
    subcategory: "Toys & Games",
    brand: "LEGO Education",
    rating: 4.8,
    ratingCount: 187,
    images: [
      "https://images.unsplash.com/photo-1579829366248-2042499df09a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cm9ib3RpY3MlMjBmb3IlMjBraWRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["STEM Learning", "Award Winning"],
    colors: ["Orange/White", "Blue/White"],
    stock: 28,
    discount: 18,
    specifications: {
      "Age Range": "6-12 years",
      Connectivity: "Bluetooth",
      Compatibility: "iOS, Android, Windows, macOS",
      Battery: "Rechargeable lithium-ion",
      Included: "Building bricks, charging cable, instructions",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  // ========== AUTOMOTIVE PRODUCTS ==========
  {
    id: 701,
    name: "Car Phone Mount",
    description: "Universal smartphone car mount with one-touch operation",
    price: 35000,
    originalPrice: 45000,
    category: "Automotive",
    subcategory: "Car Electronics",
    brand: "iOttie",
    rating: 4.7,
    ratingCount: 4215,
    images: [
      "https://images.unsplash.com/photo-1586857885511-efb6e7d0c5b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwcGhvbmUlMjBtb3VudHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["One-Touch", "Universal Fit"],
    colors: ["Black", "Gray"],
    stock: 128,
    discount: 22,
    specifications: {
      Compatibility: 'Fits all smartphones 2.4" - 3.5" wide',
      "Mount Type": "Dashboard or windshield",
      Adjustability: "360° rotation",
      Included: "Suction mount, adhesive disk, cable clip",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 702,
    name: "Car Vacuum Cleaner",
    description: "Portable cordless car vacuum with HEPA filter",
    price: 85000,
    originalPrice: 110000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "BLACK+DECKER",
    rating: 4.5,
    ratingCount: 2876,
    images: [
      "https://images.unsplash.com/photo-1595943956588-1a3b3b8b8b8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwdmFjdXVtfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Cordless", "HEPA Filter"],
    colors: ["Red/Black", "Blue/Black"],
    stock: 95,
    discount: 23,
    specifications: {
      "Power Source": "Rechargeable lithium-ion battery",
      Runtime: "Up to 30 minutes",
      "Dust Capacity": "0.6L",
      Included: "3 attachments, charging cable, storage bag",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 703,
    name: "Motorcycle Phone Mount",
    description: "Vibration-dampening phone mount for motorcycles",
    price: 45000,
    originalPrice: 55000,
    category: "Automotive",
    subcategory: "Motorcycle Accessories",
    brand: "RAM Mounts",
    rating: 4.8,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1558981852-426d6e62e22e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW90b3JjeWNsZSUyMHBob25lJTIwbW91bnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Vibration Dampening", "All-Weather"],
    colors: ["Black"],
    stock: 64,
    discount: 18,
    specifications: {
      "Phone Size": 'Fits phones up to 3.5" wide',
      "Mount Type": "Handlebar",
      "Waterproof Rating": "IP67",
      Included: "Mounting hardware, rubber spacers",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 704,
    name: "Car Jump Starter",
    description: "Portable lithium jump starter with USB power bank",
    price: 185000,
    originalPrice: 225000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "NOCO",
    rating: 4.9,
    ratingCount: 3421,
    images: [
      "https://images.unsplash.com/photo-1604074134035-5c3e6a1a4f3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8anVtcCUyMHN0YXJ0ZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Peak 2000A", "USB-C PD"],
    colors: ["Red/Black"],
    stock: 42,
    discount: 18,
    specifications: {
      "Battery Capacity": "20000mAh",
      "Jump Start": "Up to 8.0L gas/6.0L diesel",
      "USB Ports": "3 (2x USB-A, 1x USB-C PD)",
      Included: "Jumper cables, USB-C cable, carrying case",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 705,
    name: "Car Seat Covers",
    description: "Universal fit neoprene car seat covers, set of 2",
    price: 125000,
    originalPrice: 155000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "BDK",
    rating: 4.6,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1566478989037-cf1fbd3a7b5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwc2VhdCUyMGNvdmVyc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Waterproof", "Non-Slip"],
    colors: ["Black", "Beige", "Gray"],
    stock: 78,
    discount: 19,
    specifications: {
      Material: "3mm neoprene",
      Fit: "Universal (front seats)",
      Features: "Headrest covers included, side airbag compatible",
      "Care Instructions": "Machine washable",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 706,
    name: "Bluetooth FM Transmitter",
    description: "Car Bluetooth adapter with dual USB chargers",
    price: 35000,
    originalPrice: 45000,
    category: "Automotive",
    subcategory: "Car Electronics",
    brand: "Nulaxy",
    rating: 4.4,
    ratingCount: 2314,
    images: [
      "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm0lMjB0cmFuc21pdHRlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bluetooth 5.0", "Dual USB"],
    colors: ["Black", "Silver"],
    stock: 112,
    discount: 22,
    specifications: {
      "Output Power": "2x 2.4A USB ports",
      "Bluetooth Range": "Up to 15m",
      "FM Frequency": "87.5-108MHz",
      Compatibility: "Works with all cars with 12V socket",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 707,
    name: "Car Trunk Organizer",
    description: "Collapsible storage organizer for car trunk",
    price: 45000,
    originalPrice: 55000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "High Road",
    rating: 4.7,
    ratingCount: 1562,
    images: [
      "https://images.unsplash.com/photo-1570129477494-3c9b6c7b6b6b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwdHJ1bmslMjBvcmdhbml6ZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Collapsible", "Water-Resistant"],
    colors: ["Black", "Gray"],
    stock: 87,
    discount: 18,
    specifications: {
      Dimensions: "60 x 40 x 30cm (expanded)",
      Material: "600D polyester",
      Compartments: "3 main + 2 side pockets",
      Features: "Reinforced handles, removable divider",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 708,
    name: "Motorcycle Helmet",
    description: "DOT approved full-face motorcycle helmet",
    price: 185000,
    originalPrice: 245000,
    category: "Automotive",
    subcategory: "Motorcycle Accessories",
    brand: "HJC",
    rating: 4.8,
    ratingCount: 2314,
    images: [
      "https://images.unsplash.com/photo-1585086120118-32ae3f5b14c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW90b3JjeWNsZSUyMGhlbG1ldHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["DOT Approved", "Aerodynamic"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Matte Black", "Gloss White", "Red/Black"],
    stock: 36,
    discount: 24,
    specifications: {
      "Shell Material": "Advanced polycarbonate",
      Liner: "Removable and washable",
      Visor: "Pinlock-ready clear shield",
      Ventilation: "Adjustable chin and top vents",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 709,
    name: "Car Battery Charger",
    description: "Fully automatic battery charger and maintainer",
    price: 75000,
    originalPrice: 95000,
    category: "Automotive",
    subcategory: "Vehicle Parts",
    brand: "Battery Tender",
    rating: 4.8,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmF0dGVyeSUyMGNoYXJnZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Auto Shut-off", "Spark Proof"],
    colors: ["Black/Yellow"],
    stock: 53,
    discount: 21,
    specifications: {
      "Battery Type": "12V lead-acid",
      "Charging Current": "1.25A",
      Protection: "Reverse polarity, short circuit",
      "Cable Length": "2.1m",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 710,
    name: "Car Windshield Sun Shade",
    description: "Custom-fit windshield sun shade with storage bag",
    price: 35000,
    originalPrice: 45000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "Covercraft",
    rating: 4.6,
    ratingCount: 2314,
    images: [
      "https://images.unsplash.com/photo-1566478989037-cf1fbd3a7b5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2luZHNoaWVsZCUyMHN1biUyMHNoYWRlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["UV Protection", "Custom Fit"],
    colors: ["Silver", "Black"],
    stock: 92,
    discount: 22,
    specifications: {
      Material: "Reflective aluminum foil",
      "Heat Reduction": "Up to 60°F",
      "Fit Type": "Make/Model specific",
      Included: "Storage bag",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 711,
    name: "OBD2 Scanner",
    description: "Bluetooth OBD2 scanner for car diagnostics",
    price: 65000,
    originalPrice: 85000,
    category: "Automotive",
    subcategory: "Car Electronics",
    brand: "BlueDriver",
    rating: 4.7,
    ratingCount: 3421,
    images: [
      "https://images.unsplash.com/photo-1601589852049-fe2ccb3f2e4b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b2JkMiUyMHNjYW5uZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bluetooth", "Real-time Data"],
    colors: ["Blue"],
    stock: 47,
    discount: 24,
    specifications: {
      Compatibility: "iOS & Android",
      Protocols: "All OBD2 protocols",
      Range: "Up to 10m",
      Included: "User manual, carrying case",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 712,
    name: "Car Seat Gap Organizer",
    description: "Storage organizer for car seat gaps",
    price: 25000,
    originalPrice: 35000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "KUST",
    rating: 4.5,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwc2VhdCUyMGdhcCUyMG9yZ2FuaXplcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Universal Fit", "Non-Slip"],
    colors: ["Black", "Beige"],
    stock: 124,
    discount: 29,
    specifications: {
      Material: "Neoprene",
      Pockets: "2 main + 1 phone + 2 pen holders",
      Dimensions: "28 x 16 x 15cm",
      Features: "Non-slip bottom, easy to clean",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 713,
    name: "Motorcycle Gloves",
    description: "All-season motorcycle gloves with touchscreen compatibility",
    price: 75000,
    originalPrice: 95000,
    category: "Automotive",
    subcategory: "Motorcycle Accessories",
    brand: "Alpinestars",
    rating: 4.6,
    ratingCount: 1562,
    images: [
      "https://images.unsplash.com/photo-1589985270828-8b1f3996a5a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW90b3JjeWNsZSUyMGdsb3Zlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Touchscreen", "Kevlar"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Black/Red", "Black/Blue"],
    stock: 58,
    discount: 21,
    specifications: {
      Material: "Goat leather with Kevlar",
      Insulation: "Windproof and water-resistant",
      Features: "Touchscreen compatible, pre-curved fingers",
      Protection: "Reinforced palms, knuckle protection",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 714,
    name: "Car Air Freshener",
    description: "Premium car air freshener with long-lasting fragrance",
    price: 15000,
    originalPrice: 25000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "Chemical Guys",
    rating: 4.4,
    ratingCount: 3421,
    images: [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwYWlyJTIwZnJlc2hlbmVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Long-Lasting", "5 Scents"],
    stock: 215,
    discount: 40,
    specifications: {
      "Fragrance Duration": "Up to 4 weeks",
      "Scent Options": "New Car, Black Ice, Vanilla, Cherry, Ocean",
      Mounting: "Vent clip or hang from mirror",
      Size: "2.5 x 2.5 x 1.5cm",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 715,
    name: "Car Roof Cargo Box",
    description: "Aerodynamic roof top cargo carrier",
    price: 325000,
    originalPrice: 395000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "Thule",
    rating: 4.7,
    ratingCount: 876,
    images: [
      "https://images.unsplash.com/photo-1503376785-2a5b74c78f54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwcm9vZiUyMGJveHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Lockable", "All-Weather"],
    colors: ["Black"],
    stock: 24,
    discount: 18,
    specifications: {
      Capacity: "16 cubic feet",
      "Max Load": "165 lbs",
      Dimensions: "84 x 36 x 15 inches",
      Features: "Dual-side opening, integrated T-slot",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 716,
    name: "Car Wash Kit",
    description: "Premium car washing kit with microfiber towels",
    price: 85000,
    originalPrice: 115000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "Chemical Guys",
    rating: 4.8,
    ratingCount: 1562,
    images: [
      "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwd2FzaCUyMGtpdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["10-Piece Set", "Microfiber"],
    stock: 63,
    discount: 26,
    specifications: {
      Contents:
        "Wash mitt, drying towel, wheel brush, tire brush, 2 applicators, 3 microfiber towels",
      Material: "Premium microfiber",
      Features: "Scratch-free, super absorbent",
      Storage: "Included mesh bag",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 717,
    name: "Motorcycle Cover",
    description: "All-weather motorcycle cover with lock holes",
    price: 55000,
    originalPrice: 75000,
    category: "Automotive",
    subcategory: "Motorcycle Accessories",
    brand: "Dowco",
    rating: 4.5,
    ratingCount: 1243,
    images: [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bW90b3JjeWNsZSUyMGNvdmVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["All-Weather", "UV Protection"],
    sizes: ["Small", "Medium", "Large", "X-Large"],
    colors: ["Black", "Gray"],
    stock: 42,
    discount: 27,
    specifications: {
      Material: "Polyester with PVC backing",
      Features: "Elastic bottom, heat-resistant panels, reflective strips",
      Lockable: "Yes, with grommets for cable lock",
      Storage: "Includes storage bag",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 718,
    name: "Car Emergency Kit",
    description: "135-piece emergency roadside assistance kit",
    price: 125000,
    originalPrice: 155000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "First Secure",
    rating: 4.7,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1582719471384-894e92f43098?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZW1lcmdlbmN5JTIwa2l0fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["135-Piece", "Compact"],
    stock: 57,
    discount: 19,
    specifications: {
      Contents:
        "Jumper cables, first aid kit, tools, flashlight, warning triangle, poncho, gloves, etc.",
      Storage: "Durable carrying case",
      Weight: "3.6 kg",
      Dimensions: "30 x 25 x 15 cm",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 719,
    name: "Car Floor Mats",
    description: "All-weather custom-fit car floor liners",
    price: 185000,
    originalPrice: 225000,
    category: "Automotive",
    subcategory: "Vehicle Accessories",
    brand: "WeatherTech",
    rating: 4.9,
    ratingCount: 3421,
    images: [
      "https://images.unsplash.com/photo-1566478989037-cf1fbd3a7b5e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FyJTIwZmxvb3IlMjBtYXRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Custom Fit", "All-Weather"],
    colors: ["Black", "Tan", "Gray"],
    stock: 38,
    discount: 18,
    specifications: {
      Material: "High-density rubber",
      Coverage: "Full front and rear sets available",
      Features: "Deep channels trap water and debris, non-slip surface",
      Fit: "Vehicle-specific",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 720,
    name: "Car Headlight Restoration Kit",
    description: "Professional headlight restoration kit with UV sealant",
    price: 45000,
    originalPrice: 65000,
    category: "Automotive",
    subcategory: "Vehicle Parts",
    brand: "3M",
    rating: 4.6,
    ratingCount: 2876,
    images: [
      "https://images.unsplash.com/photo-1503376785-2a5b74c78f54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGVhZGxpZ2h0JTIwcmVzdG9yYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["UV Protection", "3-Step System"],
    stock: 84,
    discount: 31,
    specifications: {
      Contents:
        "Sanding discs, drill attachment, rubbing compound, UV sealant, applicator pads",
      "Works On": "Plastic headlight lenses",
      "Results Last": "Up to 2 years",
      "Time Required": "About 1 hour per pair",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  // ========== SPORTS & OUTDOORS PRODUCTS ==========
  {
    id: 801,
    name: "Yoga Mat",
    description: "Eco-friendly non-slip yoga mat with carrying strap",
    price: 65000,
    originalPrice: 85000,
    category: "Sports & Outdoors",
    subcategory: "Exercise & Fitness",
    brand: "Liforme",
    rating: 4.8,
    ratingCount: 3245,
    images: [
      "https://images.unsplash.com/photo-1545389336-cf090694435e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8eW9nYSUyMG1hdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Eco-Friendly", "Non-Slip"],
    colors: ["Purple", "Teal", "Gray"],
    stock: 78,
    discount: 24,
    specifications: {
      Material: "Natural tree rubber",
      Dimensions: "173 x 61 x 0.5 cm",
      Weight: "2.5 kg",
      Features: "Alignment markers, moisture-resistant",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 802,
    name: "Camping Tent",
    description: "4-person all-weather camping tent with rainfly",
    price: 225000,
    originalPrice: 295000,
    category: "Sports & Outdoors",
    subcategory: "Outdoor Sports",
    brand: "Coleman",
    rating: 4.7,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1525811902-f2342640850e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FtcGluZyUyMHRlbnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["4-Person", "All-Weather"],
    colors: ["Green", "Blue"],
    stock: 32,
    discount: 24,
    specifications: {
      Capacity: "4 people",
      Seasons: "3-season",
      "Setup Time": "10 minutes",
      Weight: "8.5 kg",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 803,
    name: "Basketball",
    description:
      "Official size 7 basketball with deep channels for better grip",
    price: 35000,
    originalPrice: 45000,
    category: "Sports & Outdoors",
    subcategory: "Team Sports",
    brand: "Spalding",
    rating: 4.8,
    ratingCount: 2567,
    images: [
      "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFza2V0YmFsbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Official Size", "Indoor/Outdoor"],
    colors: ["Orange", "Black/Orange"],
    stock: 124,
    discount: 22,
    specifications: {
      Material: "Composite leather",
      Circumference: "29.5 inches",
      Weight: "22 oz",
      Inflation: "7-9 PSI",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 804,
    name: "Running Shoes",
    description: "Lightweight running shoes with responsive cushioning",
    price: 185000,
    originalPrice: 245000,
    category: "Sports & Outdoors",
    subcategory: "Sportswear & Footwear",
    brand: "Nike",
    rating: 4.7,
    ratingCount: 3421,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cnVubmluZyUyMHNob2VzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Cushioned", "Breathable"],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
    colors: ["Black/White", "Blue/White", "Red/Black"],
    stock: 64,
    discount: 24,
    specifications: {
      "Upper Material": "Engineered mesh",
      Midsole: "Responsive foam",
      Weight: "255g (men's size 9)",
      Drop: "10mm",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 805,
    name: "Dumbbell Set",
    description: "Adjustable dumbbell set with storage rack",
    price: 325000,
    originalPrice: 425000,
    category: "Sports & Outdoors",
    subcategory: "Exercise & Fitness",
    brand: "Bowflex",
    rating: 4.8,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHVtYmVsbHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Adjustable", "Space-Saving"],
    colors: ["Black"],
    stock: 28,
    discount: 24,
    specifications: {
      "Weight Range": "5-52.5 lbs per dumbbell",
      Increments: "2.5 lbs",
      Included: "2 dumbbells, storage rack, 4 weight plates each",
      Material: "Steel and plastic composite",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 806,
    name: "Hiking Backpack",
    description: "65L hiking backpack with rain cover and hydration compatible",
    price: 185000,
    originalPrice: 245000,
    category: "Sports & Outdoors",
    subcategory: "Outdoor Sports",
    brand: "Osprey",
    rating: 4.9,
    ratingCount: 1562,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGlraW5nJTIwYmFja3BhY2t8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["65L Capacity", "Rain Cover Included"],
    colors: ["Green", "Gray", "Blue"],
    stock: 42,
    discount: 24,
    specifications: {
      Capacity: "65 liters",
      Weight: "1.8 kg",
      "Torso Fit": "Adjustable (38-53cm)",
      Features: "Hydration compatible, rain cover, sleeping bag compartment",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 807,
    name: "Soccer Ball",
    description: "FIFA Quality Pro match soccer ball",
    price: 85000,
    originalPrice: 115000,
    category: "Sports & Outdoors",
    subcategory: "Team Sports",
    brand: "Adidas",
    rating: 4.8,
    ratingCount: 2876,
    images: [
      "https://images.unsplash.com/photo-1543351611-58f69d7c1781?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c29jY2VyJTIwYmFsbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["FIFA Quality Pro", "Match Ball"],
    colors: ["White/Black", "White/Red", "White/Blue"],
    stock: 87,
    discount: 26,
    specifications: {
      Size: "5 (official match size)",
      Material: "Thermally bonded polyurethane",
      Circumference: "68-70 cm",
      Weight: "410-450g",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 808,
    name: "Yoga Pants",
    description: "High-waisted yoga pants with pocket",
    price: 75000,
    originalPrice: 95000,
    category: "Sports & Outdoors",
    subcategory: "Sportswear & Footwear",
    brand: "Lululemon",
    rating: 4.7,
    ratingCount: 3421,
    images: [
      "https://images.unsplash.com/photo-1589903308904-1010c2294adc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8eW9nYSUyMHBhbnRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["High-Waisted", "Pocket"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Gray", "Navy", "Burgundy"],
    stock: 96,
    discount: 21,
    specifications: {
      Material: "88% Nylon, 12% Lycra",
      Rise: "High-rise",
      Features: "Moisture-wicking, 4-way stretch, gusseted crotch",
      Pockets: "1 hidden back pocket",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 809,
    name: "Resistance Bands Set",
    description: "5-piece resistance bands with handles and door anchor",
    price: 45000,
    originalPrice: 65000,
    category: "Sports & Outdoors",
    subcategory: "Exercise & Fitness",
    brand: "TheraBand",
    rating: 4.6,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVzaXN0YW5jZSUyMGJhbmRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["5-Piece Set", "Up to 50 lbs"],
    colors: ["Multicolor"],
    stock: 112,
    discount: 31,
    specifications: {
      "Resistance Levels": "5 (10-50 lbs)",
      Included:
        "5 bands, 2 handles, 1 door anchor, 1 ankle strap, 1 carrying bag",
      Material: "Natural latex",
      "Max Resistance": "50 lbs per band",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 810,
    name: "Sleeping Bag",
    description: "3-season mummy-style sleeping bag",
    price: 125000,
    originalPrice: 165000,
    category: "Sports & Outdoors",
    subcategory: "Outdoor Sports",
    brand: "Marmot",
    rating: 4.7,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1504280396769-1a63d77a27be?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2xlZXBpbmclMjBiYWd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["3-Season", "Lightweight"],
    colors: ["Blue", "Red", "Green"],
    stock: 38,
    discount: 24,
    specifications: {
      "Temperature Rating": "20°F / -7°C",
      "Fill Material": "650-fill power down",
      Weight: "2.5 lbs",
      Dimensions: "84 x 32 inches (L x W)",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 811,
    name: "Volleyball",
    description: "Official size 5 volleyball with micro-motion technology",
    price: 45000,
    originalPrice: 65000,
    category: "Sports & Outdoors",
    subcategory: "Team Sports",
    brand: "Mikasa",
    rating: 4.7,
    ratingCount: 1245,
    images: [
      "https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dm9sbGV5YmFsbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Official Size", "Indoor/Outdoor"],
    colors: ["Blue/Yellow", "White/Blue"],
    stock: 67,
    discount: 31,
    specifications: {
      Size: "5 (official size)",
      Circumference: "65-67 cm",
      Weight: "260-280g",
      Material: "Composite leather",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 812,
    name: "Sports Bra",
    description: "High-impact sports bra with moisture-wicking fabric",
    price: 55000,
    originalPrice: 75000,
    category: "Sports & Outdoors",
    subcategory: "Sportswear & Footwear",
    brand: "Under Armour",
    rating: 4.6,
    ratingCount: 2876,
    images: [
      "https://images.unsplash.com/photo-1589144669592-ac858c7d0b1e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3BvcnRzJTIwYnJhfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["High Impact", "Moisture-Wicking"],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Gray", "Navy", "Pink"],
    stock: 83,
    discount: 27,
    specifications: {
      "Support Level": "High impact",
      Material: "84% Nylon, 16% Spandex",
      Closure: "Racerback with hook-and-eye",
      Features: "Removable padding, chafe-free seams",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 813,
    name: "Foam Roller",
    description: "High-density foam roller for muscle recovery",
    price: 35000,
    originalPrice: 45000,
    category: "Sports & Outdoors",
    subcategory: "Exercise & Fitness",
    brand: "TriggerPoint",
    rating: 4.7,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9hbSUyMHJvbGxlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["High-Density", "Multi-Surface"],
    colors: ["Black", "Blue", "Purple"],
    stock: 56,
    discount: 22,
    specifications: {
      Dimensions: "36 x 15 cm (L x D)",
      Material: "EVA foam",
      Weight: "0.7 kg",
      Features: "Textured surface for better grip and muscle release",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 814,
    name: "Hiking Boots",
    description: "Waterproof hiking boots with ankle support",
    price: 225000,
    originalPrice: 295000,
    category: "Sports & Outdoors",
    subcategory: "Outdoor Sports",
    brand: "Merrell",
    rating: 4.7,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1542272605-7d0f1e9f9b9c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGlraW5nJTIwYm9vdHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Waterproof", "Ankle Support"],
    sizes: ["US 7", "US 8", "US 9", "US 10", "US 11", "US 12"],
    colors: ["Brown", "Gray", "Green"],
    stock: 42,
    discount: 24,
    specifications: {
      "Upper Material": "Full-grain leather and mesh",
      Waterproof: "Yes (GORE-TEX®)",
      Sole: "Vibram® outsole",
      Weight: "1.1 kg (pair, size 9)",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 815,
    name: "Football",
    description: "Official NFL size football with composite leather cover",
    price: 65000,
    originalPrice: 85000,
    category: "Sports & Outdoors",
    subcategory: "Team Sports",
    brand: "Wilson",
    rating: 4.8,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zm9vdGJhbGx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Official Size", "Composite Leather"],
    colors: ["Brown/White", "Black/White"],
    stock: 53,
    discount: 24,
    specifications: {
      Size: "Official (Size 9)",
      Material: "Composite leather",
      Weight: "14-15 oz",
      Length: "11-11.25 inches",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 816,
    name: "Athletic Socks",
    description: "Cushioned performance socks for running and training",
    price: 25000,
    originalPrice: 35000,
    category: "Sports & Outdoors",
    subcategory: "Sportswear & Footwear",
    brand: "Nike",
    rating: 4.6,
    ratingCount: 2876,
    images: [
      "https://images.unsplash.com/photo-1591195853824-944f476f7e5d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3BvcnRzJTIwc29ja3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Cushioned", "Moisture-Wicking"],
    sizes: ["S (US 4-7)", "M (US 7-9)", "L (US 10-12)"],
    colors: ["White", "Black", "Gray", "Navy"],
    stock: 128,
    discount: 29,
    specifications: {
      Material: "75% Cotton, 20% Polyester, 5% Spandex",
      Cushioning: "Targeted cushioning in high-impact areas",
      Features: "Arch support, moisture-wicking, reinforced heel and toe",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 817,
    name: "Jump Rope",
    description: "Adjustable speed rope with ball bearings for smooth rotation",
    price: 25000,
    originalPrice: 35000,
    category: "Sports & Outdoors",
    subcategory: "Exercise & Fitness",
    brand: "CrossRope",
    rating: 4.7,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1595078475328-1ab05d0a7a3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8anVtcCUyMHJvcGV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Adjustable", "Ball Bearing"],
    colors: ["Black", "Blue", "Red"],
    stock: 87,
    discount: 29,
    specifications: {
      Material: "PVC-coated steel cable",
      Length: "Adjustable up to 9.5 feet",
      Grips: "Foam handles with ball bearings",
      Weight: "0.3 kg",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 818,
    name: "Camping Stove",
    description: "Portable propane stove for outdoor cooking",
    price: 125000,
    originalPrice: 165000,
    category: "Sports & Outdoors",
    subcategory: "Outdoor Sports",
    brand: "Jetboil",
    rating: 4.8,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1533770878465-1c7b5d2a3b5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FtcGluZyUyMHN0b3ZlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Portable", "Fast Boil"],
    colors: ["Black/Red", "Black/Blue"],
    stock: 29,
    discount: 24,
    specifications: {
      "Fuel Type": "Propane",
      "Boil Time": "2.5 minutes for 1L water",
      Output: "10,000 BTU",
      Weight: "1.3 kg",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 819,
    name: "Baseball Glove",
    description: "Premium leather baseball glove for infield/outfield",
    price: 185000,
    originalPrice: 245000,
    category: "Sports & Outdoors",
    subcategory: "Team Sports",
    brand: "Rawlings",
    rating: 4.8,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFzZWJhbGwlMjBsb3ZlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Leather", "Break-in Ready"],
    sizes: ['11.5"', '12"', '12.5"', '13"'],
    colors: ["Brown", "Black", "Tan"],
    stock: 34,
    discount: 24,
    specifications: {
      Material: "Full-grain leather",
      Position: "Infield/Outfield",
      "Web Type": "H-Web",
      "Hand Orientation": "Right/Left throw available",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 820,
    name: "Running Shorts",
    description: "Lightweight running shorts with built-in liner",
    price: 45000,
    originalPrice: 65000,
    category: "Sports & Outdoors",
    subcategory: "Sportswear & Footwear",
    brand: "Adidas",
    rating: 4.6,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1600185365483-26c7a535bb81?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cnVubmluZyUyMHNob3J0c3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Lightweight", "Built-in Liner"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Navy", "Gray", "Red"],
    stock: 92,
    discount: 31,
    specifications: {
      Material: "100% Polyester",
      Inseam: "5 inches",
      Features: "Moisture-wicking, reflective details, zip pocket",
      Waist: "Elastic with drawstring",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  // ========== BOOKS & STATIONERY PRODUCTS ==========
  // ========== BOOKS & STATIONERY PRODUCTS ==========
  {
    id: 901,
    name: "The Psychology of Money",
    description: "Timeless lessons on wealth, greed, and happiness",
    price: 25000,
    originalPrice: 35000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "Harriman House",
    rating: 4.8,
    ratingCount: 12456,
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Ym9va3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bestseller", "Hardcover"],
    stock: 87,
    discount: 29,
    specifications: {
      Author: "Morgan Housel",
      Pages: "256",
      Publisher: "Harriman House",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 902,
    name: "Premium Leather Journal",
    description: "Handcrafted leather-bound notebook with 200 lined pages",
    price: 45000,
    originalPrice: 55000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "Moleskine",
    rating: 4.7,
    ratingCount: 3245,
    images: [
      "https://images.unsplash.com/photo-1510177320200-ca1913f39198?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGVhdGhlciUyMGpvdXJuYWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Handmade", "Luxury"],
    colors: ["Brown", "Black", "Burgundy"],
    stock: 42,
    discount: 18,
    specifications: {
      Material: "Genuine leather",
      Pages: "200 (lined)",
      Dimensions: "5.5 x 8.5 inches",
      Closure: "Elastic band",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 903,
    name: "Atomic Habits",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones",
    price: 28000,
    originalPrice: 38000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "Avery",
    rating: 4.8,
    ratingCount: 45876,
    images: [
      "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXRvbWljJTIwaGFiaXRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bestseller", "Self-Help"],
    stock: 156,
    discount: 26,
    specifications: {
      Author: "James Clear",
      Pages: "320",
      Publisher: "Avery",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 904,
    name: "Calligraphy Pen Set",
    description: "Professional calligraphy set with 6 nibs and ink",
    price: 35000,
    originalPrice: 45000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "Zebra",
    rating: 4.6,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FsbGlncmFwaHklMjBwZW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Beginner Friendly", "Complete Set"],
    colors: ["Black", "Gold"],
    stock: 64,
    discount: 22,
    specifications: {
      Nibs: "6 different sizes",
      Ink: "Black ink bottle included",
      Grip: "Ergonomic design",
      Includes: "Pen holder, cleaning cloth, practice sheets",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 905,
    name: "The Midnight Library",
    description: "A novel about the choices that go into a life well lived",
    price: 22000,
    originalPrice: 32000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "Viking",
    rating: 4.7,
    ratingCount: 29876,
    images: [
      "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWlkbmlnaHQlMjBsaWJyYXJ5fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bestseller", "Fiction"],
    stock: 92,
    discount: 31,
    specifications: {
      Author: "Matt Haig",
      Pages: "304",
      Publisher: "Viking",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 906,
    name: "Stainless Steel Ruler Set",
    description: "Precision measuring tools for office and school use",
    price: 18000,
    originalPrice: 25000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "Staedtler",
    rating: 4.7,
    ratingCount: 3245,
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cnVsZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Precision", "Durable"],
    colors: ["Silver"],
    stock: 128,
    discount: 28,
    specifications: {
      "Set Includes": '6" ruler, 12" ruler, 45° triangle, protractor',
      Material: "Stainless steel",
      "Measurement Units": "Inches and centimeters",
      Features: "Non-slip cork backing",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 907,
    name: "Project Hail Mary",
    description:
      "A lone astronaut must save the earth from disaster in this new novel from the #1 New York Times bestselling author of The Martian",
    price: 30000,
    originalPrice: 40000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "Ballantine Books",
    rating: 4.9,
    ratingCount: 18765,
    images: [
      "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvamVjdCUyMGhhaWwlMjBtYXJ5fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bestseller", "Science Fiction"],
    stock: 73,
    discount: 25,
    specifications: {
      Author: "Andy Weir",
      Pages: "496",
      Publisher: "Ballantine Books",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 908,
    name: "Professional Watercolor Set",
    description: "24 vibrant watercolor paints with brush and palette",
    price: 55000,
    originalPrice: 75000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "Winsor & Newton",
    rating: 4.8,
    ratingCount: 2456,
    images: [
      "https://images.unsplash.com/photo-1579762594881-5c5a4e1c3f0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2F0ZXJjb2xvciUyMHNldHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Artist Grade", "Complete Set"],
    colors: ["24 Colors"],
    stock: 37,
    discount: 27,
    specifications: {
      Colors: "24 professional-grade watercolors",
      Includes: "Brush, mixing palette, and color chart",
      Pigment: "Lightfast and vibrant",
      Case: "Portable metal tin",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 909,
    name: "The Four Agreements",
    description: "A Practical Guide to Personal Freedom (A Toltec Wisdom Book)",
    price: 18000,
    originalPrice: 28000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "Amber-Allen Publishing",
    rating: 4.7,
    ratingCount: 45678,
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm91ciUyMGFncmVlbWVudHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Bestseller", "Self-Help"],
    stock: 112,
    discount: 36,
    specifications: {
      Author: "Don Miguel Ruiz",
      Pages: "160",
      Publisher: "Amber-Allen Publishing",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 910,
    name: "Leather Portfolio Folder",
    description: "Professional A4 document holder with notepad and pen loop",
    price: 65000,
    originalPrice: 85000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "Samsill",
    rating: 4.7,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bGVhdGhlciUyMHBvcnRmb2xpb3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Professional", "Business"],
    colors: ["Black", "Brown", "Navy"],
    stock: 42,
    discount: 24,
    specifications: {
      Material: "Genuine leather",
      Size: 'A4 (fits 8.5 x 11" documents)',
      Pockets: "Multiple interior pockets",
      Includes: "Legal pad and pen loop",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 911,
    name: "Dune",
    description:
      "Now a major motion picture starring Timothée Chalamet and Zendaya",
    price: 28000,
    originalPrice: 38000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "Ace",
    rating: 4.8,
    ratingCount: 32456,
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZHVuZSUyMGJvb2t8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Science Fiction Classic", "Bestseller"],
    stock: 68,
    discount: 26,
    specifications: {
      Author: "Frank Herbert",
      Pages: "688",
      Publisher: "Ace",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 912,
    name: "Magnetic Whiteboard",
    description: "Large 36x24 inch dry erase board with markers and eraser",
    price: 45000,
    originalPrice: 65000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "U Brands",
    rating: 4.7,
    ratingCount: 2876,
    images: [
      "https://images.unsplash.com/photo-1588072432836-e10032774350?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2hpdGVib2FyZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Magnetic", "Large Surface"],
    colors: ["White", "Silver"],
    stock: 34,
    discount: 31,
    specifications: {
      Dimensions: "36 x 24 inches",
      Surface: "Magnetic, dry-erase",
      Included: "3 markers, eraser, mounting hardware",
      Frame: "Aluminum frame",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 913,
    name: "Educated",
    description: "A Memoir - The International Bestselling Memoir",
    price: 24000,
    originalPrice: 34000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "Random House",
    rating: 4.8,
    ratingCount: 87654,
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8ZWR1Y2F0ZWQlMjBib29rfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Memoir", "Bestseller"],
    stock: 92,
    discount: 29,
    specifications: {
      Author: "Tara Westover",
      Pages: "352",
      Publisher: "Random House",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 914,
    name: "Desk Organizer Set",
    description: "5-piece bamboo desk organizer for office supplies",
    price: 35000,
    originalPrice: 45000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "SimpleHouseware",
    rating: 4.6,
    ratingCount: 3245,
    images: [
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGVzayUyMG9yZ2FuaXplcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Eco-Friendly", "5-Piece Set"],
    colors: ["Bamboo"],
    stock: 57,
    discount: 22,
    specifications: {
      Material: "Natural bamboo",
      "Set Includes":
        "Pen holder, letter tray, file holder, phone stand, and business card holder",
      Dimensions: "Varies by piece",
      Weight: "2.2 lbs",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 915,
    name: "The Song of Achilles",
    description: "A Novel - A New York Times Bestseller",
    price: 26000,
    originalPrice: 36000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "Ecco",
    rating: 4.8,
    ratingCount: 45678,
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c29uZyUyMG9mJTIwYWNoaWxlc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Fiction", "Bestseller"],
    stock: 78,
    discount: 28,
    specifications: {
      Author: "Madeline Miller",
      Pages: "416",
      Publisher: "Ecco",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 916,
    name: "Fountain Pen Set",
    description: "Luxury fountain pen with ink converter and gift box",
    price: 75000,
    originalPrice: 95000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "LAMY",
    rating: 4.8,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Zm91bnRhaW4lMjBwZW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Luxury", "Gift Set"],
    colors: ["Black", "Blue", "Red"],
    stock: 29,
    discount: 21,
    specifications: {
      "Nib Size": "Medium (included), additional nibs available",
      Ink: "Ink converter included (bottled ink not included)",
      Material: "Brass with enamel finish",
      Includes: "Gift box, ink converter, cleaning cloth",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 917,
    name: "The Silent Patient",
    description:
      "A psychological thriller about a woman's act of violence against her husband - and the therapist obsessed with uncovering her motive",
    price: 27000,
    originalPrice: 37000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "Celadon Books",
    rating: 4.7,
    ratingCount: 65432,
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2lsZW50JTIwcGF0aWVudHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Thriller", "Bestseller"],
    stock: 84,
    discount: 27,
    specifications: {
      Author: "Alex Michaelides",
      Pages: "352",
      Publisher: "Celadon Books",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 918,
    name: "Sticky Notes Set",
    description: "Assorted sticky notes in various colors and sizes",
    price: 15000,
    originalPrice: 25000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "Post-it",
    rating: 4.7,
    ratingCount: 4567,
    images: [
      "https://images.unsplash.com/photo-1606811841812-6a9fc5b5a9c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RpY2t5JTIwbm90ZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Assorted Colors", "6 Packs"],
    colors: ["Multicolor"],
    stock: 156,
    discount: 40,
    specifications: {
      "Sheets per Pad": "100",
      Sizes: '3x3", 2x1.5", 4x6"',
      Colors: "Yellow, pink, blue, green, orange, purple",
      Adhesive: "Repositionable",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 919,
    name: "The Guest List",
    description:
      "A wedding celebration turns dark and deadly in this thrilling novel",
    price: 23000,
    originalPrice: 33000,
    category: "Books & Stationery",
    subcategory: "Books",
    brand: "William Morrow",
    rating: 4.6,
    ratingCount: 34567,
    images: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3Vlc3QlMjBsaXN0JTIwYm9va3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Mystery", "Bestseller"],
    stock: 67,
    discount: 30,
    specifications: {
      Author: "Lucy Foley",
      Pages: "336",
      Publisher: "William Morrow",
      Language: "English",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 920,
    name: "Art Supply Case",
    description: "Portable case with 120 colored pencils and accessories",
    price: 85000,
    originalPrice: 115000,
    category: "Books & Stationery",
    subcategory: "Stationery",
    brand: "Prismacolor",
    rating: 4.9,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1579762594881-5c5a4e1c3f0c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXJ0JTIwc3VwcGxpZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["120 Colors", "Complete Set"],
    colors: ["Black"],
    stock: 23,
    discount: 26,
    specifications: {
      Pencils: "120 premium colored pencils",
      Case: "Hard-shell with secure latches",
      Accessories: "Sharpener, eraser, color chart",
      Portable: "Handle for easy carrying",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  // ========== GROCERIES & FOOD PRODUCTS ==========
  {
    id: 1001,
    name: "Organic Gala Apples (3lb Bag)",
    description: "Crisp and sweet organic gala apples, perfect for snacking",
    price: 6500,
    originalPrice: 7500,
    category: "Groceries & Food",
    subcategory: "Fresh Produce",
    brand: "Nature's Promise",
    rating: 4.7,
    ratingCount: 1245,
    images: [
      "https://images.unsplash.com/photo-1579613832125-5d34a13ebe2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXBwbGVzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Fresh"],
    stock: 128,
    discount: 13,
    specifications: {
      Type: "Gala Apples",
      Weight: "3 pounds",
      Origin: "USA",
      Storage: "Refrigerate after opening",
    },
    availability: "in-stock",
    delivery: ["same-day"],
  },
  {
    id: 1002,
    name: "Extra Virgin Olive Oil (1L)",
    description:
      "Premium cold-pressed extra virgin olive oil, perfect for cooking and dressings",
    price: 12500,
    originalPrice: 15000,
    category: "Groceries & Food",
    subcategory: "Cooking Essentials",
    brand: "Colavita",
    rating: 4.8,
    ratingCount: 2987,
    images: [
      "https://images.unsplash.com/photo-1515442261605-65987783cb6a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8b2xpdmUlMjBvaWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Extra Virgin", "Cold-Pressed"],
    stock: 87,
    discount: 17,
    specifications: {
      Volume: "1 Liter",
      Type: "Extra Virgin",
      Origin: "Italy",
      "Shelf Life": "24 months",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 1003,
    name: "Organic Free-Range Eggs (12 count)",
    description: "Farm-fresh organic eggs from free-range chickens",
    price: 8500,
    originalPrice: 9500,
    category: "Groceries & Food",
    subcategory: "Dairy & Eggs",
    brand: "Happy Egg Co.",
    rating: 4.8,
    ratingCount: 4567,
    images: [
      "https://images.unsplash.com/photo-1587486913049-53fc88980dfc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWdnc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Free-Range"],
    stock: 156,
    discount: 11,
    specifications: {
      Quantity: "12 eggs",
      Size: "Large",
      Certification: "USDA Organic",
      Storage: "Refrigerate",
    },
    availability: "in-stock",
    delivery: ["same-day"],
  },
  {
    id: 1004,
    name: "Organic Quinoa (2lb)",
    description: "Protein-rich organic quinoa, perfect for healthy meals",
    price: 9800,
    originalPrice: 12000,
    category: "Groceries & Food",
    subcategory: "Pantry Staples",
    brand: "Ancient Harvest",
    rating: 4.7,
    ratingCount: 2345,
    images: [
      "https://images.unsplash.com/photo-1519098901903-bc3e8c9bcd48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cXVpbm9hfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Gluten-Free"],
    stock: 92,
    discount: 18,
    specifications: {
      Weight: "2 pounds",
      Type: "White Quinoa",
      Certification: "USDA Organic",
      "Cooking Time": "15 minutes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 1005,
    name: "Dark Chocolate Almond Butter (16oz)",
    description:
      "Creamy almond butter with rich dark chocolate, no added sugar",
    price: 11500,
    originalPrice: 13500,
    category: "Groceries & Food",
    subcategory: "Snacks",
    brand: "Justin's",
    rating: 4.9,
    ratingCount: 3987,
    images: [
      "https://images.unsplash.com/photo-1619538189310-1b9da815012d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YWxtb25kJTIwYnV0dGVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["No Added Sugar", "Keto-Friendly"],
    stock: 64,
    discount: 15,
    specifications: {
      "Net Weight": "16oz (454g)",
      Ingredients: "Dry roasted almonds, cocoa, palm oil, sea salt",
      Allergens: "Contains tree nuts",
      Storage: "Refrigerate after opening",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 1006,
    name: "Organic Baby Spinach (5oz)",
    description:
      "Fresh organic baby spinach leaves, perfect for salads and cooking",
    price: 5200,
    originalPrice: 6200,
    category: "Groceries & Food",
    subcategory: "Fresh Produce",
    brand: "Earthbound Farm",
    rating: 4.6,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1576045057995-568f588f82fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3BpbmFjaHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Pre-Washed"],
    stock: 142,
    discount: 16,
    specifications: {
      Weight: "5 ounces",
      Type: "Baby Spinach",
      Certification: "USDA Organic",
      Storage: "Refrigerate",
    },
    availability: "in-stock",
    delivery: ["same-day"],
  },
  {
    id: 1007,
    name: "Organic Coconut Water (33.8oz)",
    description: "100% pure organic coconut water, not from concentrate",
    price: 4900,
    originalPrice: 5900,
    category: "Groceries & Food",
    subcategory: "Beverages",
    brand: "Vita Coco",
    rating: 4.7,
    ratingCount: 5678,
    images: [
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29jb251dCUyMHdhdGVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "No Sugar Added"],
    stock: 178,
    discount: 17,
    specifications: {
      Volume: "33.8 fl oz (1L)",
      Ingredients: "Organic coconut water",
      Electrolytes: "Naturally occurring",
      "Shelf Life": "12 months",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 1008,
    name: "Organic Fair Trade Coffee (12oz)",
    description:
      "Medium roast whole bean coffee with rich flavor and chocolatey notes",
    price: 12900,
    originalPrice: 14900,
    category: "Groceries & Food",
    subcategory: "Beverages",
    brand: "Peet's Coffee",
    rating: 4.8,
    ratingCount: 3456,
    images: [
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29mZmVlJTIwYmVhbnN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Fair Trade"],
    stock: 87,
    discount: 13,
    specifications: {
      Weight: "12oz (340g)",
      Roast: "Medium",
      Origin: "Latin America",
      Caffeine: "Naturally caffeinated",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 1009,
    name: "Organic Quinoa Pasta (12oz)",
    description: "Gluten-free pasta made with organic quinoa flour",
    price: 6800,
    originalPrice: 7800,
    category: "Groceries & Food",
    subcategory: "Pantry Staples",
    brand: "Ancient Harvest",
    rating: 4.5,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1551183053-bf91a1d81111?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFzdGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Gluten-Free", "Organic"],
    stock: 113,
    discount: 13,
    specifications: {
      Weight: "12oz (340g)",
      Type: "Fusilli",
      Ingredients:
        "Organic quinoa flour, organic rice flour, organic corn flour",
      "Cooking Time": "7-9 minutes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 1010,
    name: "Organic Avocados (4 count)",
    description: "Creamy, nutrient-rich organic Hass avocados",
    price: 7900,
    originalPrice: 8900,
    category: "Groceries & Food",
    subcategory: "Fresh Produce",
    brand: "Wholesome Farms",
    rating: 4.7,
    ratingCount: 4567,
    images: [
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZvY2Fkb3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Ripe & Ready"],
    stock: 92,
    discount: 11,
    specifications: {
      Quantity: "4 count",
      Variety: "Hass",
      Origin: "Mexico",
      Ripeness: "Ready to eat",
    },
    availability: "in-stock",
    delivery: ["same-day"],
  },
  {
    id: 1011,
    name: "Organic Greek Yogurt (32oz)",
    description: "Creamy organic Greek yogurt with live active cultures",
    price: 7500,
    originalPrice: 8500,
    category: "Groceries & Food",
    subcategory: "Dairy & Eggs",
    brand: "Fage",
    rating: 4.8,
    ratingCount: 6789,
    images: [
      "https://images.unsplash.com/photo-1551806563-5e0c0c4da3a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlZWslMjB5b2d1cnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "High Protein"],
    stock: 76,
    discount: 12,
    specifications: {
      Size: "32oz (907g)",
      "Milk Fat": "2%",
      Protein: "18g per serving",
      "Live Cultures": "5 probiotic strains",
    },
    availability: "in-stock",
    delivery: ["same-day"],
  },
  {
    id: 1012,
    name: "Organic Blueberries (18oz)",
    description:
      "Sweet and juicy organic blueberries, packed with antioxidants",
    price: 6900,
    originalPrice: 7900,
    category: "Groceries & Food",
    subcategory: "Fresh Produce",
    brand: "Driscoll's",
    rating: 4.7,
    ratingCount: 3456,
    images: [
      "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ymx1ZWJlcnJpZXN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Rich in Antioxidants"],
    stock: 108,
    discount: 13,
    specifications: {
      Weight: "18oz (510g)",
      Type: "Conventional",
      Storage: "Refrigerate",
      "Shelf Life": "7-10 days",
    },
    availability: "in-stock",
    delivery: ["same-day"],
  },
  {
    id: 1013,
    name: "Organic Quinoa & Chia Tortilla Chips (10oz)",
    description:
      "Gluten-free tortilla chips made with organic quinoa and chia seeds",
    price: 5900,
    originalPrice: 6900,
    category: "Groceries & Food",
    subcategory: "Snacks",
    brand: "The Better Chip",
    rating: 4.6,
    ratingCount: 2345,
    images: [
      "https://images.unsplash.com/photo-1541015403280-8d5e6d2c37c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dG9ydGlsbGElMjBjaGlwc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Gluten-Free"],
    stock: 134,
    discount: 14,
    specifications: {
      "Net Weight": "10oz (283g)",
      Flavor: "Sea Salt",
      Ingredients:
        "Organic corn, organic quinoa, organic sunflower oil, organic chia seeds, sea salt",
      Allergens: "None",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 1014,
    name: "Organic Coconut Sugar (24oz)",
    description: "Natural sweetener with a low glycemic index",
    price: 8900,
    originalPrice: 10900,
    category: "Groceries & Food",
    subcategory: "Pantry Staples",
    brand: "Big Tree Farms",
    rating: 4.7,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1586201375761-83865001e9c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29jb251dCUyMHN1Z2FyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Vegan"],
    stock: 82,
    discount: 18,
    specifications: {
      "Net Weight": "24oz (680g)",
      "Glycemic Index": "35 (low)",
      Origin: "Indonesia",
      "Shelf Life": "24 months",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 1015,
    name: "Organic Green Tea Bags (100 count)",
    description: "Premium organic green tea with antioxidants",
    price: 12500,
    originalPrice: 14500,
    category: "Groceries & Food",
    subcategory: "Beverages",
    brand: "Traditional Medicinals",
    rating: 4.8,
    ratingCount: 2987,
    images: [
      "https://images.unsplash.com/photo-1593241890322-c9c5a283e5bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JlZW4lMjB0ZWF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Antioxidant-Rich"],
    stock: 67,
    discount: 14,
    specifications: {
      Count: "100 tea bags",
      Type: "Green Tea",
      Caffeine: "Moderate",
      Origin: "China",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 1016,
    name: "Organic Almond Milk (64oz)",
    description: "Creamy, dairy-free almond milk with no carrageenan",
    price: 6900,
    originalPrice: 7900,
    category: "Groceries & Food",
    subcategory: "Dairy & Eggs",
    brand: "Silk",
    rating: 4.7,
    ratingCount: 4567,
    images: [
      "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YWxtb25kJTIwbWlsa3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Dairy-Free", "Vegan"],
    stock: 93,
    discount: 13,
    specifications: {
      Volume: "64 fl oz (1.89L)",
      Flavor: "Original",
      "Shelf Life": "7-10 days after opening",
      Storage: "Refrigerate",
    },
    availability: "in-stock",
    delivery: ["same-day"],
  },
  {
    id: 1017,
    name: "Organic Quinoa & Brown Rice Pasta (12oz)",
    description: "High-protein pasta made with organic quinoa and brown rice",
    price: 5900,
    originalPrice: 6900,
    category: "Groceries & Food",
    subcategory: "Pantry Staples",
    brand: "Ancient Harvest",
    rating: 4.6,
    ratingCount: 1987,
    images: [
      "https://images.unsplash.com/photo-1551183053-bf91a1d81111?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFzdGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Gluten-Free", "Organic"],
    stock: 112,
    discount: 14,
    specifications: {
      Weight: "12oz (340g)",
      Type: "Penne",
      Ingredients:
        "Organic quinoa flour, organic brown rice flour, organic corn flour",
      "Cooking Time": "7-9 minutes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 1018,
    name: "Organic Dark Chocolate (3.5oz)",
    description:
      "Rich dark chocolate with 85% cocoa, sweetened with coconut sugar",
    price: 6500,
    originalPrice: 7500,
    category: "Groceries & Food",
    subcategory: "Snacks",
    brand: "Alter Eco",
    rating: 4.8,
    ratingCount: 3456,
    images: [
      "https://images.unsplash.com/photo-1493925415034-d7f4de3d0a1b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZGFyayUyMGNob2NvbGF0ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Fair Trade"],
    stock: 78,
    discount: 13,
    specifications: {
      "Net Weight": "3.5oz (100g)",
      "Cocoa Content": "85%",
      Sweetener: "Organic coconut sugar",
      Allergens: "May contain milk, soy, and tree nuts",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 1019,
    name: "Organic Quinoa Flakes (14oz)",
    description:
      "Quick-cooking quinoa flakes, perfect for hot cereal or baking",
    price: 7800,
    originalPrice: 8800,
    category: "Groceries & Food",
    subcategory: "Pantry Staples",
    brand: "Ancient Harvest",
    rating: 4.5,
    ratingCount: 1234,
    images: [
      "https://images.unsplash.com/photo-1519098901903-bc3e8c9bcd48?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cXVpbm9hJTIwZmxha2VzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Organic", "Gluten-Free"],
    stock: 65,
    discount: 11,
    specifications: {
      "Net Weight": "14oz (397g)",
      Ingredients: "100% organic quinoa",
      "Cooking Time": "90 seconds",
      Uses: "Hot cereal, baking, smoothies",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 1020,
    name: "Organic Coconut Aminos (8.5oz)",
    description: "Soy-free seasoning sauce, a healthy alternative to soy sauce",
    price: 6500,
    originalPrice: 7500,
    category: "Groceries & Food",
    subcategory: "Cooking Essentials",
    brand: "Coconut Secret",
    rating: 4.7,
    ratingCount: 2345,
    images: [
      "https://images.unsplash.com/photo-1592921870789-045f4a4a2d91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29jb251dCUyMGFtaW5vc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Gluten-Free", "Soy-Free"],
    stock: 87,
    discount: 13,
    specifications: {
      "Net Weight": "8.5oz (250ml)",
      Ingredients: "Organic coconut sap, sea salt",
      "Shelf Life": "24 months",
      Allergens: "None",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  // ========== PET SUPPLIES ==========
  {
    id: 2001,
    name: "Premium Dry Dog Food (30lb)",
    description:
      "High-protein, grain-free dog food with real chicken and vegetables",
    price: 125000,
    originalPrice: 145000,
    category: "Pet Supplies",
    subcategory: "Pet Food",
    brand: "Blue Buffalo",
    rating: 4.8,
    ratingCount: 3421,
    images: [
      "https://images.unsplash.com/photo-1589924742827-048c8fca8d85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZG9nJTIwZm9vZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Grain-Free", "High Protein"],
    stock: 45,
    discount: 14,
    specifications: {
      Weight: "30 lbs (13.6 kg)",
      Flavor: "Chicken & Brown Rice",
      "Life Stage": "Adult",
      "Breed Size": "All Breeds",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 2002,
    name: "Self-Cleaning Cat Litter Box",
    description: "Automatic self-cleaning litter box with odor control system",
    price: 350000,
    originalPrice: 399999,
    category: "Pet Supplies",
    subcategory: "Pet Accessories",
    brand: "Litter-Robot",
    rating: 4.9,
    ratingCount: 2876,
    images: [
      "https://images.unsplash.com/photo-1591946614720-90a5575c8ba1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2F0JTIwbGl0dGVyJTIwYm94fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Automatic", "Odor Control"],
    stock: 18,
    discount: 13,
    specifications: {
      Type: "Automatic Self-Cleaning",
      Capacity: "1-4 Cats",
      "Power Source": "AC Adapter",
      Warranty: "18 Months",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 2003,
    name: "Dog Training Clicker with Wrist Strap",
    description:
      "Professional dog training clicker with adjustable wrist strap",
    price: 15000,
    category: "Pet Supplies",
    subcategory: "Pet Training",
    brand: "PetSafe",
    rating: 4.7,
    ratingCount: 5432,
    images: [
      "https://images.unsplash.com/photo-1583511655826-057004d8129d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZG9nJTIwdHJhaW5pbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Training Tool", "Durable"],
    stock: 89,
    specifications: {
      Material: "Plastic, Metal",
      Color: "Black/White",
      Includes: "Wrist Strap, Lanyard",
      "Ideal For": "All Breeds",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 2004,
    name: "Cat Tree with Scratching Posts",
    description:
      "Multi-level cat tree with sisal scratching posts and plush perches",
    price: 125000,
    originalPrice: 149999,
    category: "Pet Supplies",
    subcategory: "Pet Accessories",
    brand: "Frisco",
    rating: 4.6,
    ratingCount: 1876,
    images: [
      "https://images.unsplash.com/photo-1526336024234-8f24c9b9a8c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2F0JTIwdHJlZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Multi-Level", "Scratching Posts"],
    stock: 12,
    discount: 17,
    specifications: {
      Height: "60 inches",
      Material: "Carpet, Sisal, Wood",
      "Weight Capacity": "40 lbs",
      "Assembly Required": "Yes",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 2005,
    name: "Small Animal Cage with Accessories",
    description:
      "Spacious cage for small pets with food bowl, water bottle, and hideout",
    price: 85000,
    category: "Pet Supplies",
    subcategory: "Small Animals",
    brand: "Kaytee",
    rating: 4.5,
    ratingCount: 932,
    images: [
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFtc3RlciUyMGNhZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Complete Set", "Ventilated"],
    stock: 24,
    specifications: {
      Dimensions: '24"L x 12"W x 16"H',
      "Suitable For": "Hamsters, Gerbils, Mice",
      Includes: "Food Bowl, Water Bottle, Hideout",
      Material: "Plastic, Metal",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 2006,
    name: "Automatic Pet Feeder",
    description: "Programmable automatic pet feeder with voice recording",
    price: 120000,
    originalPrice: 149999,
    category: "Pet Supplies",
    subcategory: "Pet Accessories",
    brand: "WOPET",
    rating: 4.4,
    ratingCount: 2154,
    images: [
      "https://images.unsplash.com/photo-1591768793355-74d04bb9908d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXV0b21hdGljJTIwcGV0JTIwZmVlZGVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Programmable", "Voice Recording"],
    stock: 15,
    discount: 20,
    specifications: {
      "Meals per Day": "4",
      Capacity: "6L",
      "Power Source": "AC Adapter + Battery Backup",
      "Suitable For": "Cats & Small Dogs",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 2007,
    name: "Dog Life Jacket",
    description: "Buoyancy aid for dogs with handle and reflective strips",
    price: 45000,
    category: "Pet Supplies",
    subcategory: "Pet Accessories",
    brand: "Outward Hound",
    rating: 4.7,
    ratingCount: 3245,
    images: [
      "https://images.unsplash.com/photo-1583511655826-057004d8129d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZG9nJTIwbGlmZSUyMGphY2tldHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Safety Gear", "Reflective"],
    stock: 38,
    specifications: {
      "Sizes Available": "XS-XXL",
      "Weight Range": "5-120 lbs",
      Material: "Nylon, Neoprene",
      Features: "Handle, Reflective Trim, Quick-Release Buckles",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 2008,
    name: "Cat Water Fountain",
    description: "Quiet 2L pet water fountain with triple filtration system",
    price: 55000,
    originalPrice: 65000,
    category: "Pet Supplies",
    subcategory: "Pet Accessories",
    brand: "Pioneer Pet",
    rating: 4.6,
    ratingCount: 4123,
    images: [
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2F0JTIwZm91bnRhaW58ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Quiet Operation", "Filtered Water"],
    stock: 27,
    discount: 15,
    specifications: {
      Capacity: "2 Liters",
      Power: "Low Voltage (5V)",
      "Filter Life": "2-4 Weeks",
      "Noise Level": "< 40 dB",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  // ========== GAMING & ENTERTAINMENT PRODUCTS ==========
  {
    id: 3001,
    name: "PlayStation 5 Console (Disc Edition)",
    description:
      "Next-gen gaming console with ultra-high speed SSD and 4K gaming",
    price: 2500000,
    originalPrice: 2700000,
    category: "Gaming & Entertainment",
    subcategory: "Consoles",
    brand: "Sony",
    rating: 4.9,
    ratingCount: 5243,
    images: [
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGxheXN0YXRpb24lMjA1fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["4K Gaming", "HDR", "Backward Compatible"],
    stock: 15,
    discount: 7,
    specifications: {
      Storage: "825GB SSD",
      Resolution: "Up to 8K",
      "Frame Rate": "Up to 120fps",
      Included:
        "DualSense Wireless Controller, HDMI Cable, Power Cable, USB Cable",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 3002,
    name: "Xbox Series X",
    description:
      "Fastest, most powerful Xbox with 12 teraflops of processing power",
    price: 2400000,
    originalPrice: 2600000,
    category: "Gaming & Entertainment",
    subcategory: "Consoles",
    brand: "Microsoft",
    rating: 4.8,
    ratingCount: 4876,
    images: [
      "https://images.unsplash.com/photo-1605901309584-818e25960a8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8eGJveCUyMHNlcmllcyUyMHh8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["4K Gaming", "120fps", "Xbox Game Pass"],
    stock: 18,
    discount: 8,
    specifications: {
      Storage: "1TB NVMe SSD",
      Resolution: "Up to 8K",
      "Frame Rate": "Up to 120fps",
      Included: "Xbox Wireless Controller, HDMI 2.1 Cable, Power Cable",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 3003,
    name: "Nintendo Switch OLED Model (Neon Red/Neon Blue)",
    description:
      "Handheld gaming console with 7-inch OLED screen and enhanced audio",
    price: 1500000,
    originalPrice: 1650000,
    category: "Gaming & Entertainment",
    subcategory: "Handheld Consoles",
    brand: "Nintendo",
    rating: 4.7,
    ratingCount: 6210,
    images: [
      "https://images.unsplash.com/photo-1637953607251-7f4e1b1c3b9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmludGVuZG8lMjBzd2l0Y2glMjBvbGVkfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Portable", "OLED Screen", "Local Multiplayer"],
    stock: 25,
    discount: 9,
    specifications: {
      Screen: "7-inch OLED",
      Storage: "64GB",
      "Battery Life": "4.5-9 hours",
      Included:
        "Joy-Con (L) and Joy-Con (R) controllers, Joy-Con grip, Dock, HDMI cable, AC adapter",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3004,
    name: "Gaming PC - RTX 4080, i9-13900K, 32GB RAM, 2TB SSD",
    description:
      "High-performance gaming PC with NVIDIA RTX 4080 and Intel Core i9 processor",
    price: 8500000,
    originalPrice: 8999999,
    category: "Gaming & Entertainment",
    subcategory: "Gaming PCs",
    brand: "ASUS",
    rating: 4.9,
    ratingCount: 1245,
    images: [
      "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FtaW5nJTIwcGN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["RTX 4080", "4K Ready", "VR Ready"],
    stock: 8,
    discount: 6,
    specifications: {
      Processor: "Intel Core i9-13900K",
      Graphics: "NVIDIA GeForce RTX 4080 16GB",
      RAM: "32GB DDR5",
      Storage: "2TB NVMe SSD",
      "Power Supply": "1000W 80+ Gold",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 3005,
    name: "Steam Deck 512GB",
    description: "Handheld gaming PC with 7-inch touchscreen and AMD APU",
    price: 2200000,
    originalPrice: 2400000,
    category: "Gaming & Entertainment",
    subcategory: "Handheld Consoles",
    brand: "Valve",
    rating: 4.6,
    ratingCount: 3876,
    images: [
      "https://images.unsplash.com/photo-1646935218601-1a1f6c1a4c5f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RlYW0lMjBkZWNrfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Portable PC Gaming", "7-inch Touchscreen", "SteamOS"],
    stock: 12,
    discount: 8,
    specifications: {
      Storage: "512GB NVMe SSD",
      Screen: "7-inch 1280x800p 60Hz",
      Processor: "AMD APU (Zen 2 + RDNA 2)",
      "Battery Life": "2-8 hours",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3006,
    name: "PlayStation VR2 Headset",
    description:
      "Next-generation VR headset for PlayStation 5 with 4K HDR and eye tracking",
    price: 1800000,
    originalPrice: 2000000,
    category: "Gaming & Entertainment",
    subcategory: "VR Headsets",
    brand: "Sony",
    rating: 4.7,
    ratingCount: 2543,
    images: [
      "https://images.unsplash.com/photo-1676610184540-7c7d0b9f3b3a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGxheXN0YXRpb24lMjB2cjJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["4K HDR", "Eye Tracking", "Haptic Feedback"],
    stock: 10,
    discount: 10,
    specifications: {
      Display: "OLED, 2000x2040 per eye",
      "Refresh Rate": "90Hz/120Hz",
      "Field of View": "110 degrees",
      Included: "PS VR2 headset, PS VR2 Sense controllers, Stereo headphones",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 3007,
    name: "Xbox Elite Wireless Controller Series 2",
    description:
      "Pro-level wireless controller with adjustable-tension thumbsticks and hair trigger locks",
    price: 450000,
    originalPrice: 499999,
    category: "Gaming & Entertainment",
    subcategory: "Gaming Accessories",
    brand: "Microsoft",
    rating: 4.8,
    ratingCount: 7654,
    images: [
      "https://images.unsplash.com/photo-1633623114148-5d8e8f4d3c9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8eGJveCUyMGVsdGUlMjBjb250cm9sbGVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Customizable", "40+ Hour Battery", "Bluetooth"],
    stock: 22,
    discount: 10,
    specifications: {
      "Battery Life": "Up to 40 hours",
      Connectivity: "Bluetooth, USB-C",
      "Adjustable Components":
        "Thumbstick tension, Hair trigger locks, Paddle shifters",
      Compatibility: "Xbox Series X|S, Xbox One, Windows 10/11",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3008,
    name: "Nintendo Switch Pro Controller",
    description:
      "Professional controller for Nintendo Switch with motion controls and HD rumble",
    price: 250000,
    originalPrice: 280000,
    category: "Gaming & Entertainment",
    subcategory: "Gaming Accessories",
    brand: "Nintendo",
    rating: 4.8,
    ratingCount: 9210,
    images: [
      "https://images.unsplash.com/photo-1578303512597-81e6f155c7a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmludGVuZG8lMjBzd2l0Y2glMjBwcm8lMjBjb250cm9sbGVyfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Motion Controls", "HD Rumble", "40-Hour Battery"],
    stock: 30,
    discount: 11,
    specifications: {
      "Battery Life": "Up to 40 hours",
      Connectivity: "Bluetooth, USB-C",
      Features: "Motion controls, HD rumble, NFC reader",
      Compatibility: "Nintendo Switch",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3009,
    name: "PlayStation Plus Premium 12-Month Membership",
    description:
      "Access to hundreds of PS4 and PS5 games, online multiplayer, and exclusive discounts",
    price: 450000,
    originalPrice: 500000,
    category: "Gaming & Entertainment",
    subcategory: "Gaming Subscriptions",
    brand: "Sony",
    rating: 4.6,
    ratingCount: 15432,
    images: [
      "https://images.unsplash.com/photo-1606816534888-9fdb6f4c5c39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGxheXN0YXRpb24lMjBwbHVzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["700+ Games", "Online Multiplayer", "Exclusive Discounts"],
    stock: 999,
    discount: 10,
    specifications: {
      "Subscription Length": "12 Months",
      Included:
        "Access to 700+ games, Online multiplayer, Exclusive content, Cloud storage",
      Platforms: "PS5, PS4",
    },
    availability: "in-stock",
    delivery: ["digital"],
  },
  {
    id: 3010,
    name: "Xbox Game Pass Ultimate 12-Month Membership",
    description:
      "Access to hundreds of high-quality games on console, PC, and cloud gaming",
    price: 420000,
    originalPrice: 480000,
    category: "Gaming & Entertainment",
    subcategory: "Gaming Subscriptions",
    brand: "Microsoft",
    rating: 4.8,
    ratingCount: 18765,
    images: [
      "https://images.unsplash.com/photo-1633613286848-e6aed8a1e9c1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8eGJveCUyMGdhbWUlMjBwYXNzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["100+ Games", "Day One Releases", "Xbox Live Gold"],
    stock: 999,
    discount: 13,
    specifications: {
      "Subscription Length": "12 Months",
      Included: "Access to 100+ games, Xbox Live Gold, EA Play, Cloud gaming",
      Platforms: "Xbox Series X|S, Xbox One, PC, Mobile",
    },
    availability: "in-stock",
    delivery: ["digital"],
  },
  {
    id: 3011,
    name: "Nintendo Switch Online + Expansion Pack 12-Month",
    description: "Online play, N64 & SEGA Genesis games, and exclusive offers",
    price: 350000,
    originalPrice: 400000,
    category: "Gaming & Entertainment",
    subcategory: "Gaming Subscriptions",
    brand: "Nintendo",
    rating: 4.3,
    ratingCount: 8765,
    images: [
      "https://images.unsplash.com/photo-1633613255040-15c0b1e6b6b4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmludGVuZG8lMjBzd2l0Y2glMjBvbmxpbmV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["N64 Games", "SEGA Genesis", "Online Play"],
    stock: 999,
    discount: 13,
    specifications: {
      "Subscription Length": "12 Months",
      Included:
        "Online play, NES & SNES games, N64 games, SEGA Genesis games, Cloud saves",
      Platforms: "Nintendo Switch",
    },
    availability: "in-stock",
    delivery: ["digital"],
  },
  {
    id: 3012,
    name: "Razer BlackWidow V4 Pro Mechanical Gaming Keyboard",
    description:
      "Mechanical gaming keyboard with Razer Yellow switches and multi-function digital dial",
    price: 380000,
    originalPrice: 420000,
    category: "Gaming & Entertainment",
    subcategory: "Gaming Peripherals",
    brand: "Razer",
    rating: 4.7,
    ratingCount: 3245,
    images: [
      "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmF6ZXIlMjBrZXlib2FyZHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Mechanical Switches", "RGB Lighting", "Ergonomic Design"],
    stock: 15,
    discount: 10,
    specifications: {
      "Switch Type": "Razer Yellow (Linear)",
      Backlighting: "Razer Chroma RGB",
      Connectivity: "USB-C, Bluetooth 5.0, 2.4GHz Wireless",
      Features:
        "Doubleshot ABS keycaps, Multi-function digital dial, USB passthrough",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3013,
    name: "Logitech G Pro X Superlight Wireless Gaming Mouse",
    description: "Ultra-lightweight wireless gaming mouse with HERO 25K sensor",
    price: 280000,
    originalPrice: 320000,
    category: "Gaming & Entertainment",
    subcategory: "Gaming Peripherals",
    brand: "Logitech",
    rating: 4.9,
    ratingCount: 7654,
    images: [
      "https://images.unsplash.com/photo-1617117810610-db42b5f3c4f2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bG9naXRlY2glMjBnJTIwcHJvJTIweHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Ultra-Lightweight", "Wireless", "25K DPI"],
    stock: 18,
    discount: 13,
    specifications: {
      Sensor: "HERO 25K",
      Weight: "Less than 63g",
      "Battery Life": "Up to 70 hours",
      Connectivity: "LIGHTSPEED Wireless, USB",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3014,
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    description:
      "Premium wireless noise-canceling headphones with 30-hour battery life",
    price: 850000,
    originalPrice: 899999,
    category: "Gaming & Entertainment",
    subcategory: "Audio",
    brand: "Sony",
    rating: 4.8,
    ratingCount: 10987,
    images: [
      "https://images.unsplash.com/photo-1654108518197-2226ebf9f8a7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c29ueSUyMHdoLTEwMDB4bTV8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Noise Cancelling", "30-Hour Battery", "Hi-Res Audio"],
    stock: 12,
    discount: 6,
    specifications: {
      "Noise Cancellation": "Yes",
      "Battery Life": "Up to 30 hours (NC on)",
      Wireless: "Bluetooth 5.2",
      Features: "Touch controls, Speak-to-chat, Multipoint connection",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 3015,
    name: "Elgato Stream Deck MK.2",
    description:
      "Studio controller with 15 customizable LCD keys for streamers and content creators",
    price: 320000,
    originalPrice: 350000,
    category: "Gaming & Entertainment",
    subcategory: "Streaming Gear",
    brand: "Elgato",
    rating: 4.8,
    ratingCount: 4321,
    images: [
      "https://images.unsplash.com/photo-1638803047183-206f44d2e7a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWxnYXRvJTIwc3RyZWFtJTIwZGVja3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["15 LCD Keys", "Customizable", "Plug and Play"],
    stock: 14,
    discount: 9,
    specifications: {
      Keys: "15 LCD keys with customizable icons",
      Compatibility: "Windows 10/11, macOS 10.15 or later",
      Connectivity: "USB-C",
      Features: "Multi-action support, Timer integration, Plugin support",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3016,
    name: "Nintendo Switch Sports (Physical Game)",
    description:
      "Sports game collection featuring tennis, bowling, soccer, and more",
    price: 180000,
    originalPrice: 200000,
    category: "Gaming & Entertainment",
    subcategory: "Games",
    brand: "Nintendo",
    rating: 4.5,
    ratingCount: 8765,
    images: [
      "https://images.unsplash.com/photo-1646933989538-9a4ac1c1c7f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bmludGVuZG8lMjBzd2l0Y2glMjBzcG9ydHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Family Friendly", "Motion Controls", "Local Multiplayer"],
    stock: 25,
    discount: 10,
    specifications: {
      Platform: "Nintendo Switch",
      Genre: "Sports",
      Players: "1-4 players",
      "Supported Play Modes": "TV mode, Tabletop mode, Handheld mode",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3017,
    name: "God of War Ragnarök (PS5)",
    description:
      "Action-adventure game following Kratos and Atreus on a mythic journey",
    price: 220000,
    originalPrice: 250000,
    category: "Gaming & Entertainment",
    subcategory: "Games",
    brand: "Sony",
    rating: 4.9,
    ratingCount: 15432,
    images: [
      "https://images.unsplash.com/photo-1667322460058-767adf7c7c93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z29kJTIwb2YlMjB3YXIlMjByYWduYXJva3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Exclusive", "4K HDR", "DualSense Enhanced"],
    stock: 28,
    discount: 12,
    specifications: {
      Platform: "PlayStation 5",
      Genre: "Action-Adventure",
      Players: "1 player",
      Features: "4K resolution, HDR, 3D Audio, Haptic feedback",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 3018,
    name: "Halo Infinite (Xbox Series X)",
    description:
      "First-person shooter featuring the Master Chief in an expansive campaign",
    price: 200000,
    originalPrice: 220000,
    category: "Gaming & Entertainment",
    subcategory: "Games",
    brand: "Xbox Game Studios",
    rating: 4.7,
    ratingCount: 13456,
    images: [
      "https://images.unsplash.com/photo-1638373228681-0b9d412c4a3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGFsbyUyMGluZmluaXRlfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["4K Ultra HD", "120 FPS", "Xbox Play Anywhere"],
    stock: 22,
    discount: 9,
    specifications: {
      Platform: "Xbox Series X|S, Xbox One, PC",
      Genre: "First-Person Shooter",
      Players: "1-24 players online",
      Features: "4K UHD, 120 FPS, Smart Delivery, Cross-platform play",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
  {
    id: 3019,
    name: "Elden Ring (PS5)",
    description:
      "Action RPG set in a vast open world created by Hidetaka Miyazaki and George R.R. Martin",
    price: 240000,
    originalPrice: 260000,
    category: "Gaming & Entertainment",
    subcategory: "Games",
    brand: "FromSoftware",
    rating: 4.9,
    ratingCount: 19876,
    images: [
      "https://images.unsplash.com/photo-1646933989538-9a4ac1c1c7f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWxkZW4lMjByaW5nfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Open World", "Souls-like", "Multiplayer"],
    stock: 16,
    discount: 8,
    specifications: {
      Platform: "PlayStation 5, PlayStation 4, Xbox Series X|S, Xbox One, PC",
      Genre: "Action RPG",
      Players: "1 player, Online play (1-4)",
      Features: "Seamless open world, Character customization, Dynamic weather",
    },
    availability: "in-stock",
    delivery: ["free", "same-day"],
  },
  {
    id: 3020,
    name: "Gaming Chair with Footrest and Lumbar Support",
    description:
      "Ergonomic gaming chair with adjustable armrests, reclining backrest, and retractable footrest",
    price: 650000,
    originalPrice: 750000,
    category: "Gaming & Entertainment",
    subcategory: "Gaming Furniture",
    brand: "Secretlab",
    rating: 4.8,
    ratingCount: 5432,
    images: [
      "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FtaW5nJTIwY2hhaXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    ],
    badges: ["Ergonomic", "Adjustable", "Premium Materials"],
    stock: 10,
    discount: 13,
    specifications: {
      Material: "Premium PU leather",
      "Weight Capacity": "130 kg",
      "Adjustable Features":
        "Armrests, Lumbar support, Reclining (85-165°), Seat height",
      Included: "Pillows (headrest & lumbar), Tilt mechanism, Aluminum base",
    },
    availability: "in-stock",
    delivery: ["free"],
  },
];

// ========== ENHANCED CATEGORIES DATA ==========
const categories = [
  {
    id: 1,
    name: "Electronics",
    description: "Latest gadgets and tech accessories",
    icon: "📱",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZWxlY3Ryb25pY3N8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 1, name: "Mobile Phones", productCount: 28 },
      { id: 2, name: "Laptops & Computers", productCount: 32 },
      { id: 3, name: "Televisions & Video", productCount: 18 },
      { id: 4, name: "Cameras", productCount: 15 },
      { id: 5, name: "Audio", productCount: 22 },
    ],
  },
  {
    id: 2,
    name: "Fashion & Apparel",
    description: "Trendy clothing for everyone",
    icon: "👕",
    image:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmFzaGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 6, name: "Men's Fashion", productCount: 45 },
      { id: 7, name: "Women's Fashion", productCount: 52 },
      { id: 8, name: "Kids' Fashion", productCount: 28 },
      { id: 9, name: "Accessories", productCount: 35 },
    ],
  },
  {
    id: 3,
    name: "Home & Kitchen",
    description: "Everything for your home",
    icon: "🏠",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aG9tZSUyMGludGVyaW9yfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 10, name: "Furniture", productCount: 25 },
      { id: 11, name: "Home Appliances", productCount: 32 },
      { id: 12, name: "Kitchenware", productCount: 40 },
      { id: 13, name: "Home Decor", productCount: 38 },
    ],
  },
  {
    id: 4,
    name: "Beauty & Personal Care",
    description: "Look and feel your best",
    icon: "🧴",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhdXR5fGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 14, name: "Makeup", productCount: 30 },
      { id: 15, name: "Skincare", productCount: 35 },
      { id: 16, name: "Hair Care", productCount: 28 },
      { id: 17, name: "Fragrances", productCount: 22 },
      { id: 18, name: "Personal Hygiene", productCount: 25 },
    ],
  },
  {
    id: 5,
    name: "Health & Wellness",
    description: "Products for a healthy lifestyle",
    icon: "🩺",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Zml0bmVzc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 19, name: "Vitamins & Supplements", productCount: 20 },
      { id: 20, name: "Medical Equipment", productCount: 15 },
      { id: 21, name: "Fitness Accessories", productCount: 25 },
      { id: 22, name: "Health Foods & Drinks", productCount: 18 },
    ],
  },
  {
    id: 6,
    name: "Baby, Kids & Toys",
    description: "Everything for your little ones",
    icon: "🧸",
    image:
      "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFieSUyMHRveXN8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 23, name: "Baby Essentials", productCount: 22 },
      { id: 24, name: "Toys & Games", productCount: 35 },
      { id: 25, name: "Kids Furniture", productCount: 18 },
    ],
  },
  {
    id: 7,
    name: "Automotive",
    description: "Car accessories and parts",
    icon: "🚗",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXV0b21vdGl2ZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 26, name: "Vehicle Accessories", productCount: 30 },
      { id: 27, name: "Motorcycle Accessories", productCount: 18 },
      { id: 28, name: "Car Electronics", productCount: 22 },
      { id: 29, name: "Vehicle Parts", productCount: 25 },
    ],
  },
  {
    id: 8,
    name: "Sports & Outdoors",
    description: "Gear for active lifestyles",
    icon: "🏋️",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3BvcnRzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 30, name: "Exercise & Fitness", productCount: 28 },
      { id: 31, name: "Outdoor Sports", productCount: 22 },
      { id: 32, name: "Team Sports", productCount: 18 },
      { id: 33, name: "Sportswear & Footwear", productCount: 35 },
    ],
  },
  {
    id: 9,
    name: "Books & Stationery",
    description: "Expand your knowledge",
    icon: "📚",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Ym9va3N8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 34, name: "Books", productCount: 45 },
      { id: 35, name: "Stationery", productCount: 38 },
    ],
  },
  {
    id: 10,
    name: "Groceries & Food",
    description: "Fresh and packaged foods",
    icon: "🍞",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JvY2VyaWVzfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 36, name: "Beverages", productCount: 28 },
      { id: 37, name: "Snacks", productCount: 35 },
      { id: 38, name: "Fresh Produce", productCount: 22 },
      { id: 39, name: "Cooking Essentials", productCount: 30 },
      { id: 40, name: "Packaged Foods", productCount: 25 },
    ],
  },
  {
    id: 11,
    name: "Pet Supplies",
    description: "Everything for your furry friends",
    icon: "🐶",
    image:
      "https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGV0JTIwc3VwcGxpZXN8ZW58MHx8MHx8fDA%3D%3D&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 41, name: "Pet Food", productCount: 22 },
      { id: 42, name: "Pet Grooming", productCount: 15 },
      { id: 43, name: "Pet Accessories", productCount: 20 },
    ],
  },
  {
    id: 12,
    name: "Gaming & Entertainment",
    description: "Next-level gaming experience",
    icon: "🎮",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FtaW5nfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60",
    subcategories: [
      { id: 44, name: "Consoles", productCount: 12 },
      { id: 45, name: "Games", productCount: 35 },
      { id: 46, name: "Gaming Accessories", productCount: 28 },
    ],
  },
];

// ========== DOM ELEMENTS ==========
const searchInput = document.getElementById("search-input");
const searchSuggestions = document.getElementById("search-suggestions");
const mobileSearchInput = document.getElementById("mobile-search-input");
const mobileSearchResults = document.getElementById("mobile-search-results");
const productsGrid = document.getElementById("products-grid");
const pagination = document.getElementById("pagination");
const sortSelect = document.getElementById("sort-select");
const viewToggleButtons = document.querySelectorAll(".view-toggle button");
const clearFiltersButton = document.getElementById("clear-filters");
const activeFiltersContainer = document.getElementById("active-filters");
const quickViewModal = document.getElementById("quick-view-modal");
const closeModalButton = document.getElementById("close-modal");
const cartIcon = document.getElementById("cart-icon");
const wishlistIcon = document.getElementById("wishlist-icon");
const cartCount = document.querySelector(".cart-count");
const wishlistCount = document.querySelector(".wishlist-count");
const mobileFilterBtn = document.getElementById("mobile-filter-btn");
const mobilePriceBtn = document.getElementById("mobile-price-btn");
const mobilePriceDropdown = document.getElementById("mobile-price-dropdown");
const filterSidebar = document.getElementById("filter-sidebar");
const priceRangeSelect = document.getElementById("price-range-select");
const priceRangeSelectMobile = document.getElementById(
  "price-range-select-mobile"
);
const modalLoading = document.getElementById("modal-loading");
const modalContent = document.getElementById("modal-content");
const breadcrumb = document.getElementById("breadcrumb");
const currentCategory = document.getElementById("current-category");
const categoryTitle = document.getElementById("category-title");
const resultsCount = document.getElementById("results-count");
const categoriesGrid = document.getElementById("categories-grid");
const mobileCategoriesScroll = document.getElementById(
  "mobile-categories-scroll"
);
const currentYear = document.getElementById("current-year");
const cartModal = document.getElementById("cart-modal");
const closeCartModal = document.getElementById("close-cart-modal");
const wishlistModal = document.getElementById("wishlist-modal");
const closeWishlistModal = document.getElementById("close-wishlist-modal");
const modalCartItems = document.getElementById("modal-cart-items");
const modalWishlistItems = document.getElementById("modal-wishlist-items");
const modalCartSubtotal = document.getElementById("modal-cart-subtotal");
const modalCartShipping = document.getElementById("modal-cart-shipping");
const modalCartTotal = document.getElementById("modal-cart-total");

// ========== STATE VARIABLES ==========
let currentPage = 1;
const productsPerPage = 12;
let filteredProducts = [...products];
let cart = [];
let wishlist = [];
let recentlyViewed = [];
let currentSelectedImageIndex = 0;
let hoverIntervals = {};

// ========== INITIALIZATION ==========
document.addEventListener("DOMContentLoaded", () => {
  renderCategories();
  renderProducts();
  setupEventListeners();
  updateCartAndWishlistCount();
  updateFilterCounts();
  currentYear.textContent = new Date().getFullYear();
});

// ========== EVENT LISTENERS SETUP ==========
function setupEventListeners() {
  // Search functionality
  searchInput.addEventListener("input", handleSearch);

  // Mobile search functionality
  mobileSearchInput.addEventListener("input", handleMobileSearch);

  // Sorting
  sortSelect.addEventListener("change", handleSortChange);

  // View toggle
  viewToggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      viewToggleButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      productsGrid.className = `products-grid ${button.dataset.view}-view`;
    });
  });

  // Filter functionality
  document.querySelectorAll(".filter-option input").forEach((input) => {
    input.addEventListener("change", handleFilterChange);
  });

  // Price range filtering
  if (priceRangeSelect) {
    priceRangeSelect.addEventListener("change", handleFilterChange);
  }
  if (priceRangeSelectMobile) {
    priceRangeSelectMobile.addEventListener("change", handleFilterChange);
  }

  // Clear filters
  clearFiltersButton.addEventListener("click", clearFilters);

  // Mobile filter button
  mobileFilterBtn.addEventListener("click", () => {
    filterSidebar.classList.toggle("active");
    mobileFilterBtn.classList.toggle("active");
  });

  // Mobile price button
  mobilePriceBtn.addEventListener("click", () => {
    mobilePriceDropdown.classList.toggle("active");
    mobilePriceBtn.classList.toggle("active");
  });

  // Close mobile price dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (
      !mobilePriceBtn.contains(e.target) &&
      !mobilePriceDropdown.contains(e.target)
    ) {
      mobilePriceDropdown.classList.remove("active");
      mobilePriceBtn.classList.remove("active");
    }
  });

  // Filter section toggle
  document.querySelectorAll(".filter-title").forEach((title) => {
    title.addEventListener("click", () => {
      const options = title.nextElementSibling;
      const icon = title.querySelector("i");

      options.classList.toggle("collapsed");

      if (options.classList.contains("collapsed")) {
        icon.className = "fas fa-chevron-down";
      } else {
        icon.className = "fas fa-chevron-up";
      }
    });
  });

  // Modals
  closeModalButton.addEventListener("click", () => {
    quickViewModal.classList.remove("active");
  });

  cartIcon.addEventListener("click", () => {
    cartModal.classList.add("active");
    renderCartModal();
  });

  wishlistIcon.addEventListener("click", () => {
    wishlistModal.classList.add("active");
    renderWishlistModal();
  });

  closeCartModal.addEventListener("click", () => {
    cartModal.classList.remove("active");
  });

  closeWishlistModal.addEventListener("click", () => {
    wishlistModal.classList.remove("active");
  });

  // Close modals when clicking outside
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      document.querySelectorAll(".modal-overlay").forEach((modal) => {
        modal.classList.remove("active");
      });
    }
  });

  // Close search suggestions when clicking outside
  document.addEventListener("click", (e) => {
    if (
      !searchInput.contains(e.target) &&
      !searchSuggestions.contains(e.target)
    ) {
      searchSuggestions.classList.remove("active");
    }

    if (
      !mobileSearchInput.contains(e.target) &&
      !mobileSearchResults.contains(e.target)
    ) {
      mobileSearchResults.classList.remove("active");
    }
  });

  // Close filter sidebar when clicking outside on mobile
  document.addEventListener("click", (e) => {
    if (
      window.innerWidth <= 1024 &&
      !filterSidebar.contains(e.target) &&
      !mobileFilterBtn.contains(e.target) &&
      filterSidebar.classList.contains("active")
    ) {
      filterSidebar.classList.remove("active");
      mobileFilterBtn.classList.remove("active");
    }
  });
}

// ========== CATEGORIES RENDERING ==========
function renderCategories() {
  // Clear existing content
  categoriesGrid.innerHTML = "";
  mobileCategoriesScroll.innerHTML = "";

  // Render desktop categories grid
  categories.forEach((category) => {
    const categoryCard = document.createElement("div");
    categoryCard.className = "category-card";

    categoryCard.innerHTML = `
                    <div class="category-image" style="background-image: url('${
                      category.image
                    }')"></div>
                    <div class="category-content">
                        <div>
                            <h3 class="category-name animated-gradient-text">${
                              category.name
                            }</h3>
                            <p class="category-description">${
                              category.description
                            }</p>
                        </div>
                        <div class="subcategories">
                            ${category.subcategories
                              .map(
                                (subcategory) =>
                                  `<div class="subcategory" data-category="${category.name}" data-subcategory="${subcategory.name}">${subcategory.name}</div>`
                              )
                              .join("")}
                        </div>
                    </div>
                `;

    categoriesGrid.appendChild(categoryCard);

    // Add click event to category card
    categoryCard.addEventListener("click", () => {
      filterProductsByCategory(category.name);
    });
  });

  // Render mobile categories scroll
  categories.forEach((category) => {
    const mobileCategoryItem = document.createElement("div");
    mobileCategoryItem.className = "mobile-category-item";

    mobileCategoryItem.innerHTML = `
                    <div class="mobile-category-icon">${category.icon}</div>
                    <div class="mobile-category-name">${category.name}</div>
                    <div class="mobile-category-count">${category.subcategories.reduce(
                      (total, sub) => total + sub.productCount,
                      0
                    )} items</div>
                `;

    mobileCategoriesScroll.appendChild(mobileCategoryItem);

    // Add click event to mobile category item
    mobileCategoryItem.addEventListener("click", () => {
      filterProductsByCategory(category.name);
    });
  });

  // Add event listeners to subcategories
  document.querySelectorAll(".subcategory").forEach((subcategory) => {
    subcategory.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent category card click event
      const category = e.target.dataset.category;
      const subcategoryName = e.target.dataset.subcategory;
      filterProductsBySubcategory(category, subcategoryName);
    });
  });
}

// ========== PRODUCTS FILTERING BY CATEGORY ==========
function filterProductsByCategory(categoryName) {
  // Update breadcrumb and category title
  currentCategory.textContent = categoryName;
  categoryTitle.textContent = categoryName;

  // Normalize the category name for comparison (case-insensitive and handle & vs 'and')
  const normalizedCategoryName = categoryName
    .toLowerCase()
    .replace(/&/g, "and")
    .trim();

  // Filter products by category (case-insensitive and handle & vs 'and')
  filteredProducts = products.filter((product) => {
    const normalizedProductCategory = product.category
      .toLowerCase()
      .replace(/&/g, "and")
      .trim();
    return normalizedProductCategory === normalizedCategoryName;
  });

  // Reset to first page
  currentPage = 1;

  // Render filtered products
  renderProducts();

  // Update results count
  updateResultsCount();

  // Scroll to products section with faster animation (0.5 seconds)
  const productsSection = document.querySelector(".products-section");
  productsSection.scrollIntoView({ behavior: "smooth", block: "start" });

  // Close filter sidebar on mobile
  if (window.innerWidth <= 1024) {
    filterSidebar.classList.remove("active");
    mobileFilterBtn.classList.remove("active");
  }
}

// Custom smooth scroll function with configurable duration
function smoothScrollTo(element, duration = 300) {
  const targetPosition =
    element.getBoundingClientRect().top + window.pageYOffset - 100; // 100px offset from top
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let start = null;

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = timestamp - start;
    const percentage = Math.min(progress / duration, 1);
    window.scrollTo(
      0,
      startPosition + distance * this.easeInOutQuad(percentage)
    );
    if (progress < duration) {
      window.requestAnimationFrame(step);
    }
  }

  // Easing function for smooth acceleration/deceleration
  step.easeInOutQuad = function (t) {
    return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
  };

  window.requestAnimationFrame(step);
}

// ========== PRODUCTS FILTERING BY SUBCATEGORY ==========
function filterProductsBySubcategory(categoryName, subcategoryName) {
  // Update breadcrumb and category title
  currentCategory.textContent = `${categoryName} > ${subcategoryName}`;
  categoryTitle.textContent = subcategoryName;

  // Filter products by subcategory
  filteredProducts = products.filter(
    (product) =>
      product.category === categoryName &&
      product.subcategory === subcategoryName
  );

  // Reset to first page
  currentPage = 1;

  // Render filtered products
  renderProducts();

  // Update results count
  updateResultsCount();

  // Ensure the products section is visible and scroll to it
  const productsSection = document.querySelector(".products-section");
  if (productsSection) {
    // First, make sure the section is visible (in case it was hidden)
    productsSection.style.display = "block";

    // Calculate the position to scroll to (top of products section minus header height)
    const header = document.querySelector("header");
    const headerHeight = header ? header.offsetHeight : 100;
    const targetPosition =
      productsSection.getBoundingClientRect().top +
      window.pageYOffset -
      headerHeight -
      20;

    // Scroll to the calculated position
    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });

    // Also ensure the products grid is visible
    const productsGrid = document.getElementById("products-grid");
    if (productsGrid) {
      productsGrid.style.display = "grid";
    }
  }

  // Close filter sidebar on mobile
  if (window.innerWidth <= 1024) {
    filterSidebar.classList.remove("active");
    mobileFilterBtn.classList.remove("active");
  }
}

// ========== RESULTS COUNT UPDATE ==========
function updateResultsCount() {
  const startIndex = (currentPage - 1) * productsPerPage + 1;
  const endIndex = Math.min(
    startIndex + productsPerPage - 1,
    filteredProducts.length
  );
  resultsCount.textContent = `Showing ${startIndex}-${endIndex} of ${filteredProducts.length} products`;
}

// ========== SEARCH FUNCTIONALITY ==========
function handleSearch() {
  const query = searchInput.value.toLowerCase();

  if (query.length < 2) {
    searchSuggestions.classList.remove("active");
    return;
  }

  const suggestions = products
    .filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query)
    )
    .slice(0, 5);

  renderSearchSuggestions(suggestions, query);
  searchSuggestions.classList.add("active");
}

function renderSearchSuggestions(suggestions, query) {
  searchSuggestions.innerHTML = "";

  if (suggestions.length === 0) {
    searchSuggestions.innerHTML =
      '<div class="suggestion-item">No products found</div>';
    return;
  }

  suggestions.forEach((product) => {
    const suggestionItem = document.createElement("div");
    suggestionItem.className = "suggestion-item";

    // Highlight the search query in the product name
    const name = product.name.replace(
      new RegExp(query, "gi"),
      (match) => `<span style="color: var(--accent-color);">${match}</span>`
    );

    suggestionItem.innerHTML = `
                    <img src="${product.images[0]}" alt="${product.name}">
                    <div>
                        <div>${name}</div>
                        <div style="font-size: 12px; color: var(--text-secondary);">UGX ${product.price.toLocaleString()}</div>
                    </div>
                `;

    suggestionItem.addEventListener("click", () => {
      searchInput.value = product.name;
      searchSuggestions.classList.remove("active");
      openQuickView(product.id);
    });

    searchSuggestions.appendChild(suggestionItem);
  });
}

// ========== MOBILE SEARCH FUNCTIONALITY ==========
function handleMobileSearch() {
  const query = mobileSearchInput.value.toLowerCase();

  if (query.length < 2) {
    mobileSearchResults.classList.remove("active");
    return;
  }

  const suggestions = products
    .filter(
      (product) =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query)
    )
    .slice(0, 5);

  renderMobileSearchSuggestions(suggestions, query);
  mobileSearchResults.classList.add("active");
}

function renderMobileSearchSuggestions(suggestions, query) {
  mobileSearchResults.innerHTML = "";

  if (suggestions.length === 0) {
    mobileSearchResults.innerHTML =
      '<div class="mobile-suggestion-item">No products found</div>';
    return;
  }

  suggestions.forEach((product) => {
    const suggestionItem = document.createElement("div");
    suggestionItem.className = "mobile-suggestion-item";

    // Highlight the search query in the product name
    const name = product.name.replace(
      new RegExp(query, "gi"),
      (match) => `<span style="color: var(--accent-color);">${match}</span>`
    );

    suggestionItem.innerHTML = `
                    <img src="${product.images[0]}" alt="${product.name}">
                    <div>
                        <div>${name}</div>
                        <div style="font-size: 12px; color: var(--text-secondary);">UGX ${product.price.toLocaleString()}</div>
                    </div>
                `;

    suggestionItem.addEventListener("click", () => {
      mobileSearchInput.value = product.name;
      mobileSearchResults.classList.remove("active");
      openQuickView(product.id);
    });

    mobileSearchResults.appendChild(suggestionItem);
  });
}

// ========== SORTING FUNCTIONALITY ==========
function handleSortChange() {
  const sortValue = sortSelect.value;

  switch (sortValue) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      // Assuming newer products have higher IDs
      filteredProducts.sort((a, b) => b.id - a.id);
      break;
    case "popular":
      filteredProducts.sort((a, b) => b.ratingCount - a.ratingCount);
      break;
    case "rating":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // Default sorting (recommended)
      filteredProducts = [...products];
      break;
  }

  currentPage = 1;
  renderProducts();
}

// ========== FILTERING FUNCTIONALITY ==========
function handleFilterChange() {
  const selectedBrands = getSelectedFilterValues("brand");
  const selectedRatings = getSelectedFilterValues("rating");
  const selectedDiscounts = getSelectedFilterValues("discount");
  const selectedAvailabilities = getSelectedFilterValues("availability");
  const selectedDeliveries = getSelectedFilterValues("delivery");
  const priceRange =
    (priceRangeSelect && priceRangeSelect.value) ||
    (priceRangeSelectMobile && priceRangeSelectMobile.value);

  filteredProducts = products.filter((product) => {
    // Brand filter
    if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
      return false;
    }

    // Rating filter
    if (selectedRatings.length > 0) {
      const minRating = Math.min(...selectedRatings.map((r) => parseInt(r)));
      if (product.rating < minRating) {
        return false;
      }
    }

    // Discount filter
    if (selectedDiscounts.length > 0) {
      const minDiscount = Math.min(
        ...selectedDiscounts.map((d) => parseInt(d))
      );
      if (product.discount < minDiscount) {
        return false;
      }
    }

    // Availability filter
    if (
      selectedAvailabilities.length > 0 &&
      !selectedAvailabilities.includes(product.availability)
    ) {
      return false;
    }

    // Delivery filter
    if (selectedDeliveries.length > 0) {
      let hasDelivery = false;
      selectedDeliveries.forEach((delivery) => {
        if (product.delivery && product.delivery.includes(delivery)) {
          hasDelivery = true;
        }
      });
      if (!hasDelivery) {
        return false;
      }
    }

    // Price range filter
    if (priceRange) {
      const [min, max] = priceRange.split("-").map(Number);
      if (product.price < min || product.price > max) {
        return false;
      }
    }

    return true;
  });

  // Update breadcrumb and category title based on active filters
  updateBreadcrumb(selectedBrands);

  // Close filter sidebar on mobile after applying filter
  if (window.innerWidth <= 1024) {
    filterSidebar.classList.remove("active");
    mobileFilterBtn.classList.remove("active");
    mobilePriceDropdown?.classList.remove("active");
    mobilePriceBtn?.classList.remove("active");
  }

  updateActiveFilters();
  currentPage = 1;
  renderProducts();
}

function getSelectedFilterValues(filterType) {
  const inputs = document.querySelectorAll(
    `input[data-filter="${filterType}"]:checked`
  );
  return Array.from(inputs).map((input) => input.value);
}

function updateActiveFilters() {
  activeFiltersContainer.innerHTML = "";

  const selectedBrands = getSelectedFilterValues("brand");
  const selectedRatings = getSelectedFilterValues("rating");
  const selectedDiscounts = getSelectedFilterValues("discount");
  const selectedAvailabilities = getSelectedFilterValues("availability");
  const selectedDeliveries = getSelectedFilterValues("delivery");
  const priceRange =
    (priceRangeSelect && priceRangeSelect.value) ||
    (priceRangeSelectMobile && priceRangeSelectMobile.value);

  // Add brand filters
  selectedBrands.forEach((brand) => {
    const filterChip = document.createElement("div");
    filterChip.className = "active-filter";
    filterChip.innerHTML = `
                    ${brand}
                    <span class="remove-filter" data-filter="brand" data-value="${brand}">&times;</span>
                `;
    activeFiltersContainer.appendChild(filterChip);
  });

  // Add rating filters
  selectedRatings.forEach((rating) => {
    const filterChip = document.createElement("div");
    filterChip.className = "active-filter";
    filterChip.innerHTML = `
                    ${rating} Stars & Up
                    <span class="remove-filter" data-filter="rating" data-value="${rating}">&times;</span>
                `;
    activeFiltersContainer.appendChild(filterChip);
  });

  // Add discount filters
  selectedDiscounts.forEach((discount) => {
    const filterChip = document.createElement("div");
    filterChip.className = "active-filter";
    filterChip.innerHTML = `
                    ${discount}% off or more
                    <span class="remove-filter" data-filter="discount" data-value="${discount}">&times;</span>
                `;
    activeFiltersContainer.appendChild(filterChip);
  });

  // Add availability filters
  selectedAvailabilities.forEach((availability) => {
    const displayText =
      availability === "in-stock" ? "In Stock" : "Out of Stock";
    const filterChip = document.createElement("div");
    filterChip.className = "active-filter";
    filterChip.innerHTML = `
                    ${displayText}
                    <span class="remove-filter" data-filter="availability" data-value="${availability}">&times;</span>
                `;
    activeFiltersContainer.appendChild(filterChip);
  });

  // Add delivery filters
  selectedDeliveries.forEach((delivery) => {
    const displayText =
      delivery === "free"
        ? "Free Delivery"
        : delivery === "same-day"
        ? "Same Day Delivery"
        : "Next Day Delivery";
    const filterChip = document.createElement("div");
    filterChip.className = "active-filter";
    filterChip.innerHTML = `
                    ${displayText}
                    <span class="remove-filter" data-filter="delivery" data-value="${delivery}">&times;</span>
                `;
    activeFiltersContainer.appendChild(filterChip);
  });

  // Add price range filter
  if (priceRange) {
    const [min, max] = priceRange.split("-").map(Number);
    const filterChip = document.createElement("div");
    filterChip.className = "active-filter";
    filterChip.innerHTML = `
                    UGX ${min.toLocaleString()} - UGX ${
      max === 999999999 ? "∞" : max.toLocaleString()
    }
                    <span class="remove-filter" data-filter="price">&times;</span>
                `;
    activeFiltersContainer.appendChild(filterChip);
  }

  // Add event listeners to remove buttons
  document.querySelectorAll(".remove-filter").forEach((button) => {
    button.addEventListener("click", (e) => {
      const filterType = e.target.dataset.filter;
      const value = e.target.dataset.value;

      if (filterType === "price") {
        if (priceRangeSelect) priceRangeSelect.value = "";
        if (priceRangeSelectMobile) priceRangeSelectMobile.value = "";
      } else {
        const input = document.querySelector(
          `input[data-filter="${filterType}"][value="${value}"]`
        );
        if (input) input.checked = false;
      }

      handleFilterChange();
    });
  });
}

function clearFilters() {
  document.querySelectorAll(".filter-option input").forEach((input) => {
    input.checked = false;
  });

  if (priceRangeSelect) priceRangeSelect.value = "";
  if (priceRangeSelectMobile) priceRangeSelectMobile.value = "";

  filteredProducts = [...products];
  currentPage = 1;
  renderProducts();
  updateActiveFilters();
  updateBreadcrumb([]);
}

function updateBreadcrumb(selectedBrands) {
  if (selectedBrands.length === 1) {
    const brand = selectedBrands[0];
    currentCategory.textContent = `${brand} Products`;
    categoryTitle.textContent = `${brand} Products`;
  } else if (selectedBrands.length > 1) {
    currentCategory.textContent = "Multiple Brands";
    categoryTitle.textContent = "Multiple Brands";
  } else {
    currentCategory.textContent = "All Products";
    categoryTitle.textContent = "All Products";
  }

  // Update results count
  updateResultsCount();
}

function updateFilterCounts() {
  // This function would be called when products are updated in a real application
  // For now, we'll keep the static counts
}

// ========== PRODUCTS RENDERING ==========
function renderProducts() {
  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;
  const productsToShow = filteredProducts.slice(startIndex, endIndex);

  productsGrid.innerHTML = "";

  if (productsToShow.length === 0) {
    productsGrid.innerHTML =
      '<div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-secondary);">No products found matching your criteria.</div>';
    pagination.innerHTML = "";
    return;
  }

  productsToShow.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.className = "product-card";

    const discount = product.originalPrice
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

    productCard.innerHTML = `
                    <div class="product-image" data-id="${product.id}">
                        <img src="${product.images[0]}" alt="${product.name}">
                        <div class="product-badges">
                            ${
                              product.badges && Array.isArray(product.badges)
                                ? product.badges
                                    .map(
                                      (badge) =>
                                        `<span class="badge badge-${badge
                                          .toLowerCase()
                                          .replace(" ", "-")}">${badge}</span>`
                                    )
                                    .join("")
                                : ""
                            }
                        </div>
                        <div class="product-actions">
                            <button class="action-btn wishlist-btn" data-id="${
                              product.id
                            }">
                                <i class="${
                                  wishlist.find((p) => p.id === product.id)
                                    ? "fas"
                                    : "far"
                                } fa-heart"></i>
                            </button>
                            <button class="action-btn quick-view-btn" data-id="${
                              product.id
                            }">
                                <i class="far fa-eye"></i>
                            </button>
                        </div>
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <p class="product-description">${
                          product.description
                        }</p>
                        <div class="product-price">
                            <span class="current-price">UGX ${product.price.toLocaleString()}</span>
                            ${
                              product.originalPrice
                                ? `<span class="original-price">UGX ${product.originalPrice.toLocaleString()}</span>`
                                : ""
                            }
                            ${
                              discount > 0
                                ? `<span class="discount">${discount}% OFF</span>`
                                : ""
                            }
                        </div>
                        <div class="product-rating">
                            <span class="stars">${"★".repeat(
                              Math.floor(product.rating)
                            )}${"☆".repeat(
      5 - Math.floor(product.rating)
    )}</span>
                            <span class="rating-count">(${
                              product.ratingCount
                            })</span>
                        </div>
                        <div class="product-footer">
                            <button class="add-to-cart" data-id="${product.id}">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                            <button class="quick-view" data-id="${product.id}">
                                <i class="far fa-eye"></i>
                            </button>
                        </div>
                    </div>
                `;

    productsGrid.appendChild(productCard);
  });

  // Add event listeners to product buttons
  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", (e) => {
      const productId = parseInt(e.target.closest("button").dataset.id);
      addToCart(productId);
    });
  });

  document.querySelectorAll(".wishlist-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      const productId = parseInt(e.target.closest("button").dataset.id);
      toggleWishlist(productId);
    });
  });

  document
    .querySelectorAll(".quick-view-btn, .quick-view, .product-image")
    .forEach((element) => {
      element.addEventListener("click", (e) => {
        const productId = parseInt(e.target.closest("[data-id]").dataset.id);
        openQuickView(productId);
      });
    });

  // Set up image hover effect for desktop
  if (window.innerWidth > 768) {
    document.querySelectorAll(".product-card").forEach((card) => {
      const image = card.querySelector(".product-image img");
      const productId = parseInt(card.querySelector(".add-to-cart").dataset.id);
      const product = products.find((p) => p.id === productId);

      if (product && product.images.length > 1) {
        let currentImageIndex = 0;

        card.addEventListener("mouseenter", () => {
          // Clear any existing interval for this product
          if (hoverIntervals[productId]) {
            clearInterval(hoverIntervals[productId]);
          }

          // Start a new interval with 300ms interval (faster)
          hoverIntervals[productId] = setInterval(() => {
            currentImageIndex = (currentImageIndex + 1) % product.images.length;
            image.src = product.images[currentImageIndex];
          }, 300);
        });

        card.addEventListener("mouseleave", () => {
          // Clear the interval when mouse leaves
          if (hoverIntervals[productId]) {
            clearInterval(hoverIntervals[productId]);
          }
          image.src = product.images[0];
        });
      }
    });
  }

  renderPagination();
}

// ========== PAGINATION ==========
function renderPagination() {
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (totalPages <= 1) {
    pagination.innerHTML = "";
    return;
  }

  let paginationHTML = "";

  // Previous button
  if (currentPage > 1) {
    paginationHTML += `<button class="page-prev" data-page="${
      currentPage - 1
    }"><i class="fas fa-chevron-left"></i></button>`;
  }

  // Page numbers
  for (let i = 1; i <= totalPages; i++) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - 1 && i <= currentPage + 1)
    ) {
      paginationHTML += `<button class="page-number ${
        i === currentPage ? "active" : ""
      }" data-page="${i}">${i}</button>`;
    } else if (i === currentPage - 2 || i === currentPage + 2) {
      paginationHTML += `<span>...</span>`;
    }
  }

  // Next button
  if (currentPage < totalPages) {
    paginationHTML += `<button class="page-next" data-page="${
      currentPage + 1
    }"><i class="fas fa-chevron-right"></i></button>`;
  }

  pagination.innerHTML = paginationHTML;

  // Add event listeners to pagination buttons
  pagination.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      currentPage = parseInt(button.dataset.page);
      renderProducts();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

// ========== CART AND WISHLIST FUNCTIONALITY ==========
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      ...product,
      quantity: 1,
    });
  }

  updateCartAndWishlistCount();

  // Show confirmation message
  const button = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
  if (button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Added to cart';
    button.classList.add("confirmed");

    setTimeout(() => {
      button.innerHTML = originalText;
      button.classList.remove("confirmed");
    }, 2000);
  }
}

function toggleWishlist(productId) {
  const product = products.find((p) => p.id === productId);
  const existingIndex = wishlist.findIndex((item) => item.id === productId);

  if (existingIndex !== -1) {
    wishlist.splice(existingIndex, 1);
  } else {
    wishlist.push({
      ...product,
    });
  }

  updateCartAndWishlistCount();

  // Update wishlist button appearance
  const wishlistBtns = document.querySelectorAll(
    `.wishlist-btn[data-id="${productId}"]`
  );
  wishlistBtns.forEach((btn) => {
    const icon = btn.querySelector("i");
    if (existingIndex !== -1) {
      icon.className = "far fa-heart";
    } else {
      icon.className = "fas fa-heart";
      icon.style.color = "var(--accent-color)";
    }
  });
}

function updateCartAndWishlistCount() {
  const cartTotal = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishlistTotal = wishlist.length;

  cartCount.textContent = cartTotal;
  wishlistCount.textContent = wishlistTotal;

  // Hide counts when they are 0
  if (cartTotal === 0) {
    cartCount.style.display = "none";
  } else {
    cartCount.style.display = "flex";
  }

  if (wishlistTotal === 0) {
    wishlistCount.style.display = "none";
  } else {
    wishlistCount.style.display = "flex";
  }
}

// ========== CART MODAL FUNCTIONALITY ==========
function renderCartModal() {
  modalCartItems.innerHTML = "";

  if (cart.length === 0) {
    modalCartItems.innerHTML =
      '<div style="text-align: center; padding: 40px; color: var(--text-secondary);">Your cart is empty</div>';
    modalCartSubtotal.textContent = "UGX 0";
    modalCartShipping.textContent = "UGX 0";
    modalCartTotal.textContent = "UGX 0";
    return;
  }

  cart.forEach((item) => {
    const cartItem = document.createElement("div");
    cartItem.className = "modal-item";

    cartItem.innerHTML = `
                    <img src="${item.images[0]}" alt="${
      item.name
    }" class="modal-item-image">
                    <div class="modal-item-details">
                        <div class="modal-item-name">${item.name}</div>
                        <div class="modal-item-price">UGX ${item.price.toLocaleString()}</div>
                        <div class="modal-item-quantity">
                            <button class="quantity-btn decrease-btn" data-id="${
                              item.id
                            }">-</button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn increase-btn" data-id="${
                              item.id
                            }">+</button>
                        </div>
                    </div>
                    <button class="modal-item-remove" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                `;

    modalCartItems.appendChild(cartItem);
  });

  // Add event listeners to cart items
  modalCartItems.querySelectorAll(".decrease-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      const productId = parseInt(e.target.dataset.id);
      updateCartItemQuantity(productId, -1);
    });
  });

  modalCartItems.querySelectorAll(".increase-btn").forEach((button) => {
    button.addEventListener("click", (e) => {
      const productId = parseInt(e.target.dataset.id);
      updateCartItemQuantity(productId, 1);
    });
  });

  modalCartItems.querySelectorAll(".modal-item-remove").forEach((button) => {
    button.addEventListener("click", (e) => {
      const productId = parseInt(e.target.closest("button").dataset.id);
      removeFromCart(productId);
    });
  });

  updateCartTotals();
}

function updateCartItemQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartAndWishlistCount();
      renderCartModal();
    }
  }
}

function removeFromCart(productId) {
  const itemIndex = cart.findIndex((item) => item.id === productId);
  if (itemIndex !== -1) {
    cart.splice(itemIndex, 1);
    updateCartAndWishlistCount();
    renderCartModal();
  }
}

function updateCartTotals() {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 200000 ? 0 : 10000;
  const total = subtotal + shipping;

  modalCartSubtotal.textContent = `UGX ${subtotal.toLocaleString()}`;
  modalCartShipping.textContent = `UGX ${shipping.toLocaleString()}`;
  modalCartTotal.textContent = `UGX ${total.toLocaleString()}`;
}

// ========== WISHLIST MODAL FUNCTIONALITY ==========
function renderWishlistModal() {
  modalWishlistItems.innerHTML = "";

  if (wishlist.length === 0) {
    modalWishlistItems.innerHTML =
      '<div style="text-align: center; padding: 40px; color: var(--text-secondary);">Your wishlist is empty</div>';
    return;
  }

  wishlist.forEach((item) => {
    const wishlistItem = document.createElement("div");
    wishlistItem.className = "wishlist-item";

    wishlistItem.innerHTML = `
                    <img src="${item.images[0]}" alt="${
      item.name
    }" class="wishlist-item-image">
                    <div class="wishlist-item-details">
                        <div class="wishlist-item-name">${item.name}</div>
                        <div class="wishlist-item-price">UGX ${item.price.toLocaleString()}</div>
                        <div class="wishlist-item-actions">
                            <button class="wishlist-add-to-cart" data-id="${
                              item.id
                            }">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                            <button class="wishlist-remove" data-id="${
                              item.id
                            }">
                                <i class="fas fa-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                `;

    modalWishlistItems.appendChild(wishlistItem);
  });

  // Add event listeners to wishlist items
  modalWishlistItems
    .querySelectorAll(".wishlist-add-to-cart")
    .forEach((button) => {
      button.addEventListener("click", (e) => {
        const productId = parseInt(e.target.closest("button").dataset.id);
        addToCart(productId);
        wishlistModal.classList.remove("active");
      });
    });

  modalWishlistItems.querySelectorAll(".wishlist-remove").forEach((button) => {
    button.addEventListener("click", (e) => {
      const productId = parseInt(e.target.closest("button").dataset.id);
      toggleWishlist(productId);
      renderWishlistModal();
    });
  });
}

// ========== QUICK VIEW MODAL ==========
function openQuickView(productId) {
  // Show loading spinner
  modalLoading.style.display = "block";
  modalContent.style.display = "none";
  quickViewModal.classList.add("active");

  // Simulate loading delay
  setTimeout(() => {
    // First try to find the product in filteredProducts, fall back to main products array
    let product =
      filteredProducts.find((p) => p.id === productId) ||
      products.find((p) => p.id === productId);

    if (!product) {
      console.error("Product not found with ID:", productId);
      quickViewModal.classList.remove("active");
      return;
    }

    // Add to recently viewed
    if (!recentlyViewed.find((p) => p.id === productId)) {
      recentlyViewed.unshift(product);
      // Keep only last 5 recently viewed
      if (recentlyViewed.length > 5) {
        recentlyViewed.pop();
      }
    }

    const discount = product.originalPrice
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100
        )
      : 0;

    // Get related products (same category, excluding current product)
    const relatedProducts = filteredProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .concat(
        products.filter(
          (p) =>
            p.category === product.category &&
            p.id !== product.id &&
            !filteredProducts.some((fp) => fp.id === p.id)
        )
      )
      .slice(0, 4);

    modalContent.innerHTML = `
                    <div class="modal-image-section">
                        <img src="${product.images[0]}" alt="${
      product.name
    }" class="modal-main-image" id="modal-main-image">
                        <div class="modal-image-thumbnails">
                            ${product.images
                              .map(
                                (img, index) => `
                                      <img src="${img}" alt="${
                                  product.name
                                }" class="modal-thumbnail ${
                                  index === 0 ? "active" : ""
                                }" data-index="${index}">
                                  `
                              )
                              .join("")}
                        </div>
                    </div>
                    <div class="modal-details-section">
                        <h2 class="modal-product-name">${product.name}</h2>
                        <div class="modal-product-rating">
                            <span class="stars">${"★".repeat(
                              Math.floor(product.rating)
                            )}${"☆".repeat(
      5 - Math.floor(product.rating)
    )}</span>
                            <span class="rating-count">${product.rating} (${
      product.ratingCount
    } reviews)</span>
                        </div>
                        <div class="modal-product-price">UGX ${product.price.toLocaleString()}
                            ${
                              product.originalPrice
                                ? `<span style="text-decoration: line-through; color: var(--text-secondary); margin-left: 10px;">UGX ${product.originalPrice.toLocaleString()}</span>`
                                : ""
                            }
                            ${
                              discount > 0
                                ? `<span style="color: #ff4d4d; margin-left: 10px;">${discount}% OFF</span>`
                                : ""
                            }
                        </div>
                        <p class="modal-product-description">${
                          product.description
                        }</p>

                        <div class="modal-specifications">
                            <h3>Specifications</h3>
                            <ul class="spec-list">
                                ${
                                  product.specifications
                                    ? Object.entries(product.specifications)
                                        .map(
                                          ([key, value]) => `
                                              <li>
                                                  <span class="spec-name">${key}:</span>
                                                  <span class="spec-value">${value}</span>
                                              </li>
                                          `
                                        )
                                        .join("")
                                    : `
                                      ${
                                        product.brand
                                          ? `<li><span class="spec-name">Brand:</span> <span class="spec-value">${product.brand}</span></li>`
                                          : ""
                                      }
                                      ${
                                        product.size
                                          ? `<li><span class="spec-name">Size:</span> <span class="spec-value">${product.size}</span></li>`
                                          : ""
                                      }
                                      ${
                                        product.weight
                                          ? `<li><span class="spec-name">Weight:</span> <span class="spec-value">${product.weight}</span></li>`
                                          : ""
                                      }
                                      ${
                                        product.origin
                                          ? `<li><span class="spec-name">Origin:</span> <span class="spec-value">${product.origin}</span></li>`
                                          : ""
                                      }
                                  `
                                }
                            </ul>
                        </div>

                        <div class="modal-actions">
                            <button class="modal-add-to-cart" data-id="${
                              product.id
                            }">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                            <button class="wishlist-btn-modal" data-id="${
                              product.id
                            }">
                                <i class="${
                                  wishlist.find((p) => p.id === productId)
                                    ? "fas"
                                    : "far"
                                } fa-heart"></i>
                            </button>
                        </div>

                        <div class="modal-contact-buttons">
                            <button class="whatsapp-btn" onclick="window.open('https://wa.me/256775506426?text=Hi, I am interested in ${encodeURIComponent(
                              product.name
                            )}', '_blank')">
                                <i class="fab fa-whatsapp"></i> WhatsApp
                            </button>
                            <button class="call-btn" onclick="window.open('tel:0775506426', '_blank')">
                                <i class="fas fa-phone"></i> Call 0775506426
                            </button>
                        </div>

                        ${
                          relatedProducts.length > 0
                            ? `
                        <div class="modal-related-products">
                            <h3>Related Products</h3>
                            <div class="related-products-scroll">
                                ${relatedProducts
                                  .map(
                                    (relatedProduct) => `
                                          <div class="related-product-card" data-id="${
                                            relatedProduct.id
                                          }">
                                              <div class="related-product-image">
                                                  <img src="${
                                                    relatedProduct.images[0]
                                                  }" alt="${
                                      relatedProduct.name
                                    }">
                                              </div>
                                              <div class="related-product-info">
                                                  <div class="related-product-name">${
                                                    relatedProduct.name
                                                  }</div>
                                                  <div class="related-product-price">UGX ${relatedProduct.price.toLocaleString()}</div>
                                              </div>
                                          </div>
                                      `
                                  )
                                  .join("")}
                            </div>
                        </div>
                        `
                            : ""
                        }

                        ${
                          recentlyViewed.length > 0
                            ? `
                        <div class="modal-recently-viewed">
                            <h3>Recently Viewed</h3>
                            <div class="recently-viewed-scroll">
                                ${recentlyViewed
                                  .map(
                                    (recentProduct) => `
                                          <div class="recently-viewed-card" data-id="${
                                            recentProduct.id
                                          }">
                                              <div class="recently-viewed-image">
                                                  <img src="${
                                                    recentProduct.images[0]
                                                  }" alt="${
                                      recentProduct.name
                                    }">
                                              </div>
                                              <div class="recently-viewed-info">
                                                  <div class="recently-viewed-name">${
                                                    recentProduct.name
                                                  }</div>
                                                  <div class="recently-viewed-price">UGX ${recentProduct.price.toLocaleString()}</div>
                                              </div>
                                          </div>
                                      `
                                  )
                                  .join("")}
                            </div>
                        </div>
                        `
                            : ""
                        }
                    </div>
                `;

    // Hide loading spinner and show content
    modalLoading.style.display = "none";
    modalContent.style.display = "flex";

    // Reset selected image index
    currentSelectedImageIndex = 0;

    // Add event listeners to modal elements
    // Thumbnail images
    modalContent.querySelectorAll(".modal-thumbnail").forEach((thumb) => {
      thumb.addEventListener("click", () => {
        const index = parseInt(thumb.dataset.index);
        currentSelectedImageIndex = index;
        modalContent.querySelector("#modal-main-image").src =
          product.images[index];

        // Update active thumbnail
        modalContent
          .querySelectorAll(".modal-thumbnail")
          .forEach((t) => t.classList.remove("active"));
        thumb.classList.add("active");
      });
    });

    // Add to cart button
    modalContent
      .querySelector(".modal-add-to-cart")
      .addEventListener("click", () => {
        const button = modalContent.querySelector(".modal-add-to-cart");

        addToCart(productId);

        // Visual feedback
        button.innerHTML = `<i class="fas fa-check"></i> Added to Cart`;
        button.classList.add("added-to-cart");

        // Disable temporarily to prevent multiple clicks
        button.disabled = true;

        // Revert after 2.5 seconds
        setTimeout(() => {
          button.innerHTML = `<i class="fas fa-shopping-cart"></i> Add to Cart`;
          button.classList.remove("added-to-cart");
          button.disabled = false;
        }, 2500);
      });

    // Wishlist button
    modalContent
      .querySelector(".wishlist-btn-modal")
      .addEventListener("click", () => {
        toggleWishlist(productId);
        const icon = modalContent.querySelector(".wishlist-btn-modal i");
        if (wishlist.find((p) => p.id === productId)) {
          icon.className = "fas fa-heart";
          icon.style.color = "var(--accent-color)";
        } else {
          icon.className = "far fa-heart";
          icon.style.color = "";
        }
      });

    // Related products
    modalContent
      .querySelectorAll(".related-product-card, .recently-viewed-card")
      .forEach((card) => {
        card.addEventListener("click", () => {
          const relatedProductId = parseInt(card.dataset.id);
          openQuickView(relatedProductId);
        });
      });
  }, 500);
}
