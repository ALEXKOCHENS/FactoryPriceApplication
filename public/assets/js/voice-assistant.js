// Voice Assistant for FactoryPrice
class VoiceAssistant {
  constructor() {
    this.recognition = null;
    this.isListening = false;
    this.isSupported = false;
    this.baseURL = window.location.origin;
    
    this.init();
  }

  init() {
    // Check for speech recognition support
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      this.recognition = new SpeechRecognition();
      this.isSupported = true;
      this.setupRecognition();
    } else {
      console.warn('Speech recognition not supported');
      this.showFallbackMessage();
    }

    this.setupEventListeners();
  }

  setupRecognition() {
    this.recognition.continuous = false;
    this.recognition.interimResults = false;
    this.recognition.lang = 'en-US';
    this.recognition.maxAlternatives = 1;

    this.recognition.onstart = () => {
      this.isListening = true;
      this.updateUI('listening');
    };

    this.recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      this.handleVoiceCommand(transcript);
    };

    this.recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      this.handleError(event.error);
    };

    this.recognition.onend = () => {
      this.isListening = false;
      this.updateUI('idle');
    };
  }

  setupEventListeners() {
    const voiceBtn = document.getElementById('voice-btn');
    const voiceClear = document.getElementById('voice-clear');

    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        if (this.isSupported) {
          this.toggleListening();
        } else {
          this.showTextInput();
        }
      });
    }

    if (voiceClear) {
      voiceClear.addEventListener('click', () => {
        this.clearResults();
      });
    }
  }

  toggleListening() {
    if (this.isListening) {
      this.stopListening();
    } else {
      this.startListening();
    }
  }

  startListening() {
    if (!this.isSupported) {
      this.showTextInput();
      return;
    }

    try {
      this.updateUI('requesting');
      this.recognition.start();
    } catch (error) {
      console.error('Error starting recognition:', error);
      this.handleError('start_error');
    }
  }

  stopListening() {
    if (this.recognition && this.isListening) {
      this.recognition.stop();
    }
  }

  async handleVoiceCommand(transcript) {
    this.updateUI('processing', transcript);
    this.performLocalSearch(transcript);
  }

  displayResults(results, query) {
    const voiceResults = document.getElementById('voice-results');
    const voiceResultsTitle = document.getElementById('voice-results-title');
    
    if (!voiceResults) return;

    if (results.length === 0) {
      voiceResultsTitle.textContent = `No results found for "${query}" - Browse all products`;
      const allProducts = [
        {id: 1, name: "Wireless Bluetooth Headphones", category: "Electronics", brand: "SoundMax", price: 120000},
        {id: 8, name: "Smartphone X1", category: "Electronics", brand: "TechPro", price: 850000},
        {id: 14, name: "Gaming Mechanical Keyboard", category: "Electronics", brand: "GamePro", price: 95000},
        {id: 17, name: "Smart Air Fryer", category: "Home & Kitchen", brand: "ChefMaster", price: 220000}
      ];
      this.displayProductsOnly(allProducts);
    } else {
      voiceResultsTitle.textContent = `Found ${results.length} results for "${query}"`;
      this.displayProductsOnly(results);
    }
    
    voiceResults.style.display = 'block';
    voiceResults.scrollIntoView({ behavior: 'smooth' });
    this.updateUI('results', query);
  }

  displayProductsOnly(results) {
    const voiceProductsGrid = document.getElementById('voice-products-grid');
    if (!voiceProductsGrid) return;
    
    if (results.length === 0) {
      voiceProductsGrid.innerHTML = `
        <div class="no-results">
          <i class="fas fa-search"></i>
          <h3>No products found</h3>
          <p>Try searching for something else</p>
        </div>
      `;
    } else {
      voiceProductsGrid.innerHTML = results.map(product => `
        <div class="voice-product-card" data-product-id="${product.id}">
          <div class="voice-product-image">
            <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop&crop=center" 
                 alt="${product.name}" loading="lazy">
          </div>
          <div class="voice-product-info">
            <h4 class="voice-product-name">${product.name}</h4>
            <p class="voice-product-brand">${product.brand}</p>
            <p class="voice-product-category">${product.category}</p>
            <div class="voice-product-price">UGX ${product.price.toLocaleString()}</div>
            <div class="voice-product-actions">
              <button class="voice-add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i> Add to Cart
              </button>
              <button class="voice-add-to-wishlist" onclick="addToWishlist(${product.id})">
                <i class="fas fa-heart"></i> Wishlist
              </button>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  handleSearchError(error, query) {
    this.performLocalSearch(query);
  }

  performLocalSearch(query) {
    const results = window.searchProducts ? window.searchProducts(query) : [];
    this.displayResults(results, query);
  }

  clearResults() {
    const voiceResults = document.getElementById('voice-results');
    if (voiceResults) {
      voiceResults.style.display = 'none';
    }
    this.updateUI('idle');
  }

  updateUI(state, message = '') {
    const voiceBtn = document.getElementById('voice-btn');
    const voiceStatus = document.getElementById('voice-status');
    const voiceAvatar = document.getElementById('voice-avatar');
    const voiceExample = document.getElementById('voice-example');

    if (!voiceBtn || !voiceStatus || !voiceAvatar) return;

    // Reset classes
    voiceAvatar.className = 'voice-avatar';
    voiceBtn.className = 'voice-btn';

    switch (state) {
      case 'requesting':
        voiceStatus.textContent = 'Requesting microphone access...';
        voiceBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Requesting...';
        voiceBtn.disabled = true;
        break;

      case 'listening':
        voiceStatus.textContent = 'Listening... Speak now!';
        voiceBtn.innerHTML = '<i class="fas fa-stop"></i> Stop Listening';
        voiceBtn.disabled = false;
        voiceAvatar.classList.add('listening');
        if (voiceExample) voiceExample.style.display = 'none';
        break;

      case 'processing':
        voiceStatus.textContent = `Processing: "${message}"`;
        voiceBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        voiceBtn.disabled = true;
        voiceAvatar.classList.add('processing');
        break;

      case 'results':
        voiceStatus.textContent = `Search completed for: "${message}"`;
        voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> Search Again';
        voiceBtn.disabled = false;
        voiceAvatar.classList.add('success');
        break;

      case 'error':
        voiceStatus.textContent = message || 'Error occurred. Try again.';
        voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> Try Again';
        voiceBtn.disabled = false;
        voiceAvatar.classList.add('error');
        break;

      case 'idle':
      default:
        voiceStatus.textContent = 'Click the button and speak your search';
        voiceBtn.innerHTML = '<i class="fas fa-microphone"></i> Start Voice Shopping';
        voiceBtn.disabled = false;
        if (voiceExample) voiceExample.style.display = 'block';
        break;
    }
  }

  handleError(error) {
    let message = 'Voice recognition error. ';
    
    switch (error) {
      case 'not-allowed':
        message += 'Microphone access denied. Please allow microphone access and try again.';
        break;
      case 'no-speech':
        message += 'No speech detected. Please try again.';
        break;
      case 'audio-capture':
        message += 'Microphone not available. Check your microphone connection.';
        break;
      case 'network':
        message += 'Network error. Check your internet connection.';
        break;
      case 'start_error':
        message += 'Could not start voice recognition. Try refreshing the page.';
        break;
      default:
        message += 'Please try again or use text search.';
    }

    this.updateUI('error', message);
    
    // Show text input as fallback after error
    setTimeout(() => {
      if (!this.isListening) {
        this.showTextInput();
      }
    }, 3000);
  }

  showTextInput() {
    // Only show if voice is not supported
    if (!this.isSupported) {
      const results = window.searchProducts('');
      this.displayResults(results, 'Voice not supported - Browse products');
    }
  }

  showFallbackMessage() {
    const voiceStatus = document.getElementById('voice-status');
    if (voiceStatus) {
      voiceStatus.textContent = 'Voice recognition not supported in this browser. Text search available.';
    }
  }
}

// Initialize voice assistant when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.voiceAssistant = new VoiceAssistant();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = VoiceAssistant;
}