# 🎤 Voice Assistant Setup Guide

## Quick Start

### Option 1: Automatic Setup (Linux/Mac)
```bash
./setup_voice.sh
```

### Option 2: Manual Setup

1. **Install Python Dependencies:**
```bash
pip3 install Flask Flask-CORS SpeechRecognition pyaudio requests
```

2. **Start Voice Service:**
```bash
python3 voice_service.py
```

3. **Open your web application** and the voice assistant will work!

## How It Works

1. **Python Backend**: Handles voice recognition using Google's speech recognition
2. **JavaScript Frontend**: Connects to Python service for voice commands
3. **Product Search**: Searches through all products by name, category, brand
4. **Fallback**: If voice fails, provides text input search

## Voice Commands Examples

- "Find headphones"
- "Show me laptops" 
- "Search for Nike shoes"
- "Electronics"
- "Fashion items"

## Troubleshooting

### Voice Service Not Starting
- Check if port 5000 is available
- Install missing dependencies: `pip3 install -r requirements.txt`

### Microphone Issues
- Grant microphone permissions in browser
- Check system microphone settings
- Try the text fallback input

### No Results Found
- Speak clearly and slowly
- Use simple product names
- Try the text input as backup

## Service Status

- ✅ **Service Running**: Voice assistant ready
- ❌ **Service Offline**: Text search available as fallback
- 🎤 **Listening**: Speak your command now
- ⚠️ **Error**: Check microphone permissions

## Technical Details

- **Backend**: Python Flask service on port 5000
- **Recognition**: Google Speech Recognition API
- **CORS**: Enabled for frontend integration
- **Fallback**: Local JavaScript search when service unavailable

The voice assistant automatically falls back to text input if the Python service is not running, ensuring your application always works!