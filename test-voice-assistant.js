#!/usr/bin/env node

const express = require('express');
const path = require('path');

// Simple test server for voice assistant
const app = express();
const PORT = 3001;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Simple voice search endpoint for testing
app.use(express.json());

app.post('/api/voice/search', (req, res) => {
  const { query } = req.body;
  
  const products = [
    {id: 1, name: "Wireless Bluetooth Headphones", category: "Electronics", brand: "SoundMax", price: 120000},
    {id: 2, name: "Smart Fitness Watch", category: "Electronics", brand: "FitTech", price: 250000},
    {id: 3, name: "Men's Casual T-Shirt", category: "Fashion", brand: "Nike", price: 35000},
    {id: 4, name: "Women's Summer Dress", category: "Fashion", brand: "Zara", price: 85000},
    {id: 5, name: "Laptop Backpack", category: "Fashion", brand: "UrbanGear", price: 45000},
    {id: 6, name: "Smartphone X1", category: "Electronics", brand: "TechPro", price: 850000}
  ];
  
  const results = products.filter(product => 
    product.name.toLowerCase().includes(query.toLowerCase()) ||
    product.category.toLowerCase().includes(query.toLowerCase()) ||
    product.brand.toLowerCase().includes(query.toLowerCase())
  );
  
  res.json({
    success: true,
    results: results.slice(0, 8),
    query,
    count: results.length
  });
});

app.listen(PORT, () => {
  console.log(`\n🎤 Voice Assistant Test Server Running!`);
  console.log(`📱 Open: http://localhost:${PORT}`);
  console.log(`🔊 Test voice commands like: "find headphones", "show laptops", "Nike products"`);
  console.log(`\n✅ Voice Assistant Features:`);
  console.log(`   - Web Speech Recognition API`);
  console.log(`   - Node.js backend integration`);
  console.log(`   - Fallback text search`);
  console.log(`   - Real-time voice feedback`);
  console.log(`\n🛠️  To use with your main app:`);
  console.log(`   1. Start your main backend: cd backend && npm start`);
  console.log(`   2. Voice assistant will automatically connect`);
  console.log(`   3. Grant microphone permissions when prompted`);
});