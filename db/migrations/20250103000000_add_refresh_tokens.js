/**
 * Migration: Add refresh tokens table for secure token management
 */

exports.up = function(knex) {
  return knex.schema
    .createTable('refresh_tokens', table => {
      table.increments('id').primary();
      table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
      table.text('token').notNullable();
      table.timestamp('expires_at').notNullable();
      table.boolean('revoked').defaultTo(false);
      table.string('device_info', 500);
      table.string('ip_address', 45);
      table.timestamps(true, true);
      
      table.index('user_id');
      table.index('token');
      table.index('expires_at');
      table.index('revoked');
    });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('refresh_tokens');
};