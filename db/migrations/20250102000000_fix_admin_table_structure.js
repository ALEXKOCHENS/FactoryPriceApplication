/**
 * Migration: Fix admin table structure
 * This migration updates the admin table to match the expected structure
 */

exports.up = async function(knex) {
  return knex.schema.alterTable('admins', table => {
    // Add missing columns
    table.uuid('admin_id').defaultTo(knex.raw('gen_random_uuid()'));
    table.string('first_name', 100).nullable();
    table.string('last_name', 100).nullable();
    table.enum('role', ['SUPER_ADMIN', 'FINANCE_ADMIN', 'PRODUCT_ADMIN', 'SUPPORT_ADMIN']).defaultTo('SUPER_ADMIN');
    table.enum('status', ['active', 'pending', 'suspended', 'deleted']).defaultTo('active');
    table.uuid('invited_by').nullable();
    table.timestamp('invite_issued_at').nullable();
    table.timestamp('invite_expires_at').nullable();
    table.boolean('mfa_enabled').defaultTo(false);
    table.string('mfa_secret').nullable();
    table.integer('login_attempts').defaultTo(0);
    table.timestamp('lock_until').nullable();
    table.timestamp('last_login').nullable();
  });
};

exports.down = function(knex) {
  return knex.schema.alterTable('admins', table => {
    table.dropColumn('admin_id');
    table.dropColumn('first_name');
    table.dropColumn('last_name');
    table.dropColumn('role');
    table.dropColumn('status');
    table.dropColumn('invited_by');
    table.dropColumn('invite_issued_at');
    table.dropColumn('invite_expires_at');
    table.dropColumn('mfa_enabled');
    table.dropColumn('mfa_secret');
    table.dropColumn('login_attempts');
    table.dropColumn('lock_until');
    table.dropColumn('last_login');
  });
};