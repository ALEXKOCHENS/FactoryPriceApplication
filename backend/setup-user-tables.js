const db = require('./src/config/database');

async function setupUserTables() {
  try {
    console.log('Setting up user-related tables...');

    // Create users table if it doesn't exist
    const usersExists = await checkTableExists('users');
    if (!usersExists) {
      await knex.schema.createTable('users', (table) => {
        table.increments('id').primary();
        table.string('email').unique().notNullable();
        table.string('password').notNullable();
        table.string('first_name');
        table.string('last_name');
        table.string('phone');
        table.decimal('wallet_balance', 10, 2).defaultTo(0);
        table.string('membership_type').defaultTo('Gold Member');
        table.integer('points').defaultTo(0);
        table.string('status').defaultTo('active');
        table.timestamps(true, true);
      });
      console.log('✓ Users table created');
    } else {
      // Add missing columns to existing users table
      const hasWalletBalance = await knex.schema.hasColumn('users', 'wallet_balance');
      if (!hasWalletBalance) {
        await knex.schema.alterTable('users', (table) => {
          table.decimal('wallet_balance', 10, 2).defaultTo(0);
        });
      }
      
      const hasMembership = await knex.schema.hasColumn('users', 'membership_type');
      if (!hasMembership) {
        await knex.schema.alterTable('users', (table) => {
          table.string('membership_type').defaultTo('Gold Member');
        });
      }
      
      const hasPoints = await knex.schema.hasColumn('users', 'points');
      if (!hasPoints) {
        await knex.schema.alterTable('users', (table) => {
          table.integer('points').defaultTo(0);
        });
      }
      
      console.log('✓ Users table updated');
    }

    // Create orders table
    const ordersExists = await knex.schema.hasTable('orders');
    if (!ordersExists) {
      await knex.schema.createTable('orders', (table) => {
        table.increments('id').primary();
        table.integer('user_id').references('id').inTable('users').onDelete('CASCADE');
        table.decimal('total_amount', 10, 2).notNullable();
        table.string('status').defaultTo('pending');
        table.text('items_summary');
        table.timestamps(true, true);
      });
      console.log('✓ Orders table created');
    }

    // Create products table
    const productsExists = await knex.schema.hasTable('products');
    if (!productsExists) {
      await knex.schema.createTable('products', (table) => {
        table.increments('id').primary();
        table.string('name').notNullable();
        table.text('description');
        table.decimal('price', 10, 2).notNullable();
        table.string('image_url');
        table.string('category');
        table.integer('stock').defaultTo(0);
        table.timestamps(true, true);
      });
      console.log('✓ Products table created');
    }

    // Create wishlist table
    const wishlistExists = await knex.schema.hasTable('wishlist');
    if (!wishlistExists) {
      await knex.schema.createTable('wishlist', (table) => {
        table.increments('id').primary();
        table.integer('user_id').references('id').inTable('users').onDelete('CASCADE');
        table.integer('product_id').references('id').inTable('products').onDelete('CASCADE');
        table.timestamps(true, true);
        table.unique(['user_id', 'product_id']);
      });
      console.log('✓ Wishlist table created');
    }

    // Create user_addresses table
    const addressesExists = await knex.schema.hasTable('user_addresses');
    if (!addressesExists) {
      await knex.schema.createTable('user_addresses', (table) => {
        table.increments('id').primary();
        table.integer('user_id').references('id').inTable('users').onDelete('CASCADE');
        table.string('full_name').notNullable();
        table.string('phone').notNullable();
        table.string('street_address').notNullable();
        table.string('city').notNullable();
        table.string('region').notNullable();
        table.boolean('is_default').defaultTo(false);
        table.timestamps(true, true);
      });
      console.log('✓ User addresses table created');
    }

    // Insert sample data for testing
    await insertSampleData();

    console.log('✅ All user tables set up successfully!');
  } catch (error) {
    console.error('❌ Error setting up tables:', error);
  } finally {
    await knex.destroy();
  }
}

async function insertSampleData() {
  try {
    // Check if test user exists
    const testUser = await knex('users').where('email', 'test@example.com').first();
    
    if (!testUser) {
      // Create test user
      const bcrypt = require('bcryptjs');
      const hashedPassword = await bcrypt.hash('password123', 12);
      
      const [userId] = await knex('users').insert({
        email: 'test@example.com',
        password: hashedPassword,
        first_name: 'Alex',
        last_name: 'Johnson',
        phone: '+256777123456',
        wallet_balance: 920000,
        membership_type: 'Gold Member',
        points: 1250
      }).returning('id');

      console.log('✓ Test user created (email: test@example.com, password: password123)');

      // Insert sample products
      const products = await knex('products').insert([
        {
          name: 'Wireless Headphones',
          description: 'High-quality wireless headphones',
          price: 450000,
          image_url: 'https://via.placeholder.com/300x300',
          category: 'Electronics',
          stock: 50
        },
        {
          name: 'Smart Watch',
          description: 'Feature-rich smartwatch',
          price: 300000,
          image_url: 'https://via.placeholder.com/300x300',
          category: 'Electronics',
          stock: 30
        },
        {
          name: 'Gaming Laptop',
          description: 'High-performance gaming laptop',
          price: 2500000,
          image_url: 'https://via.placeholder.com/300x300',
          category: 'Computers',
          stock: 10
        }
      ]).returning('id');

      // Insert sample orders
      await knex('orders').insert([
        {
          user_id: userId,
          total_amount: 450000,
          status: 'delivered',
          items_summary: 'Wireless Headphones x1'
        },
        {
          user_id: userId,
          total_amount: 300000,
          status: 'shipped',
          items_summary: 'Smart Watch x1'
        }
      ]);

      // Insert sample wishlist items
      await knex('wishlist').insert([
        {
          user_id: userId,
          product_id: products[2] // Gaming Laptop
        }
      ]);

      // Insert sample address
      await knex('user_addresses').insert({
        user_id: userId,
        full_name: 'Alex Johnson',
        phone: '+256777123456',
        street_address: '123 Main Street',
        city: 'Kampala',
        region: 'Central',
        is_default: true
      });

      console.log('✓ Sample data inserted');
    } else {
      console.log('✓ Test user already exists');
    }
  } catch (error) {
    console.error('Error inserting sample data:', error);
  }
}

// Run the setup
setupUserTables();