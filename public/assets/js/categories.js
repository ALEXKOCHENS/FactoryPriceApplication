// Categories Page JavaScript with Products and Enhanced Functionality

// Sample product data for each category (10 products per category)
const categoryProducts = {
  electronics: [
    { id: 1, name: 'MacBook Pro 16"', category: 'Electronics', subcategory: 'Laptops', price: 8750000, originalPrice: 10000000, rating: 5, discount: 12, images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600'], badges: ['Sale', 'Hot'], inStock: true },
    { id: 2, name: 'iPhone 15 Pro Max', category: 'Electronics', subcategory: 'Phones', price: 5250000, originalPrice: 6000000, rating: 5, discount: 12, images: ['https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=600'], badges: ['New'], inStock: true },
    { id: 3, name: 'Samsung Galaxy S24 Ultra', category: 'Electronics', subcategory: 'Phones', price: 4500000, originalPrice: 5200000, rating: 4.5, discount: 13, images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600'], badges: ['Sale'], inStock: true },
    { id: 4, name: 'iPad Pro 12.9"', category: 'Electronics', subcategory: 'Tablets', price: 3750000, originalPrice: 4500000, rating: 5, discount: 17, images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600'], badges: ['Hot'], inStock: true },
    { id: 5, name: 'Sony WH-1000XM5', category: 'Electronics', subcategory: 'Accessories', price: 1500000, originalPrice: 1800000, rating: 5, discount: 17, images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600'], badges: ['Sale'], inStock: true },
    { id: 6, name: 'Dell XPS 15', category: 'Electronics', subcategory: 'Laptops', price: 6500000, originalPrice: 7500000, rating: 4.5, discount: 13, images: ['https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600'], badges: [], inStock: true },
    { id: 7, name: 'Apple Watch Series 9', category: 'Electronics', subcategory: 'Accessories', price: 1875000, originalPrice: 2250000, rating: 5, discount: 17, images: ['https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600'], badges: ['New'], inStock: true },
    { id: 8, name: 'Samsung 4K Smart TV 55"', category: 'Electronics', subcategory: 'TVs', price: 2625000, originalPrice: 3000000, rating: 4.5, discount: 12, images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600'], badges: ['Hot'], inStock: true },
    { id: 9, name: 'Canon EOS R6', category: 'Electronics', subcategory: 'Cameras', price: 9375000, originalPrice: 11250000, rating: 5, discount: 17, images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600'], badges: ['Sale'], inStock: true },
    { id: 10, name: 'Bose SoundLink Speaker', category: 'Electronics', subcategory: 'Accessories', price: 750000, originalPrice: 900000, rating: 4.5, discount: 17, images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600'], badges: [], inStock: true }
  ],
  fashion: [
    { id: 11, name: 'Nike Air Max 270', category: 'Fashion', subcategory: 'Shoes', price: 525000, originalPrice: 750000, rating: 5, discount: 30, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'], badges: ['Sale'], inStock: true },
    { id: 12, name: 'Levi\'s 501 Original Jeans', category: 'Fashion', subcategory: 'Clothing', price: 262500, originalPrice: 375000, rating: 4.5, discount: 30, images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600'], badges: [], inStock: true },
    { id: 13, name: 'Adidas Ultraboost', category: 'Fashion', subcategory: 'Shoes', price: 600000, originalPrice: 750000, rating: 5, discount: 20, images: ['https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600'], badges: ['Hot'], inStock: true },
    { id: 14, name: 'Ray-Ban Aviator Sunglasses', category: 'Fashion', subcategory: 'Accessories', price: 375000, originalPrice: 525000, rating: 5, discount: 29, images: ['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600'], badges: [], inStock: true },
    { id: 15, name: 'Tommy Hilfiger Polo Shirt', category: 'Fashion', subcategory: 'Clothing', price: 187500, originalPrice: 262500, rating: 4.5, discount: 29, images: ['https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600'], badges: ['New'], inStock: true },
    { id: 16, name: 'Michael Kors Handbag', category: 'Fashion', subcategory: 'Bags', price: 937500, originalPrice: 1312500, rating: 5, discount: 29, images: ['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600'], badges: ['Sale'], inStock: true },
    { id: 17, name: 'Calvin Klein Dress Shirt', category: 'Fashion', subcategory: 'Clothing', price: 225000, originalPrice: 300000, rating: 4.5, discount: 25, images: ['https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600'], badges: [], inStock: true },
    { id: 18, name: 'Puma Running Shorts', category: 'Fashion', subcategory: 'Clothing', price: 112500, originalPrice: 150000, rating: 4, discount: 25, images: ['https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=600'], badges: [], inStock: true },
    { id: 19, name: 'Fossil Leather Watch', category: 'Fashion', subcategory: 'Accessories', price: 562500, originalPrice: 750000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600'], badges: ['Hot'], inStock: true },
    { id: 20, name: 'North Face Jacket', category: 'Fashion', subcategory: 'Clothing', price: 750000, originalPrice: 1000000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600'], badges: ['Sale'], inStock: true }
  ],
  home: [
    { id: 21, name: 'Modern Sofa Set', category: 'Home', subcategory: 'Furniture', price: 3750000, originalPrice: 5000000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600'], badges: ['Sale'], inStock: true },
    { id: 22, name: 'Dining Table Set', category: 'Home', subcategory: 'Furniture', price: 2625000, originalPrice: 3750000, rating: 4.5, discount: 30, images: ['https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600'], badges: [], inStock: true },
    { id: 23, name: 'Queen Size Bed Frame', category: 'Home', subcategory: 'Furniture', price: 1875000, originalPrice: 2625000, rating: 5, discount: 29, images: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600'], badges: ['Hot'], inStock: true },
    { id: 24, name: 'Kitchen Appliance Set', category: 'Home', subcategory: 'Kitchen', price: 1312500, originalPrice: 1875000, rating: 4.5, discount: 30, images: ['https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600'], badges: [], inStock: true },
    { id: 25, name: 'Wall Art Canvas Set', category: 'Home', subcategory: 'Decor', price: 262500, originalPrice: 375000, rating: 4, discount: 30, images: ['https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=600'], badges: ['New'], inStock: true },
    { id: 26, name: 'Garden Tool Set', category: 'Home', subcategory: 'Outdoor', price: 375000, originalPrice: 525000, rating: 4.5, discount: 29, images: ['https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600'], badges: [], inStock: true },
    { id: 27, name: 'Luxury Bedding Set', category: 'Home', subcategory: 'Decor', price: 562500, originalPrice: 750000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600'], badges: ['Sale'], inStock: true },
    { id: 28, name: 'Coffee Maker Deluxe', category: 'Home', subcategory: 'Kitchen', price: 450000, originalPrice: 600000, rating: 4.5, discount: 25, images: ['https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600'], badges: [], inStock: true },
    { id: 29, name: 'Floor Lamp Modern', category: 'Home', subcategory: 'Decor', price: 337500, originalPrice: 450000, rating: 4, discount: 25, images: ['https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600'], badges: [], inStock: true },
    { id: 30, name: 'Outdoor Patio Set', category: 'Home', subcategory: 'Outdoor', price: 2250000, originalPrice: 3000000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600'], badges: ['Hot'], inStock: true }
  ],
  sports: [
    { id: 31, name: 'Yoga Mat Premium', category: 'Sports', subcategory: 'Fitness', price: 112500, originalPrice: 150000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600'], badges: ['Sale'], inStock: true },
    { id: 32, name: 'Dumbell Set 20kg', category: 'Sports', subcategory: 'Fitness', price: 337500, originalPrice: 450000, rating: 4.5, discount: 25, images: ['https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600'], badges: [], inStock: true },
    { id: 33, name: 'Mountain Bike Pro', category: 'Sports', subcategory: 'Cycling', price: 1875000, originalPrice: 2625000, rating: 5, discount: 29, images: ['https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=600'], badges: ['Hot'], inStock: true },
    { id: 34, name: 'Camping Tent 4-Person', category: 'Sports', subcategory: 'Camping', price: 562500, originalPrice: 750000, rating: 4.5, discount: 25, images: ['https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=600'], badges: [], inStock: true },
    { id: 35, name: 'Basketball Official Size', category: 'Sports', subcategory: 'Team Sports', price: 112500, originalPrice: 150000, rating: 4, discount: 25, images: ['https://images.unsplash.com/photo-1519861531473-9200262188bf?w=600'], badges: [], inStock: true },
    { id: 36, name: 'Running Shoes Pro', category: 'Sports', subcategory: 'Fitness', price: 525000, originalPrice: 750000, rating: 5, discount: 30, images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600'], badges: ['New'], inStock: true },
    { id: 37, name: 'Swimming Goggles', category: 'Sports', subcategory: 'Swimming', price: 75000, originalPrice: 112500, rating: 4.5, discount: 33, images: ['https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600'], badges: [], inStock: true },
    { id: 38, name: 'Tennis Racket Pro', category: 'Sports', subcategory: 'Team Sports', price: 450000, originalPrice: 600000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600'], badges: ['Sale'], inStock: true },
    { id: 39, name: 'Hiking Backpack 50L', category: 'Sports', subcategory: 'Camping', price: 375000, originalPrice: 525000, rating: 4.5, discount: 29, images: ['https://images.unsplash.com/photo-1622260614153-03223fb72052?w=600'], badges: [], inStock: true },
    { id: 40, name: 'Fitness Tracker Watch', category: 'Sports', subcategory: 'Fitness', price: 262500, originalPrice: 375000, rating: 4, discount: 30, images: ['https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600'], badges: ['Hot'], inStock: true }
  ],
  beauty: [
    { id: 41, name: 'Skincare Set Premium', category: 'Beauty', subcategory: 'Skincare', price: 562500, originalPrice: 750000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600'], badges: ['Sale'], inStock: true },
    { id: 42, name: 'Makeup Palette Pro', category: 'Beauty', subcategory: 'Makeup', price: 337500, originalPrice: 450000, rating: 4.5, discount: 25, images: ['https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600'], badges: ['Hot'], inStock: true },
    { id: 43, name: 'Hair Dryer Professional', category: 'Beauty', subcategory: 'Hair Care', price: 450000, originalPrice: 600000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=600'], badges: [], inStock: true },
    { id: 44, name: 'Perfume Collection', category: 'Beauty', subcategory: 'Fragrance', price: 750000, originalPrice: 1000000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1541643600914-78b084683601?w=600'], badges: ['New'], inStock: true },
    { id: 45, name: 'Face Mask Set', category: 'Beauty', subcategory: 'Skincare', price: 187500, originalPrice: 262500, rating: 4, discount: 29, images: ['https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600'], badges: [], inStock: true },
    { id: 46, name: 'Nail Polish Collection', category: 'Beauty', subcategory: 'Makeup', price: 150000, originalPrice: 225000, rating: 4.5, discount: 33, images: ['https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=600'], badges: [], inStock: true },
    { id: 47, name: 'Vitamin C Serum', category: 'Beauty', subcategory: 'Skincare', price: 262500, originalPrice: 375000, rating: 5, discount: 30, images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600'], badges: ['Sale'], inStock: true },
    { id: 48, name: 'Massage Oil Set', category: 'Beauty', subcategory: 'Wellness', price: 187500, originalPrice: 262500, rating: 4.5, discount: 29, images: ['https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600'], badges: [], inStock: true },
    { id: 49, name: 'Makeup Brush Set', category: 'Beauty', subcategory: 'Makeup', price: 225000, originalPrice: 300000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1596704017254-9b121068ec31?w=600'], badges: ['Hot'], inStock: true },
    { id: 50, name: 'Aromatherapy Diffuser', category: 'Beauty', subcategory: 'Wellness', price: 150000, originalPrice: 225000, rating: 4, discount: 33, images: ['https://images.unsplash.com/photo-1602874801006-e24a9c93a3f0?w=600'], badges: [], inStock: true }
  ]
};

// Add more categories with 10 products each
categoryProducts.books = [
  { id: 51, name: 'Fiction Bestseller Collection', category: 'Books', subcategory: 'Fiction', price: 187500, originalPrice: 262500, rating: 5, discount: 29, images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600'], badges: ['Sale'], inStock: true },
  { id: 52, name: 'Business Strategy Books', category: 'Books', subcategory: 'Business', price: 225000, originalPrice: 300000, rating: 4.5, discount: 25, images: ['https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=600'], badges: [], inStock: true },
  { id: 53, name: 'Cookbook Collection', category: 'Books', subcategory: 'Cooking', price: 150000, originalPrice: 225000, rating: 4, discount: 33, images: ['https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600'], badges: [], inStock: true },
  { id: 54, name: 'Self-Help Bestsellers', category: 'Books', subcategory: 'Self-Help', price: 187500, originalPrice: 262500, rating: 5, discount: 29, images: ['https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600'], badges: ['Hot'], inStock: true },
  { id: 55, name: 'Children\'s Story Books', category: 'Books', subcategory: 'Children', price: 112500, originalPrice: 150000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600'], badges: ['New'], inStock: true },
  { id: 56, name: 'Science Fiction Novels', category: 'Books', subcategory: 'Fiction', price: 150000, originalPrice: 225000, rating: 4.5, discount: 33, images: ['https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600'], badges: [], inStock: true },
  { id: 57, name: 'History Encyclopedia', category: 'Books', subcategory: 'History', price: 300000, originalPrice: 450000, rating: 5, discount: 33, images: ['https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=600'], badges: [], inStock: true },
  { id: 58, name: 'Poetry Anthology', category: 'Books', subcategory: 'Poetry', price: 112500, originalPrice: 150000, rating: 4, discount: 25, images: ['https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600'], badges: [], inStock: true },
  { id: 59, name: 'Travel Guide Collection', category: 'Books', subcategory: 'Travel', price: 187500, originalPrice: 262500, rating: 4.5, discount: 29, images: ['https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=600'], badges: ['Sale'], inStock: true },
  { id: 60, name: 'Art & Design Books', category: 'Books', subcategory: 'Art', price: 262500, originalPrice: 375000, rating: 5, discount: 30, images: ['https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=600'], badges: [], inStock: true }
];

// Continue with remaining categories...
categoryProducts.toys = [
  { id: 61, name: 'LEGO Star Wars Set', category: 'Toys', subcategory: 'Building', price: 375000, originalPrice: 525000, rating: 5, discount: 29, images: ['https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600'], badges: ['Hot'], inStock: true },
  { id: 62, name: 'RC Racing Car', category: 'Toys', subcategory: 'Remote Control', price: 262500, originalPrice: 375000, rating: 4.5, discount: 30, images: ['https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=600'], badges: [], inStock: true },
  { id: 63, name: 'Board Game Collection', category: 'Toys', subcategory: 'Board Games', price: 187500, originalPrice: 262500, rating: 5, discount: 29, images: ['https://images.unsplash.com/photo-1606167668584-78701c57f13d?w=600'], badges: ['Sale'], inStock: true },
  { id: 64, name: 'Action Figure Set', category: 'Toys', subcategory: 'Action Figures', price: 150000, originalPrice: 225000, rating: 4, discount: 33, images: ['https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600'], badges: [], inStock: true },
  { id: 65, name: 'Puzzle 1000 Pieces', category: 'Toys', subcategory: 'Puzzles', price: 112500, originalPrice: 150000, rating: 4.5, discount: 25, images: ['https://images.unsplash.com/photo-1587731556938-38755b4803a6?w=600'], badges: [], inStock: true },
  { id: 66, name: 'Drone with Camera', category: 'Toys', subcategory: 'Remote Control', price: 750000, originalPrice: 1000000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600'], badges: ['New'], inStock: true },
  { id: 67, name: 'Doll House Deluxe', category: 'Toys', subcategory: 'Dolls', price: 450000, originalPrice: 600000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1563396983906-b3795482a59a?w=600'], badges: [], inStock: true },
  { id: 68, name: 'Educational Tablet Kids', category: 'Toys', subcategory: 'Educational', price: 337500, originalPrice: 450000, rating: 4.5, discount: 25, images: ['https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600'], badges: ['Hot'], inStock: true },
  { id: 69, name: 'Stuffed Animal Collection', category: 'Toys', subcategory: 'Plush', price: 187500, originalPrice: 262500, rating: 4, discount: 29, images: ['https://images.unsplash.com/photo-1530325553241-4f6e7690cf36?w=600'], badges: [], inStock: true },
  { id: 70, name: 'Outdoor Play Set', category: 'Toys', subcategory: 'Outdoor', price: 562500, originalPrice: 750000, rating: 5, discount: 25, images: ['https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=600'], badges: ['Sale'], inStock: true }
];

// Add remaining categories similarly...
['automotive', 'pets', 'office', 'jewelry', 'baby', 'food', 'music', 'art'].forEach((cat, idx) => {
  categoryProducts[cat] = Array.from({length: 10}, (_, i) => ({
    id: 71 + (idx * 10) + i,
    name: `${cat.charAt(0).toUpperCase() + cat.slice(1)} Product ${i + 1}`,
    category: cat.charAt(0).toUpperCase() + cat.slice(1),
    subcategory: 'General',
    price: Math.floor(Math.random() * 2000000) + 100000,
    originalPrice: Math.floor(Math.random() * 3000000) + 150000,
    rating: 3.5 + Math.random() * 1.5,
    discount: Math.floor(Math.random() * 40) + 10,
    images: [`https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000000)}?w=600`],
    badges: i % 3 === 0 ? ['Sale'] : i % 5 === 0 ? ['New'] : [],
    inStock: true
  }));
});

// Subcategories for each main category
const subcategories = {
  electronics: ['Laptops', 'Phones', 'Tablets', 'Accessories', 'TVs', 'Cameras', 'Audio'],
  fashion: ['Shoes', 'Clothing', 'Bags', 'Accessories', 'Jewelry', 'Watches'],
  home: ['Furniture', 'Kitchen', 'Decor', 'Outdoor', 'Bedding', 'Lighting'],
  sports: ['Fitness', 'Cycling', 'Camping', 'Team Sports', 'Swimming', 'Running'],
  beauty: ['Skincare', 'Makeup', 'Hair Care', 'Fragrance', 'Wellness', 'Tools'],
  books: ['Fiction', 'Business', 'Cooking', 'Self-Help', 'Children', 'History', 'Poetry', 'Travel', 'Art'],
  toys: ['Building', 'Remote Control', 'Board Games', 'Action Figures', 'Puzzles', 'Dolls', 'Educational', 'Plush', 'Outdoor'],
  automotive: ['Parts', 'Accessories', 'Tools', 'Care Products', 'Electronics'],
  pets: ['Food', 'Toys', 'Accessories', 'Care', 'Health'],
  office: ['Stationery', 'Furniture', 'Equipment', 'Storage', 'Supplies'],
  jewelry: ['Rings', 'Necklaces', 'Bracelets', 'Earrings', 'Watches'],
  baby: ['Clothing', 'Gear', 'Toys', 'Care', 'Feeding'],
  food: ['Snacks', 'Beverages', 'Gourmet', 'Organic', 'International'],
  music: ['Guitars', 'Keyboards', 'Drums', 'Accessories', 'Recording'],
  art: ['Painting', 'Drawing', 'Crafts', 'Supplies', 'Tools']
};

let currentView = 'categories';
let currentCategory = 'all';
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let cart = JSON.parse(localStorage.getItem('cart')) || [];

document.addEventListener('DOMContentLoaded', function() {
  initCategoriesPage();
  addSubcategoriesToCards();
});

function initCategoriesPage() {
  // Filter sidebar toggle
  const filterToggle = document.getElementById('filter-toggle');
  const filterSidebar = document.getElementById('filter-sidebar');
  const closeFilter = document.getElementById('close-filter');
  const overlay = document.getElementById('overlay');

  if (filterToggle) {
    filterToggle.addEventListener('click', function() {
      filterSidebar.classList.add('active');
      overlay.classList.add('active');
    });
  }

  if (closeFilter) {
    closeFilter.addEventListener('click', function() {
      filterSidebar.classList.remove('active');
      overlay.classList.remove('active');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function() {
      filterSidebar.classList.remove('active');
      overlay.classList.remove('active');
    });
  }

  // View toggle (Categories/Products)
  const viewBtns = document.querySelectorAll('.view-btn');
  const categoriesGrid = document.getElementById('categories-grid');
  const productsGrid = document.getElementById('products-grid');

  viewBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      viewBtns.forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      
      const view = this.getAttribute('data-view');
      currentView = view;
      
      if (view === 'products') {
        categoriesGrid.style.display = 'none';
        productsGrid.style.display = 'grid';
        loadAllProducts();
      } else {
        categoriesGrid.style.display = 'grid';
        productsGrid.style.display = 'none';
      }
    });
  });

  // Sort functionality
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('click', function() {
      if (currentView === 'products') {
        sortProducts(this.value);
      } else {
        sortCategories(this.value);
      }
    });
  }

  // Search functionality
  const searchInput = document.getElementById('search-input');
  const mobileSearchInput = document.getElementById('mobile-search-input');

  if (searchInput) {
    searchInput.addEventListener('input', function() {
      filterContent(this.value);
    });
  }

  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('input', function() {
      filterContent(this.value);
    });
  }

  // Category card click handlers
  const categoryCards = document.querySelectorAll('.category-card');
  categoryCards.forEach(card => {
    card.addEventListener('click', function(e) {
      if (!e.target.classList.contains('quick-view-btn') && !e.target.classList.contains('subcategory-tag')) {
        const category = this.getAttribute('data-category');
        showCategoryProducts(category);
      }
    });
  });

  // Filter apply button
  const applyFiltersBtn = document.querySelector('.apply-filters-btn');
  if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener('click', function() {
      applyFilters();
      filterSidebar.classList.remove('active');
      overlay.classList.remove('active');
    });
  }

  // Clear filters button
  const clearFiltersBtn = document.querySelector('.clear-filters-btn');
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', function() {
      clearFilters();
    });
  }

  // Back to top button
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function() {
      if (window.pageYOffset > 300) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function(e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Initialize hamburger menu
  initHamburgerMenu();
  
  // Populate category filter options
  populateCategoryFilters();
}

// Add subcategories to category cards
function addSubcategoriesToCards() {
  const categoryCards = document.querySelectorAll('.category-card');
  
  categoryCards.forEach(card => {
    const category = card.getAttribute('data-category');
    const categoryInfo = card.querySelector('.category-info');
    
    if (subcategories[category] && categoryInfo) {
      const subcategoriesDiv = document.createElement('div');
      subcategoriesDiv.className = 'subcategories';
      
      subcategories[category].slice(0, 5).forEach(sub => {
        const tag = document.createElement('span');
        tag.className = 'subcategory-tag';
        tag.textContent = sub;
        tag.addEventListener('click', (e) => {
          e.stopPropagation();
          showCategoryProducts(category, sub);
        });
        subcategoriesDiv.appendChild(tag);
      });
      
      categoryInfo.appendChild(subcategoriesDiv);
    }
  });
}

// Show products for a specific category
function showCategoryProducts(category, subcategory = null) {
  currentCategory = category;
  
  // Switch to products view
  document.querySelector('[data-view="products"]').click();
  
  // Filter products
  const products = categoryProducts[category] || [];
  const filteredProducts = subcategory 
    ? products.filter(p => p.subcategory === subcategory)
    : products;
  
  renderProducts(filteredProducts);
  
  // Scroll to products
  document.getElementById('products-grid').scrollIntoView({ behavior: 'smooth' });
}

// Load all products
function loadAllProducts() {
  const allProducts = [];
  Object.values(categoryProducts).forEach(products => {
    allProducts.push(...products);
  });
  renderProducts(allProducts);
}

// Render products
function renderProducts(products) {
  const grid = document.getElementById('products-grid');
  grid.innerHTML = '';
  
  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <i class="fas fa-box-open"></i>
        <h3>No Products Found</h3>
        <p>Try adjusting your filters or search terms</p>
        <button onclick="clearFilters()">Clear Filters</button>
      </div>
    `;
    return;
  }
  
  products.forEach(product => {
    const productCard = createProductCard(product);
    grid.appendChild(productCard);
  });
}

// Create product card
function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.setAttribute('data-product-id', product.id);
  card.setAttribute('data-category', product.category.toLowerCase());
  card.setAttribute('data-price', product.price);
  card.setAttribute('data-rating', product.rating);
  card.setAttribute('data-discount', product.discount);
  
  const isInWishlist = wishlist.some(item => item.id === product.id);
  const stars = generateStarRating(product.rating);
  
  card.innerHTML = `
    <div class="product-image">
      <img src="${product.images[0]}" alt="${product.name}" onerror="this.src='https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400'">
      ${product.badges.length > 0 ? `
        <div class="product-badges">
          ${product.badges.map(badge => `<span class="badge badge-${badge.toLowerCase()}">${badge}</span>`).join('')}
        </div>
      ` : ''}
      <div class="product-actions">
        <button class="action-btn ${isInWishlist ? 'active' : ''}" onclick="toggleWishlist(${product.id})">
          <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
        </button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-category">${product.category}</div>
      <h3 class="product-title">${product.name}</h3>
      <div class="rating-stars">${stars}</div>
      <div class="product-price">
        <div class="price-row">
          <span class="current-price">UGX ${product.price.toLocaleString()}</span>
          ${product.discount > 0 ? `
            <span class="original-price">UGX ${product.originalPrice.toLocaleString()}</span>
            <span class="discount-percent">-${product.discount}%</span>
          ` : ''}
        </div>
      </div>
    </div>
    <div class="product-footer">
      <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
        <i class="fas fa-shopping-cart"></i>
        Add to Cart
      </button>
      <button class="quick-view-icon" onclick="quickView(${product.id})">
        <i class="fas fa-eye"></i>
      </button>
    </div>
  `;
  
  return card;
}

// Generate star rating
function generateStarRating(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  let stars = '';
  
  for (let i = 0; i < fullStars; i++) {
    stars += '<i class="fas fa-star"></i>';
  }
  
  if (hasHalfStar) {
    stars += '<i class="fas fa-star-half-alt"></i>';
  }
  
  const emptyStars = 5 - Math.ceil(rating);
  for (let i = 0; i < emptyStars; i++) {
    stars += '<i class="far fa-star"></i>';
  }
  
  return stars;
}

// Sort categories
function sortCategories(sortBy) {
  const grid = document.getElementById('categories-grid');
  const cards = Array.from(grid.querySelectorAll('.category-card'));

  cards.sort((a, b) => {
    switch(sortBy) {
      case 'name-asc':
        return a.querySelector('.category-name').textContent.localeCompare(
          b.querySelector('.category-name').textContent
        );
      case 'name-desc':
        return b.querySelector('.category-name').textContent.localeCompare(
          a.querySelector('.category-name').textContent
        );
      case 'products-desc':
        const aCount = parseInt(a.querySelector('.product-count').textContent.match(/\d+/)[0]);
        const bCount = parseInt(b.querySelector('.product-count').textContent.match(/\d+/)[0]);
        return bCount - aCount;
      case 'products-asc':
        const aCountAsc = parseInt(a.querySelector('.product-count').textContent.match(/\d+/)[0]);
        const bCountAsc = parseInt(b.querySelector('.product-count').textContent.match(/\d+/)[0]);
        return aCountAsc - bCountAsc;
      default: // popular
        return 0;
    }
  });

  grid.innerHTML = '';
  cards.forEach(card => grid.appendChild(card));
}

// Sort products
function sortProducts(sortBy) {
  const grid = document.getElementById('products-grid');
  const cards = Array.from(grid.querySelectorAll('.product-card'));

  cards.sort((a, b) => {
    switch(sortBy) {
      case 'name-asc':
        return a.querySelector('.product-title').textContent.localeCompare(
          b.querySelector('.product-title').textContent
        );
      case 'name-desc':
        return b.querySelector('.product-title').textContent.localeCompare(
          a.querySelector('.product-title').textContent
        );
      case 'price-asc':
        return parseInt(a.getAttribute('data-price')) - parseInt(b.getAttribute('data-price'));
      case 'price-desc':
        return parseInt(b.getAttribute('data-price')) - parseInt(a.getAttribute('data-price'));
      case 'rating-desc':
        return parseFloat(b.getAttribute('data-rating')) - parseFloat(a.getAttribute('data-rating'));
      default:
        return 0;
    }
  });

  grid.innerHTML = '';
  cards.forEach(card => grid.appendChild(card));
}

// Filter content
function filterContent(searchTerm) {
  const term = searchTerm.toLowerCase();
  
  if (currentView === 'categories') {
    const cards = document.querySelectorAll('.category-card');
    cards.forEach(card => {
      const name = card.querySelector('.category-name').textContent.toLowerCase();
      const description = card.querySelector('.category-description').textContent.toLowerCase();
      
      if (name.includes(term) || description.includes(term)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  } else {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
      const name = card.querySelector('.product-title').textContent.toLowerCase();
      const category = card.querySelector('.product-category').textContent.toLowerCase();
      
      if (name.includes(term) || category.includes(term)) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  }
  
  checkEmptyState();
}

// Apply filters
function applyFilters() {
  if (currentView !== 'products') return;
  
  const cards = document.querySelectorAll('.product-card');
  const categoryFilters = Array.from(document.querySelectorAll('input[name="category"]:checked'))
    .map(input => input.value);
  const priceFilters = Array.from(document.querySelectorAll('input[name="price"]:checked'))
    .map(input => input.value);
  const ratingFilters = Array.from(document.querySelectorAll('input[name="rating"]:checked'))
    .map(input => parseInt(input.value));
  const discountFilters = Array.from(document.querySelectorAll('input[name="discount"]:checked'))
    .map(input => parseInt(input.value));
  const availabilityFilters = Array.from(document.querySelectorAll('input[name="availability"]:checked'))
    .map(input => input.value);

  cards.forEach(card => {
    let show = true;

    // Category filter
    if (categoryFilters.length > 0 && !categoryFilters.includes('all')) {
      const category = card.getAttribute('data-category');
      show = show && categoryFilters.includes(category);
    }

    // Price filter
    if (priceFilters.length > 0) {
      const price = parseInt(card.getAttribute('data-price'));
      const matchesPrice = priceFilters.some(filter => {
        const [min, max] = filter.split('-').map(Number);
        return price >= min && price <= max;
      });
      show = show && matchesPrice;
    }

    // Rating filter
    if (ratingFilters.length > 0) {
      const rating = parseFloat(card.getAttribute('data-rating'));
      const matchesRating = ratingFilters.some(minRating => rating >= minRating);
      show = show && matchesRating;
    }

    // Discount filter
    if (discountFilters.length > 0) {
      const discount = parseInt(card.getAttribute('data-discount'));
      const matchesDiscount = discountFilters.some(minDiscount => discount >= minDiscount);
      show = show && matchesDiscount;
    }

    // Availability filter
    if (availabilityFilters.length > 0) {
      const badges = card.querySelectorAll('.badge');
      const hasSale = Array.from(badges).some(b => b.textContent.toLowerCase().includes('sale'));
      const hasNew = Array.from(badges).some(b => b.textContent.toLowerCase().includes('new'));
      
      const matchesAvailability = availabilityFilters.some(filter => {
        if (filter === 'on-sale') return hasSale;
        if (filter === 'new-arrivals') return hasNew;
        if (filter === 'in-stock') return true;
        return false;
      });
      show = show && matchesAvailability;
    }

    card.style.display = show ? '' : 'none';
  });

  checkEmptyState();
}

// Clear all filters
function clearFilters() {
  const checkboxes = document.querySelectorAll('.filter-sidebar input[type="checkbox"]');
  checkboxes.forEach(checkbox => {
    if (checkbox.id === 'cat-all') {
      checkbox.checked = true;
    } else {
      checkbox.checked = false;
    }
  });
  
  const cards = document.querySelectorAll('.category-card, .product-card');
  cards.forEach(card => card.style.display = '');
  
  checkEmptyState();
}

// Check and show empty state
function checkEmptyState() {
  const grid = currentView === 'categories' 
    ? document.getElementById('categories-grid')
    : document.getElementById('products-grid');
  const visibleCards = Array.from(grid.querySelectorAll('.category-card, .product-card'))
    .filter(card => card.style.display !== 'none');

  const existingEmptyState = grid.querySelector('.empty-state');
  if (existingEmptyState) {
    existingEmptyState.remove();
  }

  if (visibleCards.length === 0) {
    const emptyState = document.createElement('div');
    emptyState.className = 'empty-state';
    emptyState.innerHTML = `
      <i class="fas fa-search"></i>
      <h3>No ${currentView === 'categories' ? 'Categories' : 'Products'} Found</h3>
      <p>Try adjusting your filters or search terms</p>
      <button onclick="clearFilters()">Clear Filters</button>
    `;
    grid.appendChild(emptyState);
  }
}

// Populate category filters
function populateCategoryFilters() {
  const container = document.getElementById('category-filter-options');
  if (!container) return;
  
  const categories = ['electronics', 'fashion', 'home', 'sports', 'beauty', 'books', 'toys', 'automotive', 'pets', 'office', 'jewelry', 'baby', 'food', 'music', 'art'];
  
  categories.forEach(cat => {
    const label = document.createElement('label');
    label.className = 'filter-option';
    label.innerHTML = `
      <input type="checkbox" name="category" value="${cat}" id="cat-${cat}" />
      <span>${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
    `;
    container.appendChild(label);
  });
}

// Initialize hamburger menu
function initHamburgerMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeMenu = document.getElementById('close-menu');
  const overlay = document.getElementById('overlay');

  if (hamburger) {
    hamburger.addEventListener('click', function() {
      mobileMenu.classList.add('active');
      overlay.classList.add('active');
    });
  }

  if (closeMenu) {
    closeMenu.addEventListener('click', function() {
      mobileMenu.classList.remove('active');
      overlay.classList.remove('active');
    });
  }
}

// Wishlist functions
function toggleWishlist(productId) {
  const allProducts = [];
  Object.values(categoryProducts).forEach(products => {
    allProducts.push(...products);
  });
  
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;
  
  const index = wishlist.findIndex(item => item.id === productId);
  
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(product);
  }
  
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
  
  // Update UI
  const card = document.querySelector(`[data-product-id="${productId}"]`);
  if (card) {
    const btn = card.querySelector('.action-btn');
    const icon = btn.querySelector('i');
    
    if (index > -1) {
      btn.classList.remove('active');
      icon.classList.remove('fas');
      icon.classList.add('far');
    } else {
      btn.classList.add('active');
      icon.classList.remove('far');
      icon.classList.add('fas');
    }
  }
  
  updateWishlistCount();
}

function updateWishlistCount() {
  const count = wishlist.length;
  const countElements = document.querySelectorAll('.wishlist-count');
  countElements.forEach(el => el.textContent = count);
}

// Cart functions
function addToCart(productId) {
  const allProducts = [];
  Object.values(categoryProducts).forEach(products => {
    allProducts.push(...products);
  });
  
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
  
  // Show feedback
  alert('Product added to cart!');
}

function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const countElements = document.querySelectorAll('.cart-count');
  countElements.forEach(el => el.textContent = count);
}

// Quick view function
function quickView(productId) {
  // This would open a modal with product details
  alert(`Quick view for product ${productId} - This feature will be implemented with a modal`);
}

// Newsletter form submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('.newsletter-input').value;
    alert('Thank you for subscribing! We\'ll keep you updated with the latest offers.');
    this.reset();
  });
}

// Mobile search toggle
const mobileSearchToggle = document.getElementById('mobile-search-toggle');
const mobileSearchContainer = document.getElementById('mobile-search-container');

if (mobileSearchToggle && mobileSearchContainer) {
  mobileSearchToggle.addEventListener('click', function() {
    mobileSearchContainer.classList.toggle('active');
  });
}

// Initialize counts on load
updateWishlistCount();
updateCartCount();