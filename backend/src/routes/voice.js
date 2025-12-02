const express = require('express');
const router = express.Router();

// Product data - matches your frontend data
const PRODUCTS_DATA = [
  {id: 1, name: "Wireless Bluetooth Headphones", category: "Electronics", brand: "SoundMax", price: 120000},
  {id: 2, name: "Smart Fitness Watch", category: "Electronics", brand: "FitTech", price: 250000},
  {id: 3, name: "Men's Casual T-Shirt", category: "Fashion", brand: "Nike", price: 35000},
  {id: 4, name: "Women's Summer Dress", category: "Fashion", brand: "Zara", price: 85000},
  {id: 5, name: "Ceramic Plant Pot Set", category: "Home & Kitchen", brand: "HomeDecor", price: 75000},
  {id: 6, name: "Kitchen Mixer Grinder", category: "Home & Kitchen", brand: "Prestige", price: 85000},
  {id: 7, name: "Laptop Backpack", category: "Fashion", brand: "UrbanGear", price: 45000},
  {id: 8, name: "Smartphone X1", category: "Electronics", brand: "TechPro", price: 850000},
  {id: 9, name: "Running Shoes", category: "Sports & Fitness", brand: "RunMax", price: 120000},
  {id: 10, name: "Wireless Earbuds", category: "Electronics", brand: "SoundBuds", price: 80000},
  {id: 11, name: "Office Chair", category: "Home & Kitchen", brand: "ComfortPro", price: 150000},
  {id: 12, name: "Skincare Set", category: "Beauty & Health", brand: "GlowCare", price: 65000},
  {id: 13, name: "Yoga Mat", category: "Sports & Fitness", brand: "FlexiMat", price: 35000},
  {id: 14, name: "Gaming Mechanical Keyboard", category: "Electronics", brand: "GamePro", price: 95000},
  {id: 15, name: "4K Webcam Pro", category: "Electronics", brand: "StreamTech", price: 180000},
  {id: 16, name: "Designer Hoodie", category: "Fashion", brand: "UrbanStyle", price: 75000},
  {id: 17, name: "Smart Air Fryer", category: "Home & Kitchen", brand: "ChefMaster", price: 220000},
  {id: 18, name: "Vitamin C Serum Set", category: "Beauty & Health", brand: "GlowLab", price: 85000},
  {id: 19, name: "Resistance Bands Set", category: "Sports & Fitness", brand: "FitPro", price: 45000},
  {id: 20, name: "Digital Planner Pro", category: "Books & Stationery", brand: "PlannerPro", price: 25000}
];

// Search products function
function searchProducts(query) {
  if (!query) return [];
  
  const searchTerm = query.toLowerCase();
  const results = [];
  
  for (const product of PRODUCTS_DATA) {
    if (
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm)
    ) {
      results.push(product);
    }
  }
  
  return results.slice(0, 8); // Return max 8 results
}

// Voice search endpoint
router.post('/search', (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query || typeof query !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Query is required and must be a string'
      });
    }
    
    const results = searchProducts(query.trim());
    
    res.json({
      success: true,
      results,
      query: query.trim(),
      count: results.length
    });
    
  } catch (error) {
    console.error('Voice search error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    service: 'voice_assistant',
    timestamp: new Date().toISOString()
  });
});

module.exports = router;