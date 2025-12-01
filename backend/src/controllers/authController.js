const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const knex = require("../../../src/db/knex");

// User Registration
const preRegister = async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;

    // Check if user exists
    const existingUser = await knex("users").where("email", email).first();
    if (existingUser) {
      return res.status(400).json({
        success: false,
        error: "User already exists"
      });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12);

    // Create user
    const [user] = await knex("users").insert({
      email,
      password: passwordHash,
      first_name: firstName,
      last_name: lastName,
      status: "active"
    }).returning("*");

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name
      }
    });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({
      success: false,
      error: "Registration failed"
    });
  }
};

// User Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await knex("users").where("email", email).first();
    if (!user) {
      return res.status(401).json({
        success: false,
        error: "Invalid credentials"
      });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        error: "Invalid credentials"
      });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name
      }
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      success: false,
      error: "Login failed"
    });
  }
};

// Logout
const logout = (req, res) => {
  res.json({
    success: true,
    message: "Logged out successfully"
  });
};

// Placeholder functions
const completeRegistration = (req, res) => {
  res.json({ success: true, message: "Registration completed" });
};

const verifyEmail = (req, res) => {
  res.json({ success: true, message: "Email verified" });
};

const resendVerification = (req, res) => {
  res.json({ success: true, message: "Verification code sent" });
};

const forgotPassword = (req, res) => {
  res.json({ success: true, message: "Password reset email sent" });
};

const resetPassword = (req, res) => {
  res.json({ success: true, message: "Password reset successful" });
};

module.exports = {
  preRegister,
  login,
  logout,
  completeRegistration,
  verifyEmail,
  resendVerification,
  forgotPassword,
  resetPassword
};