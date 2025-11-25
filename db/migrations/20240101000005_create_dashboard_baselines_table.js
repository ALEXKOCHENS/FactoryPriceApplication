exports.up = function(knex) {
  return knex.schema.createTable('dashboard_baselines', function(table) {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('metric_name').unique().notNullable();
    table.decimal('baseline_value', 15, 2).defaultTo(0);
    table.uuid('reset_by').references('id').inTable('admins');
    table.text('reset_reason');
    table.timestamp('reset_at').defaultTo(knex.fn.now());
    table.timestamp('created_at').defaultTo(knex.fn.now());
    
    table.index(['metric_name']);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTable('dashboard_baselines');
};