const { validationResult } = require("express-validator");
const authService = require("../services/authService");

class AuthController {
  // Step 1-3: Pre-registration endpoint
  async preRegister(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { name, email, phone, password } = req.body;

      const result = await authService.preRegisterUser(
        {
          name: name.trim(),
          email: email.toLowerCase().trim(),
          phone: phone?.trim(),
          password,
        },
        req
      );

      // In production, send email instead of returning code
      res.status(200).json({
        success: true,
        message: "Please check your email for the verification code.",
        data: {
          tempToken: result.tempToken,
          email: result.email,
          expiresAt: result.expiresAt,
          // Remove this in production
          verificationCode: result.verificationCode,
        },
      });
    } catch (error) {
      console.error("Pre-registration error:", error);

      if (error.message === "Email already exists") {
        return res.status(409).json({
          success: false,
          message: "Email already exists",
        });
      }

      res.status(500).json({
        success: false,
        message: error.message || "Pre-registration failed",
      });
    }
  }

  // Step 4-6: Complete registration after OTP verification
  async completeRegistration(req, res) {
    try {
      const { tempToken, otpCode } = req.body;

      if (!tempToken || !otpCode) {
        return res.status(400).json({
          success: false,
          message: "Temporary token and OTP code are required",
        });
      }

      const result = await authService.completeRegistration(
        tempToken,
        otpCode,
        req
      );

      // Set refresh token as HTTP-only cookie
      res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });

      res.status(201).json({
        success: true,
        message: "Registration completed successfully",
        data: {
          user: result.user,
          accessToken: result.accessToken,
        },
      });
    } catch (error) {
      console.error("Complete registration error:", error);

      res.status(400).json({
        success: false,
        message: error.message || "Registration completion failed",
      });
    }
  }

  async verifyEmail(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { userId, code } = req.body;

      await authService.verifyEmail(userId, code);

      res.json({
        success: true,
        message: "Email verified successfully. You can now login.",
      });
    } catch (error) {
      console.error("Email verification error:", error);

      res.status(400).json({
        success: false,
        message: error.message || "Email verification failed",
      });
    }
  }

  async login(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: errors.array(),
        });
      }

      const { email, password } = req.body;

      const result = await authService.loginUser(
        email.toLowerCase().trim(),
        password,
        req
      );

      // Set refresh token as HTTP-only cookie
      res.cookie("refreshToken", result.refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });

      res.json({
        success: true,
        message: "Login successful",
        data: {
          user: result.user,
          accessToken: result.accessToken,
        },
      });
    } catch (error) {
      console.error("Login error:", error);

      res.status(401).json({
        success: false,
        message: error.message || "Login failed",
      });
    }
  }

  async logout(req, res) {
    try {
      // Clear refresh token cookie
      res.clearCookie("refreshToken");

      res.json({
        success: true,
        message: "Logout successful",
      });
    } catch (error) {
      console.error("Logout error:", error);

      res.status(500).json({
        success: false,
        message: "Logout failed",
      });
    }
  }

  async resendVerification(req, res) {
    try {
      const { userId } = req.body;

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: "User ID is required",
        });
      }

      const result = await authService.resendVerificationCode(userId);

      res.json({
        success: true,
        message: "Verification code sent successfully",
        // Remove this in production
        verificationCode: result.verificationCode,
      });
    } catch (error) {
      console.error("Resend verification error:", error);

      res.status(400).json({
        success: false,
        message: error.message || "Failed to resend verification code",
      });
    }
  }

  // Forgot password - send reset OTP
  async forgotPassword(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({
          success: false,
          message: "Email is required",
        });
      }

      const result = await authService.initiatePasswordReset(email);

      res.json({
        success: true,
        message: "Password reset code sent to your email",
        // Remove this in production
        resetCode: result.resetCode,
      });
    } catch (error) {
      console.error("Forgot password error:", error);

      // Don't reveal if email exists or not for security
      res.json({
        success: true,
        message: "If the email exists, a reset code has been sent",
      });
    }
  }

  // Reset password with OTP
  async resetPassword(req, res) {
    try {
      const { email, resetCode, newPassword } = req.body;

      if (!email || !resetCode || !newPassword) {
        return res.status(400).json({
          success: false,
          message: "Email, reset code, and new password are required",
        });
      }

      await authService.resetPassword(email, resetCode, newPassword);

      res.json({
        success: true,
        message: "Password reset successfully",
      });
    } catch (error) {
      console.error("Reset password error:", error);

      res.status(400).json({
        success: false,
        message: error.message || "Password reset failed",
      });
    }
  }
}

module.exports = new AuthController();
