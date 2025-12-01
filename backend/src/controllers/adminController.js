const db = require("../config/database");

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    // Get total revenue
    const revenueResult = await db.query(
      `SELECT COALESCE(SUM(total_amount), 0) as total_revenue 
       FROM orders WHERE status_id IN (
         SELECT id FROM order_statuses WHERE status_name IN ('completed', 'delivered')
       )`
    );

    // Get total orders
    const ordersResult = await db.query(
      `SELECT COUNT(*) as total_orders FROM orders`
    );

    // Get new customers (last 30 days)
    const customersResult = await db.query(
      `SELECT COUNT(*) as new_customers 
       FROM users 
       WHERE created_at >= NOW() - INTERVAL '30 days'`
    );

    // Get products sold
    const productsResult = await db.query(
      `SELECT COALESCE(SUM(quantity), 0) as products_sold 
       FROM order_items oi
       JOIN orders o ON oi.order_id = o.id
       WHERE o.status_id IN (
         SELECT id FROM order_statuses WHERE status_name IN ('completed', 'delivered')
       )`
    );

    // Calculate changes (mock data for now)
    const changes = [12.5, 8.3, 15.2, 6.7]; // Revenue, Orders, Customers, Products

    res.json({
      success: true,
      stats: {
        totalRevenue: parseFloat(revenueResult.rows[0].total_revenue),
        totalOrders: parseInt(ordersResult.rows[0].total_orders),
        newCustomers: parseInt(customersResult.rows[0].new_customers),
        productsSold: parseInt(productsResult.rows[0].products_sold),
        changes: changes
      }
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to get dashboard statistics"
    });
  }
};

// Get user statistics
const getUserStats = async (req, res) => {
  try {
    // Get total users
    const totalUsersResult = await db.query(
      `SELECT COUNT(*) as total_users FROM users WHERE is_active = true`
    );

    // Get new users today
    const newTodayResult = await db.query(
      `SELECT COUNT(*) as new_today 
       FROM users 
       WHERE DATE(created_at) = CURRENT_DATE`
    );

    // Get verified users
    const verifiedResult = await db.query(
      `SELECT COUNT(*) as verified_users 
       FROM users 
       WHERE is_email_verified = true`
    );

    // Calculate change percentage (mock for now)
    const change = 15.2;

    res.json({
      success: true,
      stats: {
        totalUsers: parseInt(totalUsersResult.rows[0].total_users),
        newToday: parseInt(newTodayResult.rows[0].new_today),
        verifiedUsers: parseInt(verifiedResult.rows[0].verified_users),
        change: change
      }
    });
  } catch (error) {
    console.error("User stats error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to get user statistics"
    });
  }
};

// Get admin statistics
const getAdminStats = async (req, res) => {
  try {
    // Get total admins
    const totalAdminsResult = await db.query(
      `SELECT COUNT(*) as total_admins FROM admins`
    );

    // Get active admins
    const activeAdminsResult = await db.query(
      `SELECT COUNT(*) as active_admins 
       FROM admins 
       WHERE status = 'active'`
    );

    // Get suspended admins
    const suspendedAdminsResult = await db.query(
      `SELECT COUNT(*) as suspended_admins 
       FROM admins 
       WHERE status = 'suspended'`
    );

    res.json({
      success: true,
      stats: {
        totalAdmins: parseInt(totalAdminsResult.rows[0].total_admins),
        activeAdmins: parseInt(activeAdminsResult.rows[0].active_admins),
        suspendedAdmins: parseInt(suspendedAdminsResult.rows[0].suspended_admins)
      }
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to get admin statistics"
    });
  }
};

// Get recent users for admin dashboard
const getRecentUsers = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    
    const usersResult = await db.query(
      `SELECT id, full_name, email, is_email_verified, is_active, 
              last_login_at, created_at
       FROM users 
       ORDER BY created_at DESC 
       LIMIT $1`,
      [limit]
    );

    res.json({
      success: true,
      users: usersResult.rows.map(user => ({
        id: user.id,
        name: user.full_name,
        email: user.email,
        isVerified: user.is_email_verified,
        isActive: user.is_active,
        lastLogin: user.last_login_at,
        joinDate: user.created_at
      }))
    });
  } catch (error) {
    console.error("Recent users error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to get recent users"
    });
  }
};

// Get user details for admin
const getUserDetails = async (req, res) => {
  try {
    const userId = req.params.id;
    
    const userResult = await db.query(
      `SELECT u.*, 
              COUNT(DISTINCT o.id) as order_count,
              COALESCE(SUM(o.total_amount), 0) as total_spent,
              COUNT(DISTINCT w.id) as wishlist_count
       FROM users u
       LEFT JOIN orders o ON u.id = o.user_id
       LEFT JOIN wishlists w ON u.id = w.user_id
       WHERE u.id = $1
       GROUP BY u.id`,
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: "User not found"
      });
    }

    const user = userResult.rows[0];

    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.full_name,
        email: user.email,
        phone: user.phone,
        isActive: user.is_active,
        isVerified: user.is_email_verified,
        orderCount: parseInt(user.order_count),
        totalSpent: parseFloat(user.total_spent),
        wishlistCount: parseInt(user.wishlist_count),
        lastLogin: user.last_login_at,
        joinDate: user.created_at,
        failedAttempts: user.failed_login_attempts,
        isLocked: user.is_locked
      }
    });
  } catch (error) {
    console.error("User details error:", error);
    res.status(500).json({
      success: false,
      error: "Failed to get user details"
    });
  }
};

module.exports = {
  getDashboardStats,
  getUserStats,
  getAdminStats,
  getRecentUsers,
  getUserDetails
};