/**
 * Seed: Create default roles
 */

exports.seed = async function(knex) {
  // Delete existing roles
  await knex('roles').del();
  
  // Insert default roles
  await knex('roles').insert([
    {
      id: 1,
      name: 'super_admin',
      description: 'Super Administrator with full system access',
      permissions: JSON.stringify({
        all: true,
        users: { create: true, read: true, update: true, delete: true },
        products: { create: true, read: true, update: true, delete: true },
        orders: { create: true, read: true, update: true, delete: true },
        settings: { create: true, read: true, update: true, delete: true },
        reports: { create: true, read: true, update: true, delete: true }
      })
    },
    {
      id: 2,
      name: 'customer',
      description: 'Regular customer with basic access',
      permissions: JSON.stringify({
        orders: { create: true, read: true },
        products: { read: true },
        profile: { read: true, update: true }
      })
    },
    {
      id: 3,
      name: 'vendor',
      description: 'Vendor with product management access',
      permissions: JSON.stringify({
        products: { create: true, read: true, update: true },
        orders: { read: true, update: true },
        inventory: { create: true, read: true, update: true }
      })
    }
  ]);
};
