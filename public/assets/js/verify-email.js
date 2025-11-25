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

let registrationData = null;
let resendCountdown = 0;
let countdownInterval = null;

// Theme functionality
function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const isLight = document.body.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    
    const icon = document.querySelector('.theme-toggle i');
    icon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
}

// Load saved theme and registration data
document.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        document.querySelector('.theme-toggle i').className = 'fas fa-moon';
    }
    
    // Get registration data
    const storedData = sessionStorage.getItem('registrationData');
    if (!storedData) {
        window.location.href = 'register.html';
        return;
    }
    
    registrationData = JSON.parse(storedData);
    document.getElementById('emailDisplay').textContent = registrationData.email;
    
    // Auto-fill verification code if available (development only)
    if (registrationData.verificationCode) {
        const code = registrationData.verificationCode;
        for (let i = 0; i < 6; i++) {
            const input = document.getElementById(`code${i + 1}`);
            if (input && code[i]) {
                input.value = code[i];
            }
        }
    }
    
    // Start resend countdown
    startResendCountdown(60); // 60 seconds
});

// Code input navigation
function moveToNext(current, nextId) {
    if (current.value.length === 1 && nextId) {
        document.getElementById(nextId).focus();
    }
    
    // Auto-submit when all fields are filled
    if (current.id === 'code6' && current.value.length === 1) {
        const allFilled = Array.from({length: 6}, (_, i) => 
            document.getElementById(`code${i + 1}`).value
        ).every(val => val.length === 1);
        
        if (allFilled) {
            setTimeout(() => {
                document.getElementById('verifyForm').dispatchEvent(new Event('submit'));
            }, 100);
        }
    }
}

function moveToPrev(current, prevId, event) {
    if (event.key === 'Backspace' && current.value.length === 0 && prevId) {
        document.getElementById(prevId).focus();
    }
}

// Get verification code from inputs
function getVerificationCode() {
    let code = '';
    for (let i = 1; i <= 6; i++) {
        const input = document.getElementById(`code${i}`);
        code += input.value;
    }
    return code;
}

// Clear verification code inputs
function clearVerificationCode() {
    for (let i = 1; i <= 6; i++) {
        document.getElementById(`code${i}`).value = '';
    }
    document.getElementById('code1').focus();
}

// Show message
function showMessage(elementId, message, isError = false) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
        
        // Hide the other message type
        const otherElement = document.getElementById(isError ? 'successMessage' : 'errorMessage');
        if (otherElement) {
            otherElement.style.display = 'none';
        }
    }
}

// Hide message
function hideMessage(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = 'none';
    }
}

// Show/hide loading state
function setLoading(isLoading) {
    const loadingElement = document.getElementById('loading');
    const submitBtn = document.getElementById('verifyBtn');
    
    if (isLoading) {
        loadingElement.style.display = 'block';
        submitBtn.disabled = true;
        submitBtn.textContent = 'Verifying...';
    } else {
        loadingElement.style.display = 'none';
        submitBtn.disabled = false;
        submitBtn.textContent = 'Verify Email';
    }
}

// Start resend countdown
function startResendCountdown(seconds) {
    resendCountdown = seconds;
    const resendBtn = document.getElementById('resendBtn');
    const countdownElement = document.getElementById('countdown');
    
    resendBtn.disabled = true;
    
    countdownInterval = setInterval(() => {
        if (resendCountdown > 0) {
            countdownElement.textContent = `Resend code in ${resendCountdown} seconds`;
            resendCountdown--;
        } else {
            countdownElement.textContent = '';
            resendBtn.disabled = false;
            clearInterval(countdownInterval);
        }
    }, 1000);
}

// Resend verification code
async function resendCode() {
    if (!registrationData) return;
    
    const resendBtn = document.getElementById('resendBtn');
    resendBtn.disabled = true;
    resendBtn.textContent = 'Sending...';
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/resend-verification`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId: registrationData.userId
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('successMessage', 'Verification code sent successfully!');
            startResendCountdown(60);
        } else {
            showMessage('errorMessage', data.message || 'Failed to resend code', true);
            resendBtn.disabled = false;
        }
        
    } catch (error) {
        console.error('Resend error:', error);
        showMessage('errorMessage', 'Network error. Please try again.', true);
        resendBtn.disabled = false;
    } finally {
        resendBtn.textContent = 'Resend Code';
    }
}

// Form submission
document.getElementById('verifyForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    if (!registrationData) {
        window.location.href = 'register.html';
        return;
    }
    
    // Hide previous messages
    hideMessage('successMessage');
    hideMessage('errorMessage');
    
    const code = getVerificationCode();
    
    // Validate code
    if (code.length !== 6 || !/^\d{6}$/.test(code)) {
        showMessage('errorMessage', 'Please enter a valid 6-digit code', true);
        return;
    }
    
    // Show loading state
    setLoading(true);
    
    try {
        const response = await fetch(`${API_BASE_URL}/auth/verify-email`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                userId: registrationData.userId,
                code: code
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showMessage('successMessage', 'Email verified successfully! Redirecting to login...');
            
            // Clear registration data
            sessionStorage.removeItem('registrationData');
            
            // Redirect to login page after 2 seconds
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
            
        } else {
            showMessage('errorMessage', data.message || 'Verification failed', true);
            clearVerificationCode();
        }
        
    } catch (error) {
        console.error('Verification error:', error);
        showMessage('errorMessage', 'Network error. Please try again.', true);
        clearVerificationCode();
    } finally {
        setLoading(false);
    }
});

// Handle paste event for verification code
document.addEventListener('paste', function(e) {
    const target = e.target;
    if (target.classList.contains('code-input')) {
        e.preventDefault();
        const paste = (e.clipboardData || window.clipboardData).getData('text');
        
        if (/^\d{6}$/.test(paste)) {
            for (let i = 0; i < 6; i++) {
                const input = document.getElementById(`code${i + 1}`);
                if (input) {
                    input.value = paste[i];
                }
            }
            
            // Auto-submit after paste
            setTimeout(() => {
                document.getElementById('verifyForm').dispatchEvent(new Event('submit'));
            }, 100);
        }
    }
});