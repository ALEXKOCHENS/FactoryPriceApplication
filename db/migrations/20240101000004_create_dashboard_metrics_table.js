exports.up = function(knex) {
  return knex.schema.createTable('dashboard_metrics', function(table) {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.date('period').notNullable();
    table.string('metric_name').notNullable();
    table.decimal('value', 15, 2).notNullable();
    table.timestamp('computed_at').defaultTo(knex.fn.now());
    table.timestamp('created_at').defaultTo(knex.fn.now());
    
    table.unique(['period', 'metric_name']);
    table.index(['period']);
    table.index(['metric_name']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('dashboard_metrics');
};