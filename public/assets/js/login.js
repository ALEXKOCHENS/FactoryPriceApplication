// Smart API Configuration - Auto-detects Railway backend
function getApiBaseUrl() {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:3000/api';
  }
  
  return `${protocol}//${hostname}/api`;
}

const API_BASE_URL = getApiBaseUrl();

// Theme functionality
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    
    const icon = document.querySelector('.theme-toggle i');
    icon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
}

// Load saved theme
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        document.querySelector('.theme-toggle i').className = 'fas fa-moon';
    }
});

// Password visibility toggle
function togglePassword() {
    const field = document.getElementById('password');
    const icon = document.querySelector('.password-toggle i');
    
    if (field.type === 'password') {
        field.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        field.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// Show error message
function showError(fieldId, message) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

// Hide error message
function hideError(fieldId) {
    const errorElement = document.getElementById(fieldId + 'Error');
    if (errorElement) {
        errorElement.style.display = 'none';
    }
}

// Show general message
function showMessage(elementId, message, isError = false) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        
        if (isError) {
            element.className = 'error-message';
        } else {
            element.className = 'success-message';
        }
    }
}

// Hide general message
function hideMessage(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = 'none';
    }
}

// Show/hide loading state
function setLoading(isLoading) {
    const loadingElement = document.getElementById('loading');
    const submitBtn = document.getElementById('loginBtn');
    
    if (isLoading) {
        loadingElement.style.display = 'block';
        submitBtn.disabled = true;
        submitBtn.textContent = 'Signing In...';
    } else {
        loadingElement.style.display = 'none';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Sign In';
    }
}

// Validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return null;
}

function validatePassword(password) {
    if (!password || password.length === 0) {
        return 'Password is required';
    }
    return null;
}

// Real-time validation
document.addEventListener('DOMContentLoaded', function() {
    const emailField = document.getElementById('email');
    const passwordField = document.getElementById('password');
    
    emailField.addEventListener('blur', function() {
        const error = validateEmail(this.value.trim());
        if (error) {
            showError('email', error);
        } else {
            hideError('email');
        }
    });
    
    emailField.addEventListener('input', function() {
        hideError('email');
    });
    
    passwordField.addEventListener('input', function() {
        hideError('password');
    });
});

// Store authentication data
function storeAuthData(data) {
    localStorage.setItem('accessToken', data.accessToken);
    localStorage.setItem('user', JSON.stringify(data.user));
}

// Clear authentication data
function clearAuthData() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
}

// Check if user is already logged in
function checkAuthStatus() {
    const token = localStorage.getItem('accessToken');
    const user = localStorage.getItem('user');
    
    if (token && user) {
        // Redirect to user account page
        window.location.href = 'useracc.html';
    }
}

// Call on page load
document.addEventListener('DOMContentLoaded', checkAuthStatus);

// Form submission
document.getElementById('loginForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Hide previous messages
    hideMessage('successMessage');
    hideMessage('generalError');
    hideError('email');
    hideError('password');
    
    // Get form values
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    // Validate fields
    let isValid = true;
    
    const emailError = validateEmail(email);
    if (emailError) {
        showError('email', emailError);
        isValid = false;
    }
    
    const passwordError = validatePassword(password);
    if (passwordError) {
        showError('password', passwordError);
        isValid = false;
    }
    
    if (!isValid) {
        return;
    }
    
    // Show loading state
    setLoading(true);
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            credentials: 'include', // Include cookies for refresh token
            body: JSON.stringify({
                email: email,
                password: password
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('successMessage', 'Login successful! Redirecting...');
            
            // Store authentication data
            storeAuthData(data.data);
            
            // Redirect to user account page after 1 second
            setTimeout(() => {
                window.location.href = 'useracc.html';
            }, 1000);
            
        } else {
            if (data.errors && data.errors.length > 0) {
                // Show validation errors
                data.errors.forEach(error => {
                    const fieldName = error.path || error.param;
                    if (fieldName) {
                        showError(fieldName, error.msg);
                    }
                });
            } else {
                showMessage('generalError', data.message || 'Login failed', true);
            }
        }
        
    } catch (error) {
        console.error('Login error:', error);
        showMessage('generalError', 'Network error. Please try again.', true);
    } finally {
        setLoading(false);
    }
});

// Handle Enter key in password field
document.getElementById('password').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('loginForm').dispatchEvent(new Event('submit'));
    }
});