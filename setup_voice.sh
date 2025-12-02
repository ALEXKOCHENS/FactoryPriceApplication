#!/bin/bash

echo "🎤 FactoryPrice Voice Assistant Setup"
echo "====================================="

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3 first."
    exit 1
fi

echo "✅ Python 3 found"

# Install pip if not available
if ! command -v pip3 &> /dev/null; then
    echo "📦 Installing pip..."
    python3 -m ensurepip --upgrade
fi

echo "📦 Installing Python dependencies..."
pip3 install Flask==2.3.3 Flask-CORS==4.0.0 SpeechRecognition==3.10.0 pyaudio==0.2.11 requests==2.31.0

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
    echo ""
    echo "🚀 Starting Voice Assistant Service..."
    echo "   Service will run on http://127.0.0.1:5000"
    echo "   Press Ctrl+C to stop the service"
    echo ""
    python3 voice_service.py
else
    echo "❌ Failed to install dependencies"
    echo "💡 Try installing manually:"
    echo "   pip3 install Flask Flask-CORS SpeechRecognition pyaudio requests"
fi