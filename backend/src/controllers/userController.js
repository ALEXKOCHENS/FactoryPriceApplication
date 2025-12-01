const db = require("../config/database");

// Get user profile
const getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const userResult = await db.query(
      `SELECT id, full_name, email, phone, profile_image_url, is_active, 
              is_email_verified, last_login_at, created_at 
       FROM users WHERE id = $1`,
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: "User not found"
      });
    }

    const user = userResult.rows[0];

    // Get order count and total spent
    const orderStats = await db.query(
      `SELECT COUNT(*) as order_count, 
              COALESCE(SUM(total_amount), 0) as total_spent
       FROM orders WHERE user_id = $1`,
      [userId]
    );

    // Get wishlist count
    const wishlistCount = await db.query(
      `SELECT COUNT(*) as wishlist_count FROM wishlists WHERE user_id = $1`,
      [userId]
    );

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.full_name,
        email: user.email,
        phone: user.phone || null,
        profileImage: user.profile_image_url,
        walletBalance: 920000, // Mock wallet balance
        membership: "Gold Member",
        points: 1250, // Mock points
        orderCount: parseInt(orderStats.rows[0].order_count) || 0,
        totalSpent: parseFloat(orderStats.rows[0].total_spent) || 0,
        wishlistCount: parseInt(wishlistCount.rows[0].wishlist_count) || 0,
        isActive: user.is_active,
        isEmailVerified: user.is_email_verified,
        lastLogin: user.last_login_at,
        joinDate: user.created_at
      }
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to get profile"
    });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { fullName, phone } = req.body;

    // Input validation
    if (!fullName || fullName.trim().length < 2) {
      return res.status(400).json({
        success: false,
        error: "Full name must be at least 2 characters"
      });
    }

    if (phone && !/^\+?[1-9]\d{1,14}$/.test(phone.replace(/\s/g, ''))) {
      return res.status(400).json({
        success: false,
        error: "Invalid phone number format"
      });
    }

    await db.query(
      `UPDATE users SET full_name = $1, phone = $2, updated_at = NOW() 
       WHERE id = $3`,
      [fullName.trim(), phone || null, userId]
    );

    res.json({
      success: true,
      message: "Profile updated successfully"
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to update profile"
    });
  }
};

// Get user orders
const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const ordersResult = await db.query(
      `SELECT o.id, o.total_amount, os.status_name as status, o.created_at,
              STRING_AGG(p.name, ', ') as items_summary
       FROM orders o
       LEFT JOIN order_statuses os ON o.status_id = os.id
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.user_id = $1
       GROUP BY o.id, o.total_amount, os.status_name, o.created_at
       ORDER BY o.created_at DESC
       LIMIT 10`,
      [userId]
    );

    res.json({
      success: true,
      orders: ordersResult.rows.map(order => ({
        id: order.id,
        total: parseFloat(order.total_amount),
        status: order.status || 'pending',
        date: order.created_at,
        items: order.items_summary || "Order items"
      }))
    });
  } catch (error) {
    console.error("Get orders error:", error);
    res.json({
      success: true,
      orders: []
    });
  }
};

// Get user wishlist
const getUserWishlist = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const wishlistResult = await db.query(
      `SELECT p.id, p.name, p.price, pi.image_url, w.created_at
       FROM wishlists w
       JOIN products p ON w.product_id = p.id
       LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.is_primary = true
       WHERE w.user_id = $1
       ORDER BY w.created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      wishlist: wishlistResult.rows.map(item => ({
        id: item.id,
        name: item.name,
        price: parseFloat(item.price),
        image: item.image_url || 'https://via.placeholder.com/300x300',
        addedDate: new Date(item.created_at).toLocaleDateString()
      }))
    });
  } catch (error) {
    console.error("Get wishlist error:", error);
    res.json({
      success: true,
      wishlist: []
    });
  }
};

// Get user addresses
const getUserAddresses = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const addressesResult = await db.query(
      `SELECT id, full_name, phone_number, street_address, city, 
              state_province, postal_code, country, is_default, created_at
       FROM user_addresses 
       WHERE user_id = $1 
       ORDER BY is_default DESC, created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      addresses: addressesResult.rows.map(addr => ({
        id: addr.id,
        name: addr.full_name,
        phone: addr.phone_number,
        street: addr.street_address,
        city: addr.city,
        region: addr.state_province,
        postalCode: addr.postal_code,
        country: addr.country,
        isDefault: addr.is_default
      }))
    });
  } catch (error) {
    console.error("Get addresses error:", error);
    res.json({
      success: true,
      addresses: []
    });
  }
};

module.exports = {
  getProfile,
  updateProfile,
  getUserOrders,
  getUserWishlist,
  getUserAddresses
};