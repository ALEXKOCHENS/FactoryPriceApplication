#!/usr/bin/env python3
import subprocess
import sys
import os

def install_requirements():
    """Install required packages"""
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Dependencies installed successfully")
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to install dependencies: {e}")
        return False
    return True

def start_service():
    """Start the voice service"""
    try:
        print("🎤 Starting Voice Assistant Service...")
        subprocess.run([sys.executable, "voice_service.py"])
    except KeyboardInterrupt:
        print("\n🛑 Voice service stopped")
    except Exception as e:
        print(f"❌ Error starting service: {e}")

if __name__ == "__main__":
    print("🚀 FactoryPrice Voice Assistant Setup")
    print("=" * 40)
    
    if install_requirements():
        start_service()
    else:
        print("❌ Setup failed. Please install dependencies manually:")
        print("pip install Flask Flask-CORS SpeechRecognition pyaudio requests")