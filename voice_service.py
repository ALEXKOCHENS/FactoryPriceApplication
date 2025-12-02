#!/usr/bin/env python3
import speech_recognition as sr
import json
import sys
from flask import Flask, request, jsonify
from flask_cors import CORS
import threading
import time

app = Flask(__name__)
CORS(app)

# Product data - matches your JavaScript data
PRODUCTS_DATA = [
    {"id": 1, "name": "Wireless Bluetooth Headphones", "category": "Electronics", "brand": "SoundMax", "price": 120000},
    {"id": 2, "name": "Smart Fitness Watch", "category": "Electronics", "brand": "FitTech", "price": 250000},
    {"id": 3, "name": "Men's Casual T-Shirt", "category": "Fashion", "brand": "Nike", "price": 35000},
    {"id": 4, "name": "Women's Summer Dress", "category": "Fashion", "brand": "Zara", "price": 85000},
    {"id": 5, "name": "Ceramic Plant Pot Set", "category": "Home & Kitchen", "brand": "HomeDecor", "price": 75000},
    {"id": 6, "name": "Kitchen Mixer Grinder", "category": "Home & Kitchen", "brand": "Prestige", "price": 85000},
    {"id": 7, "name": "Laptop Backpack", "category": "Fashion", "brand": "UrbanGear", "price": 45000},
    {"id": 8, "name": "Smartphone X1", "category": "Electronics", "brand": "TechPro", "price": 850000},
    {"id": 9, "name": "Running Shoes", "category": "Sports & Fitness", "brand": "RunMax", "price": 120000},
    {"id": 10, "name": "Wireless Earbuds", "category": "Electronics", "brand": "SoundBuds", "price": 80000},
    {"id": 11, "name": "Office Chair", "category": "Home & Kitchen", "brand": "ComfortPro", "price": 150000},
    {"id": 12, "name": "Skincare Set", "category": "Beauty & Health", "brand": "GlowCare", "price": 65000},
    {"id": 13, "name": "Yoga Mat", "category": "Sports & Fitness", "brand": "FlexiMat", "price": 35000},
    {"id": 14, "name": "Gaming Mechanical Keyboard", "category": "Electronics", "brand": "GamePro", "price": 95000},
    {"id": 15, "name": "4K Webcam Pro", "category": "Electronics", "brand": "StreamTech", "price": 180000},
    {"id": 16, "name": "Designer Hoodie", "category": "Fashion", "brand": "UrbanStyle", "price": 75000},
    {"id": 17, "name": "Smart Air Fryer", "category": "Home & Kitchen", "brand": "ChefMaster", "price": 220000},
    {"id": 18, "name": "Vitamin C Serum Set", "category": "Beauty & Health", "brand": "GlowLab", "price": 85000},
    {"id": 19, "name": "Resistance Bands Set", "category": "Sports & Fitness", "brand": "FitPro", "price": 45000},
    {"id": 20, "name": "Digital Planner Pro", "category": "Books & Stationery", "brand": "PlannerPro", "price": 25000}
]

class VoiceAssistant:
    def __init__(self):
        self.recognizer = sr.Recognizer()
        try:
            self.microphone = sr.Microphone()
            self.has_microphone = True
        except OSError:
            self.microphone = None
            self.has_microphone = False
        
    def search_products(self, query):
        query = query.lower()
        query_words = query.split()
        results = []

        for product in PRODUCTS_DATA:
            product_text = f"{product['name']} {product['category']} {product['brand']} {product.get('description', '')}".lower()

            # Check if all query words are in the product text
            if all(word in product_text for word in query_words if len(word) > 1):
                results.append(product)
            # Or if the query is contained in any field
            elif (query in product['name'].lower() or
                  query in product['category'].lower() or
                  query in product['brand'].lower()):
                results.append(product)

        return results[:8]
    
    def listen_for_command(self):
        if not self.has_microphone:
            return {"success": False, "error": "No microphone available on server"}

        try:
            with self.microphone as source:
                self.recognizer.adjust_for_ambient_noise(source, duration=0.5)

            with self.microphone as source:
                audio = self.recognizer.listen(source, timeout=5, phrase_time_limit=10)

            # Try Google first, fallback to Sphinx
            try:
                command = self.recognizer.recognize_google(audio)
            except sr.RequestError:
                # Fallback to Sphinx (offline)
                command = self.recognizer.recognize_sphinx(audio)

            return {"success": True, "command": command}

        except sr.WaitTimeoutError:
            return {"success": False, "error": "No speech detected"}
        except sr.UnknownValueError:
            return {"success": False, "error": "Could not understand audio"}
        except Exception as e:
            return {"success": False, "error": f"Microphone error: {e}"}

voice_assistant = VoiceAssistant()

@app.route('/voice/listen', methods=['POST'])
def listen():
    result = voice_assistant.listen_for_command()
    return jsonify(result)

@app.route('/voice/search', methods=['POST'])
def search():
    data = request.get_json()
    query = data.get('query', '')
    
    if not query:
        return jsonify({"success": False, "error": "No query provided"})
    
    results = voice_assistant.search_products(query)
    return jsonify({"success": True, "results": results, "query": query})

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy", "service": "voice_assistant"})

if __name__ == '__main__':
    print("Starting Voice Assistant Service...")
    app.run(host='127.0.0.1', port=5000, debug=False)