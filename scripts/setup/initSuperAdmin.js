const User = require('../../models/user');
const AuditLog = require('../../models/auditLog');
const { hashPassword, validatePassword } = require('../../src/config/security');
require('dotenv').config();

class SuperAdminInitializer {
  static async initializeSuperAdmin() {
    try {
      console.log('🔍 Checking for existing Super Admin...');

      // Check if super admin already exists
      const existingSuperAdmin = await User.findByRole('super_admin');
      
      if (existingSuperAdmin.length > 0) {
        console.log('✅ Super Admin already exists:', existingSuperAdmin[0].email);
        return { exists: true, admin: existingSuperAdmin[0] };
      }

      console.log('🚀 Creating Super Admin from environment variables...');

      // Get super admin credentials from environment
      const email = process.env.SEED_SUPER_ADMIN_EMAIL;
      const password = process.env.SEED_SUPER_ADMIN_PASSWORD;

      if (!email || !password) {
        throw new Error('SEED_SUPER_ADMIN_EMAIL and SEED_SUPER_ADMIN_PASSWORD must be set in environment variables');
      }

      // Validate password strength
      const passwordValidation = validatePassword(password);
      if (!passwordValidation.isValid) {
        console.error('❌ Super Admin password does not meet security requirements:');
        passwordValidation.errors.forEach(error => console.error(`   - ${error}`));
        throw new Error('Super Admin password does not meet security requirements');
      }

      // Hash password
      const hashedPassword = await hashPassword(password);

      // Create super admin
      const superAdmin = await User.create({
        full_name: 'Super Administrator',
        email: email,
        password: hashedPassword,
        role: 'super_admin',
        status: 'active', // Super admin is immediately active
        verification_token: null,
        verification_token_expires: null,
        created_by: null // Self-created
      });

      // Log super admin creation
      await AuditLog.log({
        user_id: superAdmin.id,
        action: 'SUPER_ADMIN_CREATED',
        resource: 'SYSTEM',
        details: {
          email: superAdmin.email,
          created_at_startup: true
        },
        ip_address: '127.0.0.1',
        user_agent: 'System Initialization'
      });

      console.log('✅ Super Admin created successfully!');
      console.log(`   Email: ${superAdmin.email}`);
      console.log(`   Role: ${superAdmin.role}`);
      console.log(`   Status: ${superAdmin.status}`);
      console.log(`   ID: ${superAdmin.id}`);

      return { exists: false, admin: superAdmin };

    } catch (error) {
      console.error('❌ Failed to initialize Super Admin:', error.message);
      throw error;
    }
  }

  static async createTablesIfNotExist() {
    try {
      console.log('🔧 Creating database tables if they don\'t exist...');
      
      // Create users table
      await User.createTable();
      console.log('✅ Users table ready');
      
      // Create audit logs table
      await AuditLog.createTable();
      console.log('✅ Audit logs table ready');
      
    } catch (error) {
      console.error('❌ Failed to create tables:', error.message);
      throw error;
    }
  }

  static async initialize() {
    try {
      console.log('\n🚀 Starting Super Admin Initialization...\n');
      
      // Create tables first
      await this.createTablesIfNotExist();
      
      // Initialize super admin
      const result = await this.initializeSuperAdmin();
      
      console.log('\n✅ Super Admin initialization completed successfully!\n');
      
      if (!result.exists) {
        console.log('🔐 IMPORTANT SECURITY NOTES:');
        console.log('   - Change the super admin password after first login');
        console.log('   - Remove SEED_SUPER_ADMIN_PASSWORD from environment variables after setup');
        console.log('   - Enable 2FA for the super admin account (if available)');
        console.log('   - Regularly review admin access logs\n');
      }
      
      return result;
      
    } catch (error) {
      console.error('\n❌ Super Admin initialization failed:', error.message);
      process.exit(1);
    }
  }
}

// Run initialization if this file is executed directly
if (require.main === module) {
  SuperAdminInitializer.initialize();
}

module.exports = SuperAdminInitializer;