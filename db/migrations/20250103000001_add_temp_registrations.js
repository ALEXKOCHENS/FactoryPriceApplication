/**
 * Migration: Add temporary registrations table for email verification
 */

exports.up = function(knex) {
  return knex.schema
    .createTable('temp_registrations', table => {
      table.increments('id').primary();
      table.string('temp_token', 64).notNullable().unique();
      table.string('email', 255).notNullable().unique();
      table.string('full_name', 255).notNullable();
      table.string('password_hash', 255).notNullable();
      table.string('salt', 255);
      table.string('phone', 20);
      table.string('verification_code', 6).notNullable();
      table.timestamp('expires_at').notNullable();
      table.integer('failed_attempts').defaultTo(0);
      table.string('ip_address', 45);
      table.timestamps(true, true);
      
      table.index('temp_token');
      table.index('email');
      table.index('verification_code');
      table.index('expires_at');
    });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('temp_registrations');
};