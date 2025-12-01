const knex = require('../../src/config/database');

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    // Get total revenue (placeholder - implement when orders/payments are ready)
    const totalRevenue = 0;

    // Get total orders
    const ordersResult = await knex('orders').count('id as count').first();
    const totalOrders = parseInt(ordersResult.count) || 0;

    // Get new customers (users registered in last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const newCustomersResult = await knex('users')
      .where('created_at', '>=', thirtyDaysAgo)
      .count('id as count')
      .first();
    const newCustomers = parseInt(newCustomersResult.count) || 0;

    // Get products sold (placeholder - implement when order_items are ready)
    const productsSold = 0;

    // Calculate changes (placeholder - implement historical comparison)
    const changes = [0, 0, 0, 0]; // Revenue, Orders, Customers, Products

    res.json({
      success: true,
      stats: {
        totalRevenue,
        totalOrders,
        newCustomers,
        productsSold,
        changes
      }
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch dashboard statistics'
    });
  }
};

// Get user statistics
const getUserStats = async (req, res) => {
  try {
    // Get total users
    const totalUsersResult = await knex('users').count('id as count').first();
    const totalUsers = parseInt(totalUsersResult.count) || 0;

    // Get active users
    const activeUsersResult = await knex('users')
      .where('is_active', true)
      .count('id as count')
      .first();
    const activeUsers = parseInt(activeUsersResult.count) || 0;

    // Get verified users
    const verifiedUsersResult = await knex('users')
      .where('is_email_verified', true)
      .count('id as count')
      .first();
    const verifiedUsers = parseInt(verifiedUsersResult.count) || 0;

    // Calculate change from last period (placeholder)
    const change = 0;

    res.json({
      success: true,
      stats: {
        totalUsers,
        activeUsers,
        verifiedUsers,
        change
      }
    });
  } catch (error) {
    console.error('User stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user statistics'
    });
  }
};

// Get admin statistics
const getAdminStats = async (req, res) => {
  try {
    // Get total admins
    const totalAdminsResult = await knex('admins').count('id as count').first();
    const totalAdmins = parseInt(totalAdminsResult.count) || 0;

    // Get active admins
    const activeAdminsResult = await knex('admins')
      .where('is_active', true)
      .count('id as count')
      .first();
    const activeAdmins = parseInt(activeAdminsResult.count) || 0;

    // Get suspended admins
    const suspendedAdminsResult = await knex('admins')
      .where('is_active', false)
      .count('id as count')
      .first();
    const suspendedAdmins = parseInt(suspendedAdminsResult.count) || 0;

    res.json({
      success: true,
      stats: {
        totalAdmins,
        activeAdmins,
        suspendedAdmins
      }
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch admin statistics'
    });
  }
};

module.exports = {
  getDashboardStats,
  getUserStats,
  getAdminStats
};