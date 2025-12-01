/**
 * Migration: Create all e-commerce tables
 * This migration creates all 29 tables for the FactoryPrice Enterprise E-commerce Application
 */

exports.up = function(knex) {
  return knex.schema
    // 1. Roles table
    .createTable('roles', table => {
      table.increments('id').primary();
      table.string('name', 50).notNullable().unique();
      table.text('description');
      table.jsonb('permissions').defaultTo('{}');
      table.timestamps(true, true);
    })
    
    // 2. Users table
    .createTable('users', table => {
      table.increments('id').primary();
      table.string('full_name', 255).notNullable();
      table.string('email', 255).notNullable().unique();
      table.string('password_hash', 255).notNullable();
      table.string('salt', 255);
      table.string('profile_image_url', 500);
      table.string('phone', 20);
      table.integer('role_id').unsigned().references('id').inTable('roles').onDelete('SET NULL');
      table.boolean('is_active').defaultTo(false);
      table.boolean('is_email_verified').defaultTo(false);
      table.integer('failed_login_attempts').defaultTo(0);
      table.boolean('is_locked').defaultTo(false);
      table.timestamp('locked_until');
      table.timestamp('last_login_at');
      table.string('last_ip', 45);
      table.boolean('two_factor_enabled').defaultTo(false);
      table.string('two_factor_secret', 255);
      table.string('verification_token', 255);
      table.timestamp('verification_token_expires');
      table.string('password_reset_token', 255);
      table.timestamp('password_reset_expires');
      table.timestamps(true, true);
      
      table.index('email');
      table.index('is_active');
      table.index('is_email_verified');
      table.index('verification_token');
    })
    
    // 3. Admins table
    .createTable('admins', table => {
      table.increments('id').primary();
      table.string('username', 100).notNullable().unique();
      table.string('email', 255).notNullable().unique();
      table.string('password_hash', 255).notNullable();
      table.integer('role_id').unsigned().references('id').inTable('roles').onDelete('SET NULL');
      table.timestamp('last_login_at');
      table.integer('failed_login_attempts').defaultTo(0);
      table.boolean('is_locked').defaultTo(false);
      table.boolean('is_active').defaultTo(true);
      table.timestamp('password_updated_at');
      table.boolean('two_factor_enabled').defaultTo(false);
      table.string('two_factor_secret', 255);
      table.string('last_ip', 45);
      table.timestamps(true, true);
      
      table.index('email');
      table.index('username');
      table.index('role_id');
    })
    
    // 4. User Addresses table
    .createTable('user_addresses', table => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.string('address_line1', 255).notNullable();
      table.string('address_line2', 255);
      table.string('city', 100).notNullable();
      table.string('state', 100).notNullable();
      table.string('postal_code', 20).notNullable();
      table.string('country', 100).notNullable();
      table.boolean('is_default').defaultTo(false);
      table.timestamps(true, true);
      
      table.index('user_id');
    })
    
    // 5. Product Categories table
    .createTable('product_categories', table => {
      table.increments('id').primary();
      table.string('name', 100).notNullable();
      table.string('slug', 100).notNullable().unique();
      table.integer('parent_id').unsigned().references('id').inTable('product_categories').onDelete('SET NULL');
      table.text('description');
      table.string('image_url', 500);
      table.timestamps(true, true);
      
      table.index('slug');
      table.index('parent_id');
    })
    
    // 6. Products table
    .createTable('products', table => {
      table.increments('id').primary();
      table.string('name', 255).notNullable();
      table.string('slug', 255).notNullable().unique();
      table.text('description');
      table.integer('category_id').unsigned().references('id').inTable('product_categories').onDelete('SET NULL');
      table.decimal('base_price', 10, 2).notNullable();
      table.boolean('is_active').defaultTo(true);
      table.timestamps(true, true);
      
      table.index('slug');
      table.index('category_id');
      table.index('is_active');
    })
    
    // 7. Product Images table
    .createTable('product_images', table => {
      table.increments('id').primary();
      table.integer('product_id').unsigned().notNullable().references('id').inTable('products').onDelete('CASCADE');
      table.string('url', 500).notNullable();
      table.string('alt_text', 255);
      table.boolean('is_primary').defaultTo(false);
      table.integer('display_order').defaultTo(0);
      table.timestamps(true, true);
      
      table.index('product_id');
    })
    
    // 8. Product Tags table
    .createTable('product_tags', table => {
      table.increments('id').primary();
      table.integer('product_id').unsigned().notNullable().references('id').inTable('products').onDelete('CASCADE');
      table.string('name', 50).notNullable();
      table.string('slug', 50).notNullable();
      table.timestamps(true, true);
      
      table.index('product_id');
      table.index('slug');
    })
    
    // 9. Product Variants table
    .createTable('product_variants', table => {
      table.increments('id').primary();
      table.integer('product_id').unsigned().notNullable().references('id').inTable('products').onDelete('CASCADE');
      table.string('sku', 100).notNullable().unique();
      table.decimal('price', 10, 2).notNullable();
      table.jsonb('attributes').defaultTo('{}'); // e.g., {color: 'red', size: 'L'}
      table.timestamps(true, true);
      
      table.index('product_id');
      table.index('sku');
    })
    
    // 10. Warehouses table
    .createTable('warehouses', table => {
      table.increments('id').primary();
      table.string('name', 100).notNullable();
      table.string('location', 255).notNullable();
      table.integer('capacity').defaultTo(0);
      table.timestamps(true, true);
    })
    
    // 11. Inventory table
    .createTable('inventory', table => {
      table.increments('id').primary();
      table.integer('variant_id').unsigned().notNullable().references('id').inTable('product_variants').onDelete('CASCADE');
      table.integer('warehouse_id').unsigned().notNullable().references('id').inTable('warehouses').onDelete('CASCADE');
      table.integer('quantity').defaultTo(0);
      table.integer('reserved_quantity').defaultTo(0);
      table.timestamps(true, true);
      
      table.index('variant_id');
      table.index('warehouse_id');
      table.unique(['variant_id', 'warehouse_id']);
    })
    
    // 12. Order Statuses table
    .createTable('order_statuses', table => {
      table.increments('id').primary();
      table.string('name', 50).notNullable().unique();
      table.text('description');
      table.timestamps(true, true);
    })
    
    // 13. Orders table
    .createTable('orders', table => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.integer('status_id').unsigned().notNullable().references('id').inTable('order_statuses').onDelete('RESTRICT');
      table.decimal('total_amount', 10, 2).notNullable();
      table.integer('shipping_address_id').unsigned().references('id').inTable('user_addresses').onDelete('SET NULL');
      table.integer('billing_address_id').unsigned().references('id').inTable('user_addresses').onDelete('SET NULL');
      table.timestamps(true, true);
      
      table.index('user_id');
      table.index('status_id');
    })
    
    // 14. Order Items table
    .createTable('order_items', table => {
      table.increments('id').primary();
      table.integer('order_id').unsigned().notNullable().references('id').inTable('orders').onDelete('CASCADE');
      table.integer('variant_id').unsigned().notNullable().references('id').inTable('product_variants').onDelete('RESTRICT');
      table.integer('quantity').notNullable();
      table.decimal('unit_price', 10, 2).notNullable();
      table.decimal('total_price', 10, 2).notNullable();
      table.timestamps(true, true);
      
      table.index('order_id');
      table.index('variant_id');
    })
    
    // 15. Payments table
    .createTable('payments', table => {
      table.increments('id').primary();
      table.integer('order_id').unsigned().notNullable().references('id').inTable('orders').onDelete('CASCADE');
      table.decimal('amount', 10, 2).notNullable();
      table.string('provider', 50).notNullable(); // e.g., 'stripe', 'paypal'
      table.enum('status', ['pending', 'completed', 'failed', 'refunded']).defaultTo('pending');
      table.string('transaction_id', 255);
      table.timestamps(true, true);
      
      table.index('order_id');
      table.index('transaction_id');
    })
    
    // 16. Refunds table
    .createTable('refunds', table => {
      table.increments('id').primary();
      table.integer('payment_id').unsigned().notNullable().references('id').inTable('payments').onDelete('CASCADE');
      table.integer('order_id').unsigned().notNullable().references('id').inTable('orders').onDelete('CASCADE');
      table.decimal('amount', 10, 2).notNullable();
      table.text('reason');
      table.enum('status', ['pending', 'approved', 'rejected', 'completed']).defaultTo('pending');
      table.timestamps(true, true);
      
      table.index('payment_id');
      table.index('order_id');
    })
    
    // 17. Shipping Methods table
    .createTable('shipping_methods', table => {
      table.increments('id').primary();
      table.string('name', 100).notNullable();
      table.decimal('cost', 10, 2).notNullable();
      table.string('estimated_delivery_time', 100);
      table.timestamps(true, true);
    })
    
    // 18. Shipments table
    .createTable('shipments', table => {
      table.increments('id').primary();
      table.integer('order_id').unsigned().notNullable().references('id').inTable('orders').onDelete('CASCADE');
      table.integer('shipping_method_id').unsigned().references('id').inTable('shipping_methods').onDelete('SET NULL');
      table.string('tracking_number', 100);
      table.enum('status', ['pending', 'shipped', 'in_transit', 'delivered', 'failed']).defaultTo('pending');
      table.timestamp('shipped_at');
      table.timestamps(true, true);
      
      table.index('order_id');
      table.index('tracking_number');
    })
    
    // 19. Tracking Numbers table
    .createTable('tracking_numbers', table => {
      table.increments('id').primary();
      table.integer('shipment_id').unsigned().notNullable().references('id').inTable('shipments').onDelete('CASCADE');
      table.string('carrier', 100).notNullable();
      table.string('number', 100).notNullable();
      table.timestamps(true, true);
      
      table.index('shipment_id');
      table.index('number');
    })
    
    // 20. Coupons table
    .createTable('coupons', table => {
      table.increments('id').primary();
      table.string('code', 50).notNullable().unique();
      table.enum('discount_type', ['percentage', 'fixed']).notNullable();
      table.decimal('discount_value', 10, 2).notNullable();
      table.timestamp('start_date').notNullable();
      table.timestamp('end_date').notNullable();
      table.integer('usage_limit').defaultTo(0);
      table.timestamps(true, true);
      
      table.index('code');
    })
    
    // 21. Coupon Usage table
    .createTable('coupon_usage', table => {
      table.increments('id').primary();
      table.integer('coupon_id').unsigned().notNullable().references('id').inTable('coupons').onDelete('CASCADE');
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.integer('order_id').unsigned().notNullable().references('id').inTable('orders').onDelete('CASCADE');
      table.timestamp('used_at').defaultTo(knex.fn.now());
      
      table.index('coupon_id');
      table.index('user_id');
      table.index('order_id');
    })
    
    // 22. Product Discounts table
    .createTable('product_discounts', table => {
      table.increments('id').primary();
      table.integer('product_id').unsigned().notNullable().references('id').inTable('products').onDelete('CASCADE');
      table.decimal('discount_percentage', 5, 2).notNullable();
      table.timestamp('start_date').notNullable();
      table.timestamp('end_date').notNullable();
      table.timestamps(true, true);
      
      table.index('product_id');
    })
    
    // 23. Product Reviews table
    .createTable('product_reviews', table => {
      table.increments('id').primary();
      table.integer('product_id').unsigned().notNullable().references('id').inTable('products').onDelete('CASCADE');
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.integer('rating').notNullable(); // 1-5 stars
      table.text('comment');
      table.timestamps(true, true);
      
      table.index('product_id');
      table.index('user_id');
    })
    
    // 24. Review Ratings table (metadata for reviews)
    .createTable('review_ratings', table => {
      table.increments('id').primary();
      table.integer('review_id').unsigned().notNullable().references('id').inTable('product_reviews').onDelete('CASCADE');
      table.integer('helpful_count').defaultTo(0);
      table.integer('not_helpful_count').defaultTo(0);
      table.timestamps(true, true);
      
      table.index('review_id');
    })
    
    // 25. Dashboard Baselines table
    .createTable('dashboard_baselines', table => {
      table.increments('id').primary();
      table.string('metric_name', 100).notNullable();
      table.decimal('value', 15, 2).notNullable();
      table.timestamp('period_start').notNullable();
      table.timestamp('period_end').notNullable();
      table.timestamps(true, true);
      
      table.index('metric_name');
    })
    
    // 26. Wishlists table
    .createTable('wishlists', table => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.integer('product_id').unsigned().notNullable().references('id').inTable('products').onDelete('CASCADE');
      table.timestamps(true, true);
      
      table.index('user_id');
      table.index('product_id');
      table.unique(['user_id', 'product_id']);
    })
    
    // 27. Shopping Carts table
    .createTable('shopping_carts', table => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.integer('variant_id').unsigned().notNullable().references('id').inTable('product_variants').onDelete('CASCADE');
      table.integer('quantity').notNullable().defaultTo(1);
      table.timestamps(true, true);
      
      table.index('user_id');
      table.index('variant_id');
      table.unique(['user_id', 'variant_id']);
    })
    
    // 28. Notifications table
    .createTable('notifications', table => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.string('type', 50).notNullable();
      table.text('message').notNullable();
      table.boolean('is_read').defaultTo(false);
      table.timestamps(true, true);
      
      table.index('user_id');
      table.index('is_read');
    })
    
    // 29. Audit Logs table
    .createTable('audit_logs', table => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().references('id').inTable('users').onDelete('SET NULL');
      table.string('action', 100).notNullable();
      table.string('resource', 100).notNullable();
      table.jsonb('details').defaultTo('{}');
      table.string('ip_address', 45);
      table.timestamps(true, true);
      
      table.index('user_id');
      table.index('action');
      table.index('resource');
    });
};

exports.down = function(knex) {
  return knex.schema
    .dropTableIfExists('audit_logs')
    .dropTableIfExists('notifications')
    .dropTableIfExists('shopping_carts')
    .dropTableIfExists('wishlists')
    .dropTableIfExists('dashboard_baselines')
    .dropTableIfExists('review_ratings')
    .dropTableIfExists('product_reviews')
    .dropTableIfExists('product_discounts')
    .dropTableIfExists('coupon_usage')
    .dropTableIfExists('coupons')
    .dropTableIfExists('tracking_numbers')
    .dropTableIfExists('shipments')
    .dropTableIfExists('shipping_methods')
    .dropTableIfExists('refunds')
    .dropTableIfExists('payments')
    .dropTableIfExists('order_items')
    .dropTableIfExists('orders')
    .dropTableIfExists('order_statuses')
    .dropTableIfExists('inventory')
    .dropTableIfExists('warehouses')
    .dropTableIfExists('product_variants')
    .dropTableIfExists('product_tags')
    .dropTableIfExists('product_images')
    .dropTableIfExists('products')
    .dropTableIfExists('product_categories')
    .dropTableIfExists('user_addresses')
    .dropTableIfExists('admins')
    .dropTableIfExists('users')
    .dropTableIfExists('roles');
};
