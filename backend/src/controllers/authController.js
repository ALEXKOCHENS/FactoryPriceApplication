const { validationResult } = require('express-validator');
const authService = require('../services/authService');

class AuthController {
  async register(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }
      
      const { name, email, phone, password } = req.body;
      
      const result = await authService.registerUser({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        phone: phone?.trim(),
        password
      }, req);
      
      // In production, send email instead of returning code
      res.status(201).json({
        success: true,
        message: 'Registration successful. Please verify your email.',
        data: {
          userId: result.userId,
          email: result.email,
          // Remove this in production
          verificationCode: result.verificationCode
        }
      });
      
    } catch (error) {
      console.error('Registration error:', error);
      
      if (error.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
          success: false,
          message: 'Email already exists'
        });
      }
      
      res.status(500).json({
        success: false,
        message: 'Registration failed'
      });
    }
  }
  
  async verifyEmail(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }
      
      const { userId, code } = req.body;
      
      await authService.verifyEmail(userId, code);
      
      res.json({
        success: true,
        message: 'Email verified successfully. You can now login.'
      });
      
    } catch (error) {
      console.error('Email verification error:', error);
      
      res.status(400).json({
        success: false,
        message: error.message || 'Email verification failed'
      });
    }
  }
  
  async login(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }
      
      const { email, password } = req.body;
      
      const result = await authService.loginUser(
        email.toLowerCase().trim(),
        password,
        req
      );
      
      // Set refresh token as HTTP-only cookie
      res.cookie('refreshToken', result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
      });
      
      res.json({
        success: true,
        message: 'Login successful',
        data: {
          user: result.user,
          accessToken: result.accessToken
        }
      });
      
    } catch (error) {
      console.error('Login error:', error);
      
      res.status(401).json({
        success: false,
        message: error.message || 'Login failed'
      });
    }
  }
  
  async logout(req, res) {
    try {
      // Clear refresh token cookie
      res.clearCookie('refreshToken');
      
      res.json({
        success: true,
        message: 'Logout successful'
      });
      
    } catch (error) {
      console.error('Logout error:', error);
      
      res.status(500).json({
        success: false,
        message: 'Logout failed'
      });
    }
  }
  
  async resendVerification(req, res) {
    try {
      const { userId } = req.body;
      
      if (!userId) {
        return res.status(400).json({
          success: false,
          message: 'User ID is required'
        });
      }
      
      const result = await authService.resendVerificationCode(userId);
      
      res.json({
        success: true,
        message: 'Verification code sent successfully',
        // Remove this in production
        verificationCode: result.verificationCode
      });
      
    } catch (error) {
      console.error('Resend verification error:', error);
      
      res.status(400).json({
        success: false,
        message: error.message || 'Failed to resend verification code'
      });
    }
  }
}

module.exports = new AuthController();