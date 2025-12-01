const knex = require('../src/config/database');
const jwt = require('jsonwebtoken');
const config = require('../src/config/environment');

// Get user profile
const getProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Get user data
    const user = await knex('users')
      .select('id', 'full_name', 'email', 'phone', 'is_active', 'is_email_verified', 
              'profile_image_url', 'last_login_at', 'created_at')
      .where({ id: userId })
      .first();
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // Get order count
    const orderCount = await knex('orders')
      .where({ user_id: userId })
      .count('id as count')
      .first();
    
    // Get wallet balance (placeholder - implement wallet system)
    const walletBalance = 0; // TODO: Implement wallet system
    
    // Get points (placeholder - implement points system)
    const points = 0; // TODO: Implement points system
    
    res.json({
      success: true,
      user: {
        id: user.id,
        name: user.full_name,
        full_name: user.full_name,
        email: user.email,
        phone: user.phone,
        profileImage: user.profile_image_url,
        isActive: user.is_active,
        isEmailVerified: user.is_email_verified,
        lastLogin: user.last_login_at,
        memberSince: user.created_at,
        orderCount: parseInt(orderCount.count) || 0,
        walletBalance: walletBalance,
        points: points,
        membership: 'Basic Member' // TODO: Implement membership tiers
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch profile'
    });
  }
};

// Update user profile
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.userId;
    const { name, phone } = req.body;
    
    // Validate input
    if (!name || name.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Name must be at least 2 characters long'
      });
    }
    
    if (phone && !/^(077|078|0700|0701|0702|0703|0704|0705|0706)\d{7}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid Ugandan phone number'
      });
    }
    
    // Update user
    await knex('users')
      .where({ id: userId })
      .update({
        full_name: name.trim(),
        phone: phone || null,
        updated_at: knex.fn.now()
      });
    
    // Get updated user data
    const updatedUser = await knex('users')
      .select('id', 'full_name', 'email', 'phone', 'profile_image_url')
      .where({ id: userId })
      .first();
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: updatedUser.id,
        name: updatedUser.full_name,
        email: updatedUser.email,
        phone: updatedUser.phone,
        profileImage: updatedUser.profile_image_url
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update profile'
    });
  }
};

// Get user orders
const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Get user orders (placeholder - implement when orders system is ready)
    const orders = [];
    
    res.json({
      success: true,
      orders
    });
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch orders'
    });
  }
};

// Get user wishlist
const getUserWishlist = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Get user wishlist (placeholder - implement when wishlist system is ready)
    const wishlist = [];
    
    res.json({
      success: true,
      wishlist
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch wishlist'
    });
  }
};

// Get user addresses
const getUserAddresses = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // Get user addresses
    const addresses = await knex('user_addresses')
      .select('*')
      .where({ user_id: userId })
      .orderBy('is_default', 'desc');
    
    res.json({
      success: true,
      addresses: addresses.map(addr => ({
        id: addr.id,
        name: `${addr.address_line1}`,
        phone: addr.phone || 'N/A',
        street: `${addr.address_line1}${addr.address_line2 ? ', ' + addr.address_line2 : ''}`,
        city: addr.city,
        region: addr.state,
        isDefault: addr.is_default
      }))
    });
  } catch (error) {
    console.error('Get addresses error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch addresses'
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