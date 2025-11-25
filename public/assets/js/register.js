// Smart API Configuration - Auto-detects Railway backend
function getApiBaseUrl() {
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  
  // Local development
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:3000/api';
  }
  
  // Railway deployment - use same domain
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
function togglePassword(fieldId) {
    const field = document.getElementById(fieldId);
    const icon = field.nextElementSibling.querySelector('i');
    
    if (field.type === 'password') {
        field.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        field.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

// Validation functions
function validateName(name) {
    if (!name || name.trim().length < 2) {
        return 'Name must be at least 2 characters long';
    }
    if (!/^[a-zA-Z\s]+$/.test(name.trim())) {
        return 'Name can only contain letters and spaces';
    }
    return null;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return null;
}

function validatePhone(phone) {
    if (!phone) return null; // Optional field
    
    const phoneRegex = /^(077|078|0700|0701|0702|0703|0704|0705|0706)\d{7}$/;
    if (!phoneRegex.test(phone)) {
        return 'Please enter a valid Ugandan phone number (077/078/0700-0706)';
    }
    return null;
}

function validatePassword(password) {
    if (!password || password.length < 8) {
        return 'Password must be at least 8 characters long';
    }
    
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/;
    if (!passwordRegex.test(password)) {
        return 'Password must contain at least one uppercase letter, lowercase letter, number, and special character';
    }
    return null;
}

function validateConfirmPassword(password, confirmPassword) {
    if (password !== confirmPassword) {
        return 'Passwords do not match';
    }
    return null;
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
    const submitBtn = document.getElementById('registerBtn');
    
    if (isLoading) {
        loadingElement.style.display = 'block';
        submitBtn.disabled = true;
        submitBtn.textContent = 'Creating Account...';
    } else {
        loadingElement.style.display = 'none';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Create Account';
    }
}

// Real-time validation
document.addEventListener('DOMContentLoaded', function() {
    const fields = ['name', 'email', 'phone', 'password', 'confirmPassword'];
    
    fields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.addEventListener('blur', function() {
                validateField(fieldId);
            });
            
            field.addEventListener('input', function() {
                hideError(fieldId);
            });
        }
    });
});

function validateField(fieldId) {
    const field = document.getElementById(fieldId);
    const value = field.value.trim();
    let error = null;
    
    switch (fieldId) {
        case 'name':
            error = validateName(value);
            break;
        case 'email':
            error = validateEmail(value);
            break;
        case 'phone':
            error = validatePhone(value);
            break;
        case 'password':
            error = validatePassword(value);
            // Also validate confirm password if it has a value
            const confirmPassword = document.getElementById('confirmPassword').value;
            if (confirmPassword) {
                const confirmError = validateConfirmPassword(value, confirmPassword);
                if (confirmError) {
                    showError('confirmPassword', confirmError);
                } else {
                    hideError('confirmPassword');
                }
            }
            break;
        case 'confirmPassword':
            const password = document.getElementById('password').value;
            error = validateConfirmPassword(password, value);
            break;
    }
    
    if (error) {
        showError(fieldId, error);
        return false;
    } else {
        hideError(fieldId);
        return true;
    }
}

// Form submission
document.getElementById('registerForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Hide previous messages
    hideMessage('successMessage');
    hideMessage('generalError');
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim() || null,
        password: document.getElementById('password').value,
        confirmPassword: document.getElementById('confirmPassword').value
    };
    
    // Validate all fields
    let isValid = true;
    const fields = ['name', 'email', 'phone', 'password', 'confirmPassword'];
    
    fields.forEach(fieldId => {
        if (!validateField(fieldId)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showMessage('generalError', 'Please fix the errors above', true);
        return;
    }
    
    // Show loading state
    setLoading(true);
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                password: formData.password
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('successMessage', 'Registration successful! Please check your email for verification code.');
            
            // Store user data for verification page
            sessionStorage.setItem('registrationData', JSON.stringify({
                userId: data.data.userId,
                email: data.data.email,
                verificationCode: data.data.verificationCode // Remove in production
            }));
            
            // Redirect to verification page after 2 seconds
            setTimeout(() => {
                window.location.href = 'verify-email.html';
            }, 2000);
            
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
                showMessage('generalError', data.message || 'Registration failed', true);
            }
        }
        
    } catch (error) {
        console.error('Registration error:', error);
        showMessage('generalError', 'Network error. Please try again.', true);
    } finally {
        setLoading(false);
    }
});