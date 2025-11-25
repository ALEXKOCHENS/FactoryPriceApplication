exports.up = function(knex) {
  return knex.schema.createTable('products', function(table) {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('name').notNullable();
    table.text('description');
    table.decimal('price', 10, 2).notNullable();
    table.string('image_url');
    table.string('category');
    table.integer('stock_quantity').defaultTo(0);
    table.enu('status', ['active', 'inactive', 'deleted']).defaultTo('active');
    table.timestamp('created_at').defaultTo(knex.fn.now());
    table.timestamp('updated_at').defaultTo(knex.fn.now());
    
    table.index(['name']);
    table.index(['category']);
    table.index(['status']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('products');
};