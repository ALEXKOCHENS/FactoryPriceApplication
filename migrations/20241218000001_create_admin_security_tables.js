exports.up = function(knex) {
  return Promise.all([
    // Login attempts tracking
    knex.schema.createTable('login_attempts', function(table) {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.string('email').notNullable();
      table.string('ip_address').notNullable();
      table.string('reason').notNullable();
      table.timestamp('created_at').defaultTo(knex.fn.now());
      
      table.index(['email', 'created_at']);
      table.index(['ip_address', 'created_at']);
    }),
    
    // Admin activity logging
    knex.schema.createTable('admin_activity_logs', function(table) {
      table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
      table.uuid('admin_id').notNullable();
      table.string('action').notNullable();
      table.string('ip_address').notNullable();
      table.text('details');
      table.timestamp('created_at').defaultTo(knex.fn.now());
      
      table.foreign('admin_id').references('id').inTable('users').onDelete('CASCADE');
      table.index(['admin_id', 'created_at']);
      table.index(['action', 'created_at']);
    })
  ]);
};

exports.down = function(knex) {
  return Promise.all([
    knex.schema.dropTableIfExists('admin_activity_logs'),
    knex.schema.dropTableIfExists('login_attempts')
  ]);
};