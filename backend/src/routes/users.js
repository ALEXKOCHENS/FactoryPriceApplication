const express = require("express");
const userController = require("../controllers/userController");
const { authenticateToken } = require("../middleware/auth");

const router = express.Router();

// Check if userController functions exist
if (userController.getProfile) {
  router.get("/profile", authenticateToken, userController.getProfile);
  router.put("/profile", authenticateToken, userController.updateProfile);
  router.get("/orders", authenticateToken, userController.getUserOrders);
  router.get("/wishlist", authenticateToken, userController.getUserWishlist);
  router.get("/addresses", authenticateToken, userController.getUserAddresses);
} else {
  // Fallback routes
  router.get("/profile", authenticateToken, (req, res) => {
    res.json({ success: false, error: "Profile endpoint not implemented" });
  });
  router.get("/orders", authenticateToken, (req, res) => {
    res.json({ success: true, orders: [] });
  });
  router.get("/wishlist", authenticateToken, (req, res) => {
    res.json({ success: true, wishlist: [] });
  });
  router.get("/addresses", authenticateToken, (req, res) => {
    res.json({ success: true, addresses: [] });
  });
}

module.exports = router;